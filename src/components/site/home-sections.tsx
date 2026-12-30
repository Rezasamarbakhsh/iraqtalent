import { Link } from "@tanstack/react-router";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

import { afterLevels, clinic, facts, heroReel, levels, paths, practices } from "../../content/site";

const d = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

/* ------------------------------------------------------------------ hero --- */

// Drop a real Iraq Talent hero film in here and the reel steps aside.
const HERO_VIDEO: string | null = null;

function HeroReel() {
  const [index, setIndex] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (query.matches) {
      setStill(true);
      return;
    }
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % heroReel.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, []);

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

  return (
    <div className="absolute inset-0" aria-hidden>
      {heroReel.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          loading={i === 0 ? "eager" : "lazy"}
          className={`hero-reel absolute inset-0 h-full w-full object-cover ${
            i === index ? "hero-reel--on" : ""
          } ${still ? "hero-reel--still" : ""}`}
        />
      ))}
    </div>
  );
}

type HeadWord = { text: string; accent?: boolean };

const HEADLINE: HeadWord[][] = [
  [{ text: "Building" }, { text: "better", accent: true }, { text: "businesses." }],
  [{ text: "Developing" }, { text: "better", accent: true }, { text: "leaders." }],
];

const TYPE_BASE = 110; // ms before the first character
const TYPE_STEP = 22; // ms between characters

// Flat character timeline across both lines, so line two carries on typing
// where line one stopped.
const TYPED = (() => {
  let n = 0;
  return HEADLINE.map((words) =>
    words.map((word) => {
      const chars = Array.from(word.text).map((ch) => {
        const delay = TYPE_BASE + n * TYPE_STEP;
        n += 1;
        return { ch, delay };
      });
      n += 1; // a beat for the space
      return { ...word, chars };
    }),
  );
})();

const TYPE_DONE = TYPE_BASE + (TYPED.flat().reduce((sum, w) => sum + w.chars.length + 1, 0) - 1) * TYPE_STEP;

function TypedHeadline() {
  return (
    <h1 className="display mx-auto max-w-[56rem]">
      {/* Real sentence for search engines and screen readers; the split
          characters below are the visual typing effect only. */}
      <span className="sr-only">Building better businesses. Developing better leaders.</span>
      <span aria-hidden="true">
      {TYPED.map((words, li) => (
        <span key={li} className="ty-line">
          {words.map((word, wi) => (
            <span key={wi} className={`ty-word ${word.accent ? "text-orange" : ""}`}>
              {word.chars.map((c, ci) => (
                <span key={ci} className="ty-char" style={{ animationDelay: `${c.delay}ms` }}>
                  {c.ch}
                </span>
              ))}
              {wi < words.length - 1 ? <span className="ty-space"> </span> : null}
            </span>
          ))}
        </span>
      ))}
      </span>
    </h1>
  );
}

