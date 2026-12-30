import { useState } from "react";
import { Link } from "@tanstack/react-router";

import { pathIn, type Lang } from "../../content/site";
import {
  SERVICE_SLUGS,
  RANKING_AVATARS,
  storyAvatar,
  type RankingRow,
  type StoriesCopy,
  type Story,
} from "../../content/stories";
import { Arrow } from "./home-sections";

/* ------------------------------------------------------- company marks --- */

/** Invented sample marks, drawn as plain geometry so they stay crisp and take
 *  the current text colour in both themes. */
function CompanyMark({ mark }: { mark: string }) {
  const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const };
  const shapes: Record<string, React.ReactNode> = {
    RF: (
      <>
        <circle cx="12" cy="12" r="7.6" {...stroke} />
        <circle cx="12" cy="12" r="2.4" fill="currentColor" />
      </>
    ),
    TI: (
      <>
        <path d="M6.5 18V6h11" {...stroke} />
        <circle cx="17.5" cy="17.5" r="2.8" fill="currentColor" />
      </>
    ),
    BR: (
      <>
        <rect x="5" y="5" width="5.5" height="14" rx="1.4" fill="currentColor" />
        <rect x="13.5" y="9" width="5.5" height="10" rx="1.4" fill="currentColor" opacity="0.55" />
      </>
    ),
    MH: (
      <>
        <path d="M12 4.5 20 19H4z" {...stroke} />
        <circle cx="12" cy="14" r="1.8" fill="currentColor" />
      </>
    ),
    NB: <path d="M12 3.4 19.4 7.7v8.6L12 20.6 4.6 16.3V7.7z" {...stroke} />,
    BL: (
      <>
        <rect x="4.5" y="4.5" width="8.5" height="8.5" rx="1.5" {...stroke} />
        <rect x="11.5" y="11.5" width="8" height="8" rx="1.5" fill="currentColor" />
      </>
    ),
    ST: (
      <>
        <circle cx="6.5" cy="12" r="2.2" fill="currentColor" />
        <circle cx="12" cy="12" r="2.2" fill="currentColor" opacity="0.65" />
        <circle cx="17.5" cy="12" r="2.2" fill="currentColor" opacity="0.35" />
      </>
    ),
    ZD: (
      <>
        <circle cx="12" cy="12" r="7.6" {...stroke} />
        <path d="M4.4 12h15.2" {...stroke} />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
      {shapes[mark] ?? (
        <>
          <circle cx="12" cy="12" r="7.6" {...stroke} />
          <path d="M8 12h8" {...stroke} />
        </>
      )}
    </svg>
  );
}

function CompanyLogo({ mark, company, tone }: { mark: string; company: string; tone: "dark" | "light" }) {
  return (
    <span className="inline-flex min-w-0 items-center gap-2.5">
      <span
        className={`grid h-8 w-8 shrink-0 place-items-center rounded-[9px] ${
          tone === "dark" ? "bg-white text-deep" : "bg-navy text-white"
        }`}
      >
        <CompanyMark mark={mark} />
      </span>
      <span
        className={`truncate text-[0.82rem] font-semibold ${tone === "dark" ? "text-white/85" : "text-ink"}`}
      >
        {company}
      </span>
    </span>
  );
}

/* ---------------------------------------------------------------- cards --- */

function StoryCard({
  story,
  copy,
  photo,
  dark = false,
}: {
  story: Story;
  copy: StoriesCopy;
  photo: string;
  dark?: boolean;
}) {
  const line = dark ? "border-white/12" : "border-line";

  return (
    <article
      className={`flex h-full flex-col rounded-[24px] border p-6 ${
        dark ? "border-white/12 bg-deep text-white" : "border-line bg-surface"
      }`}
    >
      <div className="flex items-center gap-3">
        <img
          src={photo}
          alt={story.name}
          loading="lazy"
          className={`h-14 w-14 shrink-0 rounded-full object-cover ring-2 ${dark ? "ring-orange/50" : "ring-orange/35"}`}
        />
        <div className="min-w-0">
          <p className={`truncate text-[1rem] font-semibold leading-tight ${dark ? "text-white" : "text-ink"}`}>
            {story.name}
          </p>
          <p className={`mt-1 truncate text-[0.8rem] ${dark ? "text-white/60" : "text-muted"}`}>{story.role}</p>
        </div>
      </div>

      <div className={`mt-5 flex items-center justify-between gap-3 border-y py-3 ${line}`}>
        <CompanyLogo mark={story.mark} company={story.company} tone={dark ? "dark" : "light"} />
        <span className={`tabular text-[1.15rem] font-semibold leading-none ${dark ? "text-orange" : "text-ink"}`}>
          {story.metric.v}
        </span>
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <p className={`micro ${dark ? "text-white/40" : "text-faint"}`}>{copy.success.labels.problem}</p>
          <p className={`mt-2 text-[0.9rem] leading-relaxed ${dark ? "text-white/70" : "text-ink/75"}`}>
            {story.problem}
          </p>
        </div>
        <div>
          <p className="micro text-orange">{copy.success.labels.result}</p>
          <p className={`mt-2 text-[0.93rem] font-medium leading-relaxed ${dark ? "text-white" : "text-ink"}`}>
            {story.result}
          </p>
        </div>
      </div>

      <p className={`mt-auto pt-6 text-[0.72rem] ${dark ? "text-white/45" : "text-muted"}`}>{story.metric.l}</p>
    </article>
  );
}

