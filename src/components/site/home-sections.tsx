import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { heroImages, pathIn, type Copy, type Lang } from "../../content/site";

const d = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`arrow inline-block ${className}`}>
      ↗
    </span>
  );
}

/* ------------------------------------------------------------------ hero --- */

// Drop a real Iraq Talent hero film in here and the reel steps aside.
const HERO_VIDEO: string | null = null;

const SLIDE_MS = 5000;
const FADE_MS = 1800;

function HeroReel() {
  const [active, setActive] = useState(0);
  /** the frame that is still fully opaque underneath while the next fades in */
  const [under, setUnder] = useState<number | null>(null);
  const [still, setStill] = useState(false);
  const indexRef = useRef(0);

  useEffect(() => {
    if (HERO_VIDEO) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (query.matches) {
      setStill(true);
      return;
    }

    // warm the remaining frames so a transition never waits on the network
    const warm = window.setTimeout(() => {
      for (const slide of heroImages.slice(1)) {
        const image = new window.Image();
        image.src = slide.src;
      }
    }, 600);

    const advance = () => {
      const from = indexRef.current;
      const next = (from + 1) % heroImages.length;
      indexRef.current = next;
      setUnder(from);
      setActive(next);
    };

    const timer = window.setInterval(advance, SLIDE_MS);
    return () => {
      window.clearTimeout(warm);
      window.clearInterval(timer);
    };
  }, []);

  // release the frame underneath once the crossfade has finished
  useEffect(() => {
    if (under === null) return;
    const timer = window.setTimeout(() => setUnder(null), FADE_MS);
    return () => window.clearTimeout(timer);
  }, [under]);

  if (HERO_VIDEO) {
    return (
      <video
        className="hero-reel absolute inset-0 h-full w-full object-cover"
        src={HERO_VIDEO}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
      />
    );
  }

  if (still) {
    return (
      <div className="absolute inset-0" aria-hidden>
        <img
          src={heroImages[0].src}
          alt=""
          className="hero-reel hero-reel--still absolute inset-0 h-full w-full object-cover"
          style={{ "--x": `${heroImages[0].x}%` } as CSSProperties}
        />
      </div>
    );
  }

  return (
    <div className="absolute inset-0" aria-hidden>
      {heroImages.map((slide, i) => {
        const isActive = i === active;
        const isUnder = i === under;
        return (
          <img
            key={slide.src}
            src={slide.src}
            alt=""
            decoding="async"
            loading={i < 2 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "auto"}
            className={`hero-reel absolute inset-0 h-full w-full object-cover ${
              isActive ? "hero-reel--active" : isUnder ? "hero-reel--under" : ""
            }`}
            style={{ "--x": `${slide.x}%`, zIndex: isActive ? 3 : isUnder ? 2 : 1 } as CSSProperties}
          />
        );
      })}
    </div>
  );
}

const TYPE_BASE = 110;
const TYPE_STEP = 22;

function TypedHeadline({ copy, lang }: { copy: Copy; lang: Lang }) {
  // Arabic letters join contextually, so splitting them into per-character
  // spans would break the script. Arabic reveals word by word instead.
  if (lang === "ar") {
    let n = 0;
    return (
      <h1 className="display mx-auto max-w-[56rem]">
        {copy.hero.lines.map((words, li) => (
          <span key={li} className="ty-line">
            {words.map((word, wi) => {
              const delay = TYPE_BASE + n * 140;
              n += 1;
              return (
                <span key={wi} className="w-mask me-[0.28em]">
                  <span
                    className={`w-in ${word.accent ? "text-orange" : ""}`}
                    style={{ animationDelay: `${delay}ms` }}
                  >
                    {word.text}
                  </span>
                </span>
              );
            })}
          </span>
        ))}
      </h1>
    );
  }

  let index = 0;
  const lines = copy.hero.lines.map((words) =>
    words.map((word) => {
      const chars = Array.from(word.text).map((ch) => {
        const delay = TYPE_BASE + index * TYPE_STEP;
        index += 1;
        return { ch, delay };
      });
      index += 1;
      return { ...word, chars };
    }),
  );
  return (
    <h1 className="display mx-auto max-w-[56rem]">
      <span className="sr-only">{copy.hero.plain}</span>
      <span aria-hidden="true">
        {lines.map((words, li) => (
          <span key={li} className="ty-line">
            {words.map((word, wi) => (
              <span key={wi} className={word.accent ? "text-orange" : undefined}>
                <span className="ty-word">
                  {word.chars.map((c, ci) => (
                    <span key={ci} className="ty-char" style={{ animationDelay: `${c.delay}ms` }}>
                      {c.ch}
                    </span>
                  ))}
                </span>
                {wi < words.length - 1 ? <span className="ty-space"> </span> : null}
              </span>
            ))}
          </span>
        ))}
      </span>
    </h1>
  );
}