export function Hero() {
  return (
    <section className="relative isolate min-h-[100dvh] overflow-hidden bg-deep text-white">
      <HeroReel />
      <div className="hero-veil" aria-hidden />

      <div className="shell relative z-10 flex min-h-[100dvh] flex-col pb-8 pt-24 md:pt-28">
        <div className="flex-1" />
        <div className="mx-auto w-full max-w-[56rem] text-center">
          <TypedHeadline />

          <div className="mx-auto mt-8 h-px w-28 md:w-36 w-rule" style={{ animationDelay: `${TYPE_DONE + 120}ms` }} />

          <p className="reveal mx-auto mt-7 max-w-[44ch] text-[clamp(0.95rem,1.1vw,1.08rem)] leading-relaxed text-white/80" style={d(TYPE_DONE + 260)}>
            Business consulting and talent development for companies and people across Iraq.
          </p>
        </div>

        <div className="mt-12 flex items-end justify-between gap-6 md:mt-16">
          <p className="micro leading-[1.7] text-white/70">
            Baghdad based
            <br />
            Iraq wide
          </p>
          <p className="micro text-right leading-[1.7] text-white/50">
            Two divisions
            <br />
            One practice
          </p>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- paths --- */

export function Paths() {
  return (
    <section className="panel-band border-b border-line py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-5 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-16">
          <h2 className="h2 reveal max-w-[19ch] text-ink">Two doors. Pick the one you are standing at.</h2>
          <p className="micro reveal max-w-[30ch] text-muted md:justify-self-end md:pb-2 md:text-right" style={d(80)}>
            Companies and individuals use different parts of this practice
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:mt-14 md:grid-cols-2 md:gap-6">
          {paths.map((path, i) => (
            <Link
              key={path.title}
              to={path.to}
              className="group reveal relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[28px] border border-line bg-surface p-7 shadow-[0_24px_60px_-46px_rgba(15,26,47,0.6)] transition-all duration-300 hover:-translate-y-1 hover:border-line-strong md:min-h-[360px] md:p-10"
              style={d(i * 110)}
            >
              <div className="flex items-start justify-between gap-6">
                <span className="micro text-muted">{path.kicker}</span>
                <span className="tabular micro text-faint">{path.n}</span>
              </div>

              <div>
                <h3 className="text-[clamp(1.6rem,2.6vw,2.15rem)] font-semibold leading-none tracking-[-0.03em] text-ink">
                  {path.title}
                </h3>
                <p className="body mt-4 max-w-[36ch] font-medium text-ink/80">{path.line}</p>
                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  {path.points.map((point) => (
                    <li key={point} className="text-[0.8rem] font-medium text-muted">
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex items-center gap-3">
                  <span className="text-[0.95rem] font-medium text-ink">{path.cta}</span>
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-line-strong text-ink transition-all duration-300 group-hover:border-orange group-hover:bg-orange group-hover:text-on-orange">
                    ↗
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- services --- */

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-paper py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-16">
          <div>
            <p className="micro reveal text-muted">Our services</p>
            <h2 className="h2 reveal mt-5 max-w-[18ch] text-ink" style={d(80)}>
              Seven practices, run through one diagnosis.
            </h2>
          </div>
          <p className="body reveal max-w-[46ch] text-muted" style={d(150)}>
            Most problems arrive looking like a sales problem or a staffing problem. We start with the management clinic,
            write down what we find, and then bring in the practice that fits.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3 md:gap-5">
          {practices.map((p, i) => (
            <Link
              key={p.n}
              to="/consulting"
              className="group reveal flex flex-col overflow-hidden rounded-[24px] border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-line-strong"
              style={d(i * 60)}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                <img
                  src={p.img}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="tabular absolute left-4 top-4 rounded-full bg-deep/70 px-2.5 py-1 text-[0.62rem] font-semibold text-white backdrop-blur">
                  {p.n}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
                <div>
                  <h3 className="h3 text-ink">{p.name}</h3>
                  <p className="body mt-2 text-muted">{p.line}</p>
                </div>
                <div className="mt-5 flex items-center gap-2">
                  <span className="micro text-faint transition-colors group-hover:text-orange">Read more</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </div>
              </div>
            </Link>
          ))}

          <div className="reveal flex flex-col justify-between rounded-[24px] bg-deep p-6 text-white md:p-8" style={d(420)}>
            <div>
              <p className="micro text-muted-light">Start here</p>
              <h3 className="h3 mt-4 text-white">Not sure which one you need?</h3>
              <p className="body mt-3 max-w-[34ch] text-white/65">
                That is what the first conversation is for. Bring the problem, not the brief.
              </p>
            </div>
            <Link
              to="/contact"
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-orange px-6 py-3 text-[var(--c-on-orange)]"
            >
              <span className="micro">Book a consultation</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- clinic --- */

export function Clinic() {
  return (
    <section className="rounded-[32px] bg-deep py-20 text-white md:rounded-[48px] md:py-28">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 className="h2 reveal max-w-[18ch] text-white">
            The management clinic, in three stages.
          </h2>
          <p className="body reveal max-w-[40ch] text-white/60" style={d(90)}>
            Every consulting engagement starts here. Nothing is implemented until the diagnosis is agreed in writing.
          </p>
        </div>

        <div className="mt-14 grid gap-10 border-t border-white/15 pt-10 md:grid-cols-3 md:gap-8">
          {clinic.map((stage, i) => (
            <div key={stage.n} className="reveal relative" style={d(i * 110)}>
              <div className="flex items-baseline justify-between gap-4">
                <span className="tabular text-[2.4rem] font-semibold leading-none text-white/20">{stage.n}</span>
                <span className="micro rounded-full border border-white/20 px-3 py-1 text-white/60">{stage.weeks}</span>
              </div>
              <h3 className="mt-6 text-[1.3rem] font-semibold leading-tight tracking-[-0.02em] text-white">
                {stage.name}
              </h3>
              <p className="micro mt-3 text-orange">{stage.short}</p>
              <p className="body mt-4 text-white/60">{stage.line}</p>
              <ul className="mt-5 space-y-2">
                {stage.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[0.84rem] text-white/50">
                    <span aria-hidden className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-orange" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-4">
          <Link
            to="/consulting"
            className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-[#0f1a2f] transition-colors duration-200 hover:bg-orange hover:text-[#2a1707]"
          >
            <span className="micro">How the clinic runs</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
          <p className="micro text-white/40">Visits by appointment, Baghdad</p>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- reach --- */

export function Reach() {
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
            Baghdad
          </span>
          <span className="orbit__tag" style={{ right: "2%", top: "22%" }}>
            Erbil
          </span>
          <span className="orbit__tag" style={{ left: "6%", bottom: "18%" }}>
            Basra
          </span>
          <span className="orbit__tag" style={{ right: "0%", bottom: "22%" }}>
            Sulaymaniyah
          </span>
        </div>

        <div>
          <p className="micro reveal text-muted">Where we work</p>
          <h2 className="h2 reveal mt-5 max-w-[16ch] text-ink" style={d(80)}>
            Baghdad is home. The work is national.
          </h2>
          <p className="body reveal mt-6 max-w-[46ch] text-muted" style={d(140)}>
            Our consultants travel to the client, not the other way around. Engagements run on site in Baghdad, Erbil,
            Basra and Sulaymaniyah. The management clinic and the academy are hosted in Baghdad.
          </p>
          <Link to="/contact" className="group mt-9 inline-flex flex-col gap-2">
            <span className="text-[1.05rem] font-medium text-ink">Plan a conversation</span>
            <span className="relative block h-px w-full overflow-hidden bg-navy/20">
              <span className="absolute inset-0 -translate-x-full bg-orange transition-transform duration-500 group-hover:translate-x-0" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- levels --- */

export function Levels() {
  return (
    <section className="bg-paper py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-16">
          <h2 className="h2 reveal max-w-[20ch] text-ink">
            Talent development,
            <br />
            in three levels.
          </h2>
          <p className="body reveal max-w-[46ch] text-muted" style={d(90)}>
            Level 01 is open to anyone. Level 02 is by assessment. Level 03 takes experienced specialists straight in,
            with no requirement to have done level 02.
          </p>
        </div>

        <div className="mt-14 space-y-4 md:space-y-6">
          {levels.map((level, i) => (
            <article
              key={level.n}
              className="reveal grid overflow-hidden rounded-[28px] border border-line bg-surface md:grid-cols-2"
              style={d(i * 80)}
            >
              <div className={`relative min-h-[240px] bg-navy md:min-h-[420px] ${i % 2 === 1 ? "md:order-2" : ""}`}>
                <img src={level.img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                <span className="absolute left-5 top-5 rounded-full bg-deep/70 px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur">
                  Level {level.n}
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
                        level.status === "Free" ? "bg-orange text-[var(--c-on-orange)]" : "border border-line-strong text-faint"
                      }`}
                    >
                      {level.status}
                    </span>
                  </div>
                  <p className="body mt-4 max-w-[44ch] font-medium text-ink/85">{level.line}</p>
                  <p className="body mt-3 max-w-[46ch] text-muted">{level.body}</p>

                  <ul className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                    {level.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-[0.82rem] leading-relaxed text-faint">
                        <span aria-hidden className="mt-[0.42rem] h-1 w-1 shrink-0 rounded-full bg-orange" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    to="/academy"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-navy px-6 py-3 text-white transition-colors duration-200 hover:bg-deep"
                  >
                    <span className="micro">{level.cta}</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
                  </Link>
                  <span className="text-[0.78rem] text-muted">
                    {level.status === "Free" ? "No fee" : "Fee quoted per cohort"}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-8 border-t border-line pt-8 md:grid-cols-3">
          {afterLevels.map((item, i) => (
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

export function Founder() {
  return (
    <section className="rounded-b-[40px] bg-deep py-24 text-white md:rounded-b-[56px] md:py-32">
      <div className="shell">
        <div className="md:max-w-[62%]">
          <p className="micro reveal text-muted-light">Why we started</p>
          <h2 className="h2 reveal mt-6 text-white" style={d(80)}>
            Advice is cheap. A diagnosis is not.
          </h2>
          <p className="body reveal mt-8 text-white/70" style={d(140)}>
            Iraq has no shortage of consultants arriving with a deck and a template. What it lacks is people who will sit
            in the business long enough to find the real constraint, including the ones nobody wants to say out loud.
          </p>
          <p className="body reveal mt-5 text-white/70" style={d(200)}>
            We started Iraq Talent to run the two halves of that problem together. Companies get a diagnosis they can act
            on. Individuals get the training that makes them worth hiring. Neither half works without the other.
          </p>
          <div className="reveal mt-10" style={d(260)}>
            <p className="text-[0.95rem] font-semibold uppercase tracking-[0.08em]">Founding partners</p>
            <p className="micro mt-2 text-muted-light">Iraq Talent, Baghdad</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- evidence --- */

export function Evidence() {
  return (
    <section className="bg-paper py-24 md:py-28">
      <div className="shell">
        <div className="grid gap-10 md:grid-cols-3 md:gap-12">
          {facts.map((f, i) => (
            <div key={f.v} className="reveal border-t border-line pt-6" style={d(i * 90)}>
              <p className="tabular text-[clamp(2.3rem,3.8vw,3.2rem)] font-semibold leading-none text-navy">{f.v}</p>
              <p className="body mt-4 max-w-[32ch] text-muted">{f.l}</p>
            </div>
          ))}
        </div>
        <p className="micro mt-12 text-muted/70">Published industry research on training and retention</p>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- close --- */

export function Close({ eyebrow = "Ready when you are" }: { eyebrow?: string }) {
  return (
    <section className="bg-paper pb-20">
      <div className="shell">
        <div className="close-plate reveal px-6 py-16 text-center md:px-16 md:py-24">
          <p className="micro text-faint">{eyebrow}</p>
          <h2 className="h2 mx-auto mt-6 max-w-[24ch] text-ink">Begin with a diagnosis, or begin with a course.</h2>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-navy px-7 py-4 text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-deep"
            >
              <span className="micro">Book a consultation</span>
              <span className="text-sm transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </Link>
            <Link
              to="/academy"
              className="group relative overflow-hidden rounded-full bg-orange px-7 py-4 text-[var(--c-on-orange)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span className="micro relative z-10">Explore programs</span>
              <span className="absolute inset-0 translate-y-full bg-deep transition-transform duration-300 group-hover:translate-y-0" />
              <span className="micro absolute inset-0 z-20 flex items-center justify-center text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                Explore programs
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
