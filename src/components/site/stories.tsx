import { useState } from "react";
import { Link } from "@tanstack/react-router";

import { pathIn, type Lang } from "../../content/site";
import { SERVICE_SLUGS, type RankingRow, type StoriesCopy, type Story } from "../../content/stories";
import { Arrow } from "./home-sections";

/* --------------------------------------------------------------- atoms --- */

const TONES = ["bg-navy text-white", "bg-orange text-on-orange", "bg-surface-2 text-ink"];

function Avatar({ story, size = "md" }: { story: { name: string; avatar?: string }; size?: "md" | "lg" }) {
  const box = size === "lg" ? "h-16 w-16 text-[1.35rem]" : "h-11 w-11 text-[0.95rem]";
  const initial = story.name.trim().slice(0, 1);

  if (story.avatar) {
    return (
      <img
        src={story.avatar}
        alt={story.name}
        className={`${box} shrink-0 rounded-full object-cover ring-2 ring-surface`}
      />
    );
  }

  return (
    <span
      aria-hidden
      className={`${box} grid shrink-0 place-items-center rounded-full font-semibold ring-2 ring-surface ${TONES[story.name.length % TONES.length]}`}
    >
      {initial}
    </span>
  );
}

function CompanyChip({ mark, company }: { mark: string; company: string }) {
  return (
    <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-surface px-2 py-1">
      <span
        aria-hidden
        className="grid h-5 w-5 shrink-0 place-items-center rounded-[6px] bg-deep text-[0.52rem] font-semibold tracking-[0.02em] text-white"
      >
        {mark}
      </span>
      <span className="truncate text-[0.72rem] font-medium text-muted">{company}</span>
    </span>
  );
}

function Metric({ v, l, tone }: { v: string; l: string; tone: "dark" | "light" }) {
  return (
    <div>
      <p className={`tabular text-[2rem] font-semibold leading-none ${tone === "dark" ? "text-orange" : "text-ink"}`}>
        {v}
      </p>
      <p className={`micro mt-2 max-w-[18ch] ${tone === "dark" ? "text-white/50" : "text-muted"}`}>{l}</p>
    </div>
  );
}

/* -------------------------------------------------------------- profile --- */

function ProfileFeatured({ story, copy }: { story: Story; copy: StoriesCopy }) {
  return (
    <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] bg-deep p-7 text-white md:p-10">
      <div>
        <div className="flex items-center gap-3">
          <Avatar story={story} size="lg" />
          <div className="min-w-0">
            <p className="text-[1.02rem] font-semibold leading-tight text-white">{story.name}</p>
            <p className="mt-1 text-[0.82rem] text-white/60">{story.role}</p>
            <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/15 px-2 py-1">
              <span
                aria-hidden
                className="grid h-4 w-4 place-items-center rounded-[5px] bg-white text-[0.45rem] font-bold text-deep"
              >
                {story.mark}
              </span>
              <span className="text-[0.68rem] font-medium text-white/70">{story.company}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 space-y-5">
          <div>
            <p className="micro text-white/40">{copy.success.labels.problem}</p>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-white/70">{story.problem}</p>
          </div>
          <div>
            <p className="micro text-orange">{copy.success.labels.result}</p>
            <p className="mt-2 text-[clamp(1.02rem,1.5vw,1.22rem)] font-medium leading-[1.55] text-white">
              {story.result}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-9 border-t border-white/12 pt-6">
        <Metric v={story.metric.v} l={story.metric.l} tone="dark" />
      </div>
    </article>
  );
}