export function Hero({ copy, lang }: { copy: Copy; lang: Lang }) {
  return (
    <section className="relative isolate min-h-[100dvh] overflow-hidden bg-deep text-white">
      <HeroReel />
      <div className="hero-veil" aria-hidden />

      <div className="shell relative z-10 flex min-h-[100dvh] flex-col pb-8 pt-24 md:pt-28">
        <div className="flex-1" />
        <div className="mx-auto w-full max-w-[56rem] text-center">
          <TypedHeadline copy={copy} lang={lang} />

          <div className="mx-auto mt-8 h-px w-28 md:w-36 w-rule" style={{ animationDelay: "1500ms" }} />

          <p
            className="reveal mx-auto mt-7 max-w-[44ch] text-[clamp(0.95rem,1.1vw,1.08rem)] leading-relaxed text-white/80"
            style={d(1600)}
          >
            {copy.hero.sub}
          </p>
        </div>

        <div className="mt-12 flex items-end justify-between gap-6 md:mt-16">
          <p className="micro leading-[1.7] text-white/70">
            {copy.hero.microLeft[0]}
            <br />
            {copy.hero.microLeft[1]}
          </p>
          <p className="micro text-end leading-[1.7] text-white/50">
            {copy.hero.microRight[0]}
            <br />
            {copy.hero.microRight[1]}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- paths --- */

export function Paths({ copy, lang }: { copy: Copy; lang: Lang }) {
  return (
    <section className="panel-band border-b border-line py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-5 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-16">
          <h2 className="h2 reveal max-w-[19ch] text-ink">{copy.paths.title}</h2>
          <p className="micro reveal max-w-[30ch] text-muted md:justify-self-end md:pb-2 md:text-end" style={d(80)}>
            {copy.paths.note}
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:mt-14 md:grid-cols-2 md:gap-6">
          {copy.paths.items.map((path, i) => (
            <Link
              key={path.title}
              to={pathIn(lang, path.to)}
              className="group reveal relative flex min-h-[320px] flex-col overflow-hidden rounded-[28px] border border-line bg-surface p-7 shadow-[0_24px_60px_-46px_rgba(15,26,47,0.6)] transition-all duration-300 hover:-translate-y-1 hover:border-line-strong md:min-h-[360px] md:p-10"
              style={d(i * 110)}
            >
              <div className="flex items-start justify-between gap-6">
                <span className="micro text-muted">{path.kicker}</span>
                <span className="tabular micro text-faint">{path.n}</span>
              </div>

              {/* fixed three line slot so the tags and the action line up across both cards */}
              <div className="mt-8 flex-1">
                <h3 className="text-[clamp(1.6rem,2.6vw,2.15rem)] font-semibold leading-none tracking-[-0.03em] text-ink">
                  {path.title}
                </h3>
                <p className="body mt-4 min-h-[4.86em] max-w-[36ch] font-medium text-ink/80">{path.line}</p>
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  {path.points.map((point) => (
                    <li key={point} className="text-[0.8rem] font-medium text-muted">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <span className="text-[0.95rem] font-medium text-ink">{path.cta}</span>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-line-strong text-ink transition-all duration-300 group-hover:border-orange group-hover:bg-orange group-hover:text-on-orange">
                  <Arrow />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- services --- */

export function Services({ copy, lang }: { copy: Copy; lang: Lang }) {
  return (
    <section id="services" className="scroll-mt-24 bg-paper py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-16">
          <div>
            <p className="micro reveal text-muted">{copy.services.eyebrow}</p>
            <h2 className="h2 reveal mt-5 max-w-[18ch] text-ink" style={d(80)}>
              {copy.services.title}
            </h2>
          </div>
          <p className="body reveal max-w-[46ch] text-muted" style={d(150)}>
            {copy.services.body}
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3 md:gap-5">
          {copy.practices.map((practice, i) => (
            <Link
              key={practice.n}
              to={pathIn(lang, "/consulting")}
              className="group reveal flex flex-col overflow-hidden rounded-[24px] border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-line-strong"
              style={d(i * 60)}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                <img
                  src={practice.img}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="tabular absolute start-4 top-4 rounded-full bg-deep/70 px-2.5 py-1 text-[0.62rem] font-semibold text-white backdrop-blur">
                  {practice.n}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
                <div>
                  <h3 className="h3 text-ink">{practice.name}</h3>
                  <p className="body mt-2 text-muted">{practice.line}</p>
                </div>
                <div className="mt-5 flex items-center gap-2">
                  <span className="micro text-faint transition-colors group-hover:text-orange">
                    {copy.services.readMore}
                  </span>
                  <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}

          <div className="reveal flex flex-col justify-between rounded-[24px] bg-deep p-6 text-white md:p-8" style={d(420)}>
            <div>
              <p className="micro text-muted-light">{copy.services.cardKicker}</p>
              <h3 className="h3 mt-4 text-white">{copy.services.cardTitle}</h3>
              <p className="body mt-3 max-w-[34ch] text-white/65">{copy.services.cardBody}</p>
            </div>
            <Link
              to={pathIn(lang, "/contact")}
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-orange px-6 py-3 text-on-orange"
            >
              <span className="micro">{copy.services.cardCta}</span>
              <Arrow className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- clinic --- */

export function Clinic({ copy, lang }: { copy: Copy; lang: Lang }) {
  return (
    <section className="rounded-[32px] bg-deep py-20 text-white md:rounded-[48px] md:py-28">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 className="h2 reveal max-w-[18ch] text-white">{copy.clinic.title}</h2>
          <p className="body reveal max-w-[40ch] text-white/60" style={d(90)}>
            {copy.clinic.sub}
          </p>
        </div>

        <div className="mt-14 grid gap-10 border-t border-white/15 pt-10 md:grid-cols-3 md:gap-8">
          {copy.clinic.stages.map((stage, i) => (
            <div key={stage.n} className="reveal relative" style={d(i * 110)}>
              <div className="flex items-baseline justify-between gap-4">
                <span className="tabular text-[2.4rem] font-semibold leading-none text-white/20">{stage.n}</span>
                <span className="micro rounded-full border border-white/20 px-3 py-1 text-white/60">{stage.weeks}</span>
              </div>
              <h3 className="mt-6 text-[1.3rem] font-semibold leading-tight tracking-[-0.02em] text-white">{stage.name}</h3>
              <p className="micro mt-3 text-orange">{stage.short}</p>
              <p className="body mt-4 text-white/60">{stage.line}</p>
              <ul className="mt-5 space-y-2">
                {stage.points.map((point) => (
                  <li key={point} className="flex gap-3 text-[0.84rem] text-white/50">
                    <span aria-hidden className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-orange" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-4">
          <Link
            to={pathIn(lang, "/consulting")}
            className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-[#0f1a2f] transition-colors duration-200 hover:bg-orange hover:text-[#2a1707]"
          >
            <span className="micro">{copy.clinic.cta}</span>
            <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <p className="micro text-white/40">{copy.clinic.note}</p>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- reach --- */

export function Reach({ copy }: { copy: Copy }) {
  const [baghdad, erbil, basra, sulaymaniyah] = copy.reach.cities;
  return (
    <section className="bg-surface py-24 md:py-32">
      <div className="shell grid items-center gap-16 md:grid-cols-2">
        <div className="orbit reveal" aria-hidden>
          <div className="orbit__ring" />
          <div className="orbit__ring orbit__ring--mid" />
          <div className="orbit__ring orbit__ring--inner" />
          <div className="orbit__glow" />
          <div className="orbit__core">IQ</div>

          <div className="orbit__spoke" style={{ rotate: "-45deg" }} />
          <div className="orbit__spoke" style={{ rotate: "45deg" }} />
          <div className="orbit__spoke" style={{ rotate: "135deg" }} />
          <div className="orbit__spoke" style={{ rotate: "-135deg" }} />

          <span className="orbit__tag" style={{ left: "6%", top: "16%" }}>
            {baghdad}
          </span>
          <span className="orbit__tag" style={{ right: "2%", top: "22%" }}>
            {erbil}
          </span>
          <span className="orbit__tag" style={{ left: "6%", bottom: "18%" }}>
            {basra}
          </span>
          <span className="orbit__tag" style={{ right: "0%", bottom: "22%" }}>
            {sulaymaniyah}
          </span>
        </div>

        <div>
          <p className="micro reveal text-muted">{copy.reach.eyebrow}</p>
          <h2 className="h2 reveal mt-5 max-w-[16ch] text-ink" style={d(80)}>
            {copy.reach.title}
          </h2>
          <p className="body reveal mt-6 max-w-[46ch] text-muted" style={d(140)}>
            {copy.reach.body}
          </p>
          <span className="group mt-9 inline-flex flex-col gap-2">
            <span className="text-[1.05rem] font-medium text-ink">{copy.reach.cta}</span>
            <span className="relative block h-px w-full overflow-hidden bg-line-strong">
              <span className="absolute inset-0 -translate-x-full bg-orange transition-transform duration-500 group-hover:translate-x-0" />
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- levels --- */

export function Levels({ copy, lang }: { copy: Copy; lang: Lang }) {
  return (
    <section className="bg-paper py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-16">
          <h2 className="h2 reveal max-w-[20ch] text-ink">{copy.levels.title}</h2>
          <p className="body reveal max-w-[46ch] text-muted" style={d(90)}>
            {copy.levels.sub}
          </p>
        </div>

        <div className="mt-14 space-y-4 md:space-y-6">
          {copy.levels.items.map((level, i) => (
            <article
              key={level.n}
              className="reveal grid overflow-hidden rounded-[28px] border border-line bg-surface md:grid-cols-2"
              style={d(i * 80)}
            >
              <div className={`relative min-h-[240px] bg-navy md:min-h-[420px] ${i % 2 === 1 ? "md:order-2" : ""}`}>
                <img src={level.img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                <span className="level-chip">
                  <span className="level-chip__label">{copy.levels.levelLabel}</span>
                  <span className="level-chip__num">{level.n}</span>
                </span>
              </div>

              <div className="flex flex-col justify-between p-6 md:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-[clamp(1.5rem,2.5vw,2rem)] font-semibold leading-tight tracking-[-0.025em] text-ink">
                      {level.name}
                    </h3>
                    <span
                      className={`micro rounded-full px-3 py-1 ${
                        level.status === "Free" ? "bg-orange text-on-orange" : "border border-line-strong text-muted"
                      }`}
                    >
                      {level.status === "Free" ? copy.levels.free : copy.levels.paid}
                    </span>
                  </div>
                  <p className="body mt-4 max-w-[44ch] font-medium text-ink/85">{level.line}</p>
                  <p className="body mt-3 max-w-[46ch] text-muted">{level.body}</p>

                  <ul className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                    {level.points.map((point) => (
                      <li key={point} className="flex gap-2.5 text-[0.82rem] leading-relaxed text-muted">
                        <span aria-hidden className="mt-[0.42rem] h-1 w-1 shrink-0 rounded-full bg-orange" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    to={pathIn(lang, "/academy")}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-navy px-6 py-3 text-white transition-colors duration-200 hover:bg-deep"
                  >
                    <span className="micro">{level.cta}</span>
                    <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                  <span className="text-[0.78rem] text-muted">
                    {level.status === "Free" ? copy.levels.noFee : copy.levels.feeQuoted}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-8 border-t border-line-strong pt-8 md:grid-cols-3">
          {copy.levels.after.map((item, i) => (
            <div key={item.title} className="reveal" style={d(i * 90)}>
              <h3 className="text-[1.02rem] font-semibold text-ink">{item.title}</h3>
              <p className="body mt-2 max-w-[38ch] text-muted">{item.line}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- founder --- */

export function Founder({ copy }: { copy: Copy }) {
  return (
    <section className="rounded-b-[40px] bg-deep py-24 text-white md:rounded-b-[56px] md:py-32">
      <div className="shell">
        <div className="md:max-w-[62%]">
          <p className="micro reveal text-muted-light">{copy.founder.eyebrow}</p>
          <h2 className="h2 reveal mt-6 text-white" style={d(80)}>
            {copy.founder.title}
          </h2>
          <p className="body reveal mt-8 text-white/70" style={d(140)}>
            {copy.founder.p1}
          </p>
          <p className="body reveal mt-5 text-white/70" style={d(200)}>
            {copy.founder.p2}
          </p>
          <div className="reveal mt-10" style={d(260)}>
            <p className="text-[0.95rem] font-semibold uppercase tracking-[0.08em]">{copy.founder.signName}</p>
            <p className="micro mt-2 text-muted-light">{copy.founder.signRole}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- evidence --- */

export function Evidence({ copy }: { copy: Copy }) {
  return (
    <section className="bg-paper py-24 md:py-28">
      <div className="shell">
        <div className="grid gap-10 md:grid-cols-3 md:gap-12">
          {copy.evidence.facts.map((fact, i) => (
            <div key={fact.v} className="reveal border-t border-line-strong pt-6" style={d(i * 90)}>
              <p className="tabular text-[clamp(2.3rem,3.8vw,3.2rem)] font-semibold leading-none text-ink">{fact.v}</p>
              <p className="body mt-4 max-w-[32ch] text-muted">{fact.l}</p>
            </div>
          ))}
        </div>
        <p className="micro mt-12 text-muted/70">{copy.evidence.note}</p>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- close --- */

export function Close({ copy, lang, eyebrow }: { copy: Copy; lang: Lang; eyebrow?: string }) {
  return (
    <section className="bg-paper pb-20">
      <div className="shell">
        <div className="close-plate reveal px-6 py-16 text-center md:px-16 md:py-24">
          <p className="micro text-muted">{eyebrow ?? copy.close.eyebrow}</p>
          <h2 className="h2 mx-auto mt-6 max-w-[24ch] text-ink">{copy.close.title}</h2>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to={pathIn(lang, "/contact")}
              className="group inline-flex items-center gap-3 rounded-full bg-navy px-7 py-4 text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-deep"
            >
              <span className="micro">{copy.close.primary}</span>
              <Arrow className="text-sm transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
            <Link
              to={pathIn(lang, "/academy")}
              className="group relative overflow-hidden rounded-full bg-orange px-7 py-4 text-on-orange transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span className="micro relative z-10">{copy.close.secondary}</span>
              <span className="absolute inset-0 translate-y-full bg-deep transition-transform duration-300 group-hover:translate-y-0" />
              <span className="micro absolute inset-0 z-20 flex items-center justify-center text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                {copy.close.secondary}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ page header --- */

export function PageHead({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-deep pb-16 pt-36 text-white md:pb-24 md:pt-44">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.16) 0 1px, transparent 1px 46px), repeating-linear-gradient(0deg, rgba(255,255,255,0.16) 0 1px, transparent 1px 46px)",
          maskImage: "radial-gradient(70% 90% at 80% 10%, #000 0%, transparent 80%)",
        }}
      />
      <div className="shell relative">
        <p className="micro reveal text-muted-light">{eyebrow}</p>
        <h1 className="h2 reveal mt-6 max-w-[22ch] text-white" style={d(80)}>
          {title}
        </h1>
        <p className="body reveal mt-7 max-w-[56ch] text-white/65" style={d(150)}>
          {intro}
        </p>
        {children}
      </div>
    </section>
  );
}
