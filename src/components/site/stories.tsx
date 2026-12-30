import { useState } from "react";
import { Link } from "@tanstack/react-router";

import { pathIn, type Lang } from "../../content/site";
import { SERVICE_SLUGS, type StoriesCopy, type Story } from "../../content/stories";
import { Arrow } from "./home-sections";

/* ---------------------------------------------------------------- pieces --- */

function Featured({ story }: { story: Story }) {
  return (
    <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] bg-deep p-7 text-white md:p-10">
      <span aria-hidden className="absolute -top-2 end-4 select-none text-[7rem] leading-none text-white/10">
        ”
      </span>
      <blockquote className="relative max-w-[34ch] text-[clamp(1.1rem,1.7vw,1.42rem)] font-medium leading-[1.55] text-white/90">
        {story.quote}
      </blockquote>
      <div className="mt-9 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="tabular text-[2.1rem] font-semibold leading-none text-orange">{story.metric.v}</p>
          <p className="micro mt-2 max-w-[18ch] text-white/50">{story.metric.l}</p>
        </div>
        <div className="text-end">
          <p className="text-[0.9rem] font-semibold text-white">{story.role}</p>
          <p className="micro mt-1 text-white/45">{story.org}</p>
        </div>
      </div>
    </article>
  );
}

function Compact({ story }: { story: Story }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-[24px] border border-line bg-surface p-6 md:p-7">
      <blockquote className="text-[0.98rem] leading-relaxed text-ink/85">{story.quote}</blockquote>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-5">
        <div>
          <p className="tabular text-[1.35rem] font-semibold leading-none text-ink">{story.metric.v}</p>
          <p className="micro mt-1.5 max-w-[16ch] text-muted">{story.metric.l}</p>
        </div>
        <div className="text-end">
          <p className="text-[0.85rem] font-semibold text-ink">{story.role}</p>
          <p className="text-[0.75rem] text-muted">{story.org}</p>
        </div>
      </div>
    </article>
  );
}