function StoryGrid({
  stories,
  copy,
  kind,
}: {
  stories: Story[];
  copy: StoriesCopy;
  kind: "company" | "talent";
}) {
  return (
    <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3 md:gap-5">
      {stories.map((story, i) => (
        <StoryCard
          key={`${story.name}-${i}`}
          story={story}
          copy={copy}
          photo={storyAvatar(kind, i, story.avatar)}
          dark={i === 0}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------ monthly ranking --- */

function RankingCard({ row, copy, rank }: { row: RankingRow; copy: StoriesCopy; rank: number }) {
  const photo = row.avatar ?? RANKING_AVATARS[row.handle];

  return (
    <article className="flex h-full flex-col rounded-[24px] border border-line bg-surface p-6">
      <div className="flex items-start justify-between gap-4">
        <span className="tabular rounded-full bg-orange px-2.5 py-1 text-[0.62rem] font-semibold text-on-orange">
          {String(rank).padStart(2, "0")}
        </span>
        <span className="text-[0.64rem] font-medium text-faint" dir="ltr">
          {row.handle}
        </span>
      </div>

      <div className="mt-5 flex items-center gap-3">
        {photo ? (
          <img src={photo} alt={row.name} loading="lazy" className="h-12 w-12 rounded-full object-cover ring-2 ring-orange/35" />
        ) : null}
        <div className="min-w-0">
          <p className="truncate text-[0.95rem] font-semibold leading-tight text-ink">{row.name}</p>
          <p className="mt-1 truncate text-[0.78rem] text-muted">{row.discipline}</p>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-[0.68rem] text-muted">{copy.ranking.scoreLabel}</span>
          <span className="tabular text-[1.2rem] font-semibold leading-none text-ink">{row.score}</span>
        </div>
        <span className="mt-2 block h-1 w-full overflow-hidden rounded-full bg-line">
          <span className="block h-full rounded-full bg-orange" style={{ width: `${row.score}%` }} />
        </span>
      </div>

      <div className="mt-auto border-t border-line pt-4">
        <p className="micro text-faint">{copy.ranking.placement}</p>
        <div className="mt-2 flex items-center justify-between gap-3">
          <CompanyLogo mark={row.mark} company={row.company} tone="light" />
          <span className="shrink-0 text-[0.74rem] text-muted">{row.role}</span>
        </div>
      </div>
    </article>
  );
}

export function MonthRanking({ copy }: { copy: StoriesCopy }) {
  return (
    <div className="mt-4 md:mt-5">
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-[24px] border border-line bg-surface-2 px-6 py-5">
        <div>
          <p className="micro text-muted">{copy.ranking.eyebrow}</p>
          <h3 className="h3 mt-1.5 text-ink">{copy.ranking.title}</h3>
        </div>
        <p className="max-w-[42ch] text-[0.76rem] leading-relaxed text-muted">{copy.ranking.note}</p>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-3 md:gap-5">
        {copy.ranking.rows.map((row, i) => (
          <RankingCard key={row.handle} row={row} copy={copy} rank={i + 1} />
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- home block --- */

export function SuccessStories({ copy, lang }: { copy: StoriesCopy; lang: Lang }) {
  const [tab, setTab] = useState<"companies" | "talent">("companies");

  return (
    <section className="bg-surface py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-end md:gap-16">
          <div>
            <p className="micro text-muted">{copy.success.eyebrow}</p>
            <h2 className="h2 mt-5 max-w-[20ch] text-ink">{copy.success.title}</h2>
          </div>

          <div className="flex flex-col items-start gap-3 md:items-end">
            <div
              role="tablist"
              aria-label={copy.success.eyebrow}
              className="inline-flex rounded-full border border-line bg-surface-2 p-1"
            >
              {(
                [
                  ["companies", copy.success.tabs.companies],
                  ["talent", copy.success.tabs.talent],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  role="tab"
                  type="button"
                  aria-selected={tab === key}
                  onClick={() => setTab(key)}
                  className={`rounded-full px-4 py-2 transition-colors duration-200 md:px-5 ${
                    tab === key ? "bg-ink text-paper" : "text-muted hover:text-ink"
                  }`}
                >
                  <span className="micro">{label}</span>
                </button>
              ))}
            </div>
            <p className="max-w-[34ch] text-[0.78rem] leading-relaxed text-muted md:text-end">
              {copy.success.note}
            </p>
          </div>
        </div>

        <StoryGrid
          stories={(tab === "companies" ? copy.company : copy.talent).slice(0, 3)}
          copy={copy}
          kind={tab === "companies" ? "company" : "talent"}
        />

        {tab === "talent" ? <MonthRanking copy={copy} /> : null}

        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link
            to={pathIn(lang, tab === "companies" ? "/consulting" : "/academy")}
            className="group inline-flex items-center gap-3"
          >
            <span className="text-[0.95rem] font-medium text-ink">
              {tab === "companies" ? copy.success.companyCta : copy.success.talentCta}
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-line-strong text-ink transition-colors duration-300 group-hover:border-orange group-hover:bg-orange group-hover:text-on-orange">
              <Arrow />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------ division page blocks --- */

export function ClientStories({ copy, lang }: { copy: StoriesCopy; lang: Lang }) {
  return (
    <section className="bg-surface py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-5 md:grid-cols-[1.1fr_0.9fr] md:items-end md:gap-16">
          <div>
            <p className="micro text-muted">{copy.success.eyebrow}</p>
            <h2 className="h2 mt-5 max-w-[20ch] text-ink">{copy.success.title}</h2>
          </div>
          <p className="max-w-[34ch] text-[0.78rem] leading-relaxed text-muted md:justify-self-end md:text-end">
            {copy.success.note}
          </p>
        </div>

        <StoryGrid stories={copy.company.slice(0, 3)} copy={copy} kind="company" />

        <div className="mt-8">
          <Link to={pathIn(lang, "/contact")} className="group inline-flex items-center gap-3">
            <span className="text-[0.95rem] font-medium text-ink">{copy.success.companyCta}</span>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-line-strong text-ink transition-colors duration-300 group-hover:border-orange group-hover:bg-orange group-hover:text-on-orange">
              <Arrow />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function TalentShowcase({ copy, lang }: { copy: StoriesCopy; lang: Lang }) {
  return (
    <section className="bg-surface py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-5 md:grid-cols-[1.1fr_0.9fr] md:items-end md:gap-16">
          <div>
            <p className="micro text-muted">{copy.success.eyebrow}</p>
            <h2 className="h2 mt-5 max-w-[20ch] text-ink">{copy.success.title}</h2>
          </div>
          <p className="max-w-[34ch] text-[0.78rem] leading-relaxed text-muted md:justify-self-end md:text-end">
            {copy.success.note}
          </p>
        </div>

        <StoryGrid stories={copy.talent.slice(0, 3)} copy={copy} kind="talent" />
        <MonthRanking copy={copy} />

        <div className="mt-8">
          <Link to={pathIn(lang, "/contact")} className="group inline-flex items-center gap-3">
            <span className="text-[0.95rem] font-medium text-ink">{copy.success.talentCta}</span>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-line-strong text-ink transition-colors duration-300 group-hover:border-orange group-hover:bg-orange group-hover:text-on-orange">
              <Arrow />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------- service page strip --- */

export function ServiceStories({
  copy,
  lang,
  slug,
}: {
  copy: StoriesCopy;
  lang: Lang;
  slug: string;
}) {
  const index = Math.max(0, (SERVICE_SLUGS as readonly string[]).indexOf(slug));
  const featured = copy.company[index] ?? copy.company[0];
  const secondary = copy.company[(index + 1) % copy.company.length];

  return (
    <section className="bg-paper py-20 md:py-24">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="h2 max-w-[16ch] text-ink">{copy.servicePage.stories}</h2>
          <Link
            to={pathIn(lang, "/consulting")}
            className="group inline-flex items-center gap-2 text-[0.9rem] font-medium text-muted hover:text-ink"
          >
            <Arrow className="rotate-180" />
            {copy.servicePage.back}
          </Link>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-5">
          <StoryCard story={featured} copy={copy} photo={storyAvatar("company", index, featured.avatar)} dark />
          <StoryCard
            story={secondary}
            copy={copy}
            photo={storyAvatar("company", (index + 1) % copy.company.length, secondary.avatar)}
          />
        </div>
      </div>
    </section>
  );
}