function ProfileCompact({ story, copy }: { story: Story; copy: StoriesCopy }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-[24px] border border-line bg-surface p-6 md:p-7">
      <div>
        <div className="flex items-center gap-3">
          <Avatar story={story} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[0.92rem] font-semibold leading-tight text-ink">{story.name}</p>
            <p className="mt-0.5 truncate text-[0.78rem] text-muted">{story.role}</p>
          </div>
        </div>
        <div className="mt-3">
          <CompanyChip mark={story.mark} company={story.company} />
        </div>

        <div className="mt-5 space-y-3">
          <div>
            <p className="micro text-faint">{copy.success.labels.problem}</p>
            <p className="mt-1.5 text-[0.88rem] leading-relaxed text-ink/75">{story.problem}</p>
          </div>
          <div>
            <p className="micro text-orange">{copy.success.labels.result}</p>
            <p className="mt-1.5 text-[0.9rem] font-medium leading-relaxed text-ink">{story.result}</p>
          </div>
        </div>
      </div>

      <div className="mt-5 border-t border-line pt-4">
        <Metric v={story.metric.v} l={story.metric.l} tone="light" />
      </div>
    </article>
  );
}

function StoryGrid({ stories, copy }: { stories: Story[]; copy: StoriesCopy }) {
  const [featured, ...rest] = stories;
  const second = rest[0] ?? featured;
  const third = rest[1] ?? second;
  return (
    <div className="mt-12 grid gap-4 md:grid-cols-[1.05fr_1fr] md:gap-5">
      <div className="min-h-[320px]">
        <ProfileFeatured story={featured} copy={copy} />
      </div>
      <div className="grid gap-4 md:gap-5">
        <ProfileCompact story={second} copy={copy} />
        <ProfileCompact story={third} copy={copy} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------ monthly ranking --- */

function RankingCard({ row, copy, rank }: { row: RankingRow; copy: StoriesCopy; rank: number }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-[24px] border border-line bg-surface p-6">
      <div className="flex items-start justify-between gap-4">
        <span className="tabular rounded-full bg-orange px-2.5 py-1 text-[0.62rem] font-semibold text-on-orange">
          {String(rank).padStart(2, "0")}
        </span>
        <span className="text-[0.64rem] font-medium text-faint" dir="ltr">
          {row.handle}
        </span>
      </div>

      <div className="mt-5 flex items-center gap-3">
        <Avatar story={{ name: row.name }} />
        <div className="min-w-0">
          <p className="truncate text-[0.92rem] font-semibold leading-tight text-ink">{row.name}</p>
          <p className="mt-0.5 truncate text-[0.76rem] text-muted">{row.discipline}</p>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-[0.68rem] text-muted">{copy.ranking.scoreLabel}</span>
          <span className="tabular text-[1.25rem] font-semibold leading-none text-ink">{row.score}</span>
        </div>
        <span className="mt-2 block h-1 w-full overflow-hidden rounded-full bg-line">
          <span className="block h-full rounded-full bg-orange" style={{ width: `${row.score}%` }} />
        </span>
      </div>

      <div className="mt-5 border-t border-line pt-4">
        <p className="micro text-faint">{copy.ranking.placement}</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-2">
          <CompanyChip mark={row.mark} company={row.company} />
          <span className="text-[0.74rem] text-muted">{row.role}</span>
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
            <p className="max-w-[34ch] text-[0.78rem] leading-relaxed text-muted md:text-end">
              {copy.success.note}
            </p>
          </div>
        </div>

        <StoryGrid stories={tab === "companies" ? copy.company : copy.talent} copy={copy} />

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
    <section className="bg-white py-20 md:py-28">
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

        <StoryGrid stories={copy.company.slice(0, 3)} copy={copy} />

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
    <section className="bg-white py-20 md:py-28">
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

        <StoryGrid stories={copy.talent.slice(0, 3)} copy={copy} />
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

        <div className="mt-10 grid gap-4 md:grid-cols-[1.05fr_1fr] md:gap-5">
          <div className="min-h-[300px]">
            <ProfileFeatured story={featured} copy={copy} />
          </div>
          <div className="min-h-[300px]">
            <ProfileCompact story={secondary} copy={copy} />
          </div>
        </div>
      </div>
    </section>
  );
}