export function TalentCup({ copy }: { copy: StoriesCopy }) {
  const cup = copy.cup;
  return (
    <div className="overflow-hidden rounded-[28px] border border-line bg-surface">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line bg-surface-2 px-6 py-5">
        <div>
          <p className="micro text-muted">{cup.columns.rank}</p>
          <h3 className="h3 mt-1.5 text-ink">{cup.title}</h3>
        </div>
        <p className="max-w-[36ch] text-[0.78rem] leading-relaxed text-muted">{cup.note}</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] border-collapse text-start">
          <thead>
            <tr className="border-b border-line">
              <th className="micro px-6 py-3 text-start font-semibold text-muted">{cup.columns.rank}</th>
              <th className="micro px-3 py-3 text-start font-semibold text-muted">{cup.columns.participant}</th>
              <th className="micro hidden px-3 py-3 text-start font-semibold text-muted sm:table-cell">
                {cup.columns.discipline}
              </th>
              <th className="micro px-3 py-3 text-start font-semibold text-muted">{cup.columns.score}</th>
              <th className="micro hidden px-3 py-3 text-start font-semibold text-muted md:table-cell">
                {cup.columns.outcome}
              </th>
            </tr>
          </thead>
          <tbody>
            {cup.rows.map((row, i) => (
              <tr key={row.handle} className="border-b border-line last:border-0">
                <td className="tabular px-6 py-4 text-[0.82rem] text-muted">{String(i + 1).padStart(2, "0")}</td>
                <td className="px-3 py-4 text-[0.88rem] font-semibold text-ink" dir="ltr">
                  {row.handle}
                </td>
                <td className="hidden px-3 py-4 text-[0.88rem] text-muted sm:table-cell">{row.discipline}</td>
                <td className="px-3 py-4">
                  <div className="flex items-center gap-3">
                    <span className="tabular text-[0.88rem] font-semibold text-ink">{row.score}</span>
                    <span className="hidden h-1 w-20 overflow-hidden rounded-full bg-line sm:block">
                      <span className="block h-full rounded-full bg-orange" style={{ width: `${row.score}%` }} />
                    </span>
                  </div>
                </td>
                <td className="hidden px-3 py-4 text-[0.82rem] text-muted md:table-cell">{row.outcome}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* -------------------------------------------------------- home section --- */

export function SuccessStories({ copy, lang }: { copy: StoriesCopy; lang: Lang }) {
  const [tab, setTab] = useState<"companies" | "talent">("companies");

  const stories = tab === "companies" ? copy.company : copy.talent;
  const [featured, ...rest] = stories;
  const second = rest[0];
  const third = rest[1] ?? rest[0];

  return (
    <section className="bg-white py-20 md:py-28">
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
              className="inline-flex rounded-full border border-line bg-surface p-1"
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
                    tab === key ? "bg-deep text-white" : "text-muted hover:text-ink"
                  }`}
                >
                  <span className="micro">{label}</span>
                </button>
              ))}
            </div>
            <p className="max-w-[32ch] text-[0.78rem] leading-relaxed text-muted md:text-end">{copy.success.note}</p>
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-[1.05fr_1fr] md:gap-5">
          <div className="min-h-[340px]">
            <Featured story={featured} />
          </div>
          <div className="grid gap-4 md:gap-5">
            <Compact story={second} />
            <Compact story={third} />
          </div>
        </div>

        {tab === "talent" ? (
          <div className="mt-4 md:mt-5">
            <TalentCup copy={copy} />
          </div>
        ) : null}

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

/* --------------------------------------------------- service page strip --- */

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

        <div className="mt-10 grid gap-4 md:grid-cols-[1.05fr_1fr] md:gap-5">
          <div className="min-h-[300px]">
            <Featured story={featured} />
          </div>
          <div className="min-h-[300px]">
            <Compact story={secondary} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------- shared story grid --- */

function StoryGrid({ stories }: { stories: Story[] }) {
  const [featured, ...rest] = stories;
  const second = rest[0] ?? featured;
  const third = rest[1] ?? second;
  return (
    <div className="mt-12 grid gap-4 md:grid-cols-[1.05fr_1fr] md:gap-5">
      <div className="min-h-[320px]">
        <Featured story={featured} />
      </div>
      <div className="grid gap-4 md:gap-5">
        <Compact story={second} />
        <Compact story={third} />
      </div>
    </div>
  );
}

/* -------------------------------------------- client stories (division) --- */

export function ClientStories({ copy, lang }: { copy: StoriesCopy; lang: Lang }) {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-5 md:grid-cols-[1.1fr_0.9fr] md:items-end md:gap-16">
          <div>
            <p className="micro text-muted">{copy.success.eyebrow}</p>
            <h2 className="h2 mt-5 max-w-[20ch] text-ink">{copy.success.title}</h2>
          </div>
          <p className="max-w-[32ch] text-[0.78rem] leading-relaxed text-muted md:justify-self-end md:text-end">
            {copy.success.note}
          </p>
        </div>

        <StoryGrid stories={copy.company.slice(0, 3)} />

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

/* ------------------------------------------- talent stories and ranking --- */

export function TalentShowcase({ copy, lang }: { copy: StoriesCopy; lang: Lang }) {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-5 md:grid-cols-[1.1fr_0.9fr] md:items-end md:gap-16">
          <div>
            <p className="micro text-muted">{copy.success.eyebrow}</p>
            <h2 className="h2 mt-5 max-w-[20ch] text-ink">{copy.success.title}</h2>
          </div>
          <p className="max-w-[32ch] text-[0.78rem] leading-relaxed text-muted md:justify-self-end md:text-end">
            {copy.success.note}
          </p>
        </div>

        <StoryGrid stories={copy.talent.slice(0, 3)} />

        <div className="mt-4 md:mt-5">
          <TalentCup copy={copy} />
        </div>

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
