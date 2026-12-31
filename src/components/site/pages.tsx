import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";

import { pathIn, type Copy, type Lang } from "../../content/site";
import { SiteFooter, SiteHeader } from "./chrome";
import {
  Arrow,
  Clinic,
  Close,
  Evidence,
  Founder,
  Hero,
  Levels,
  PageHead,
  Paths,
  Reach,
  Services,
} from "./home-sections";
import { ClientStories, ServiceStories, SuccessStories, TalentShowcase } from "./stories";
import { SERVICE_SLUGS, type StoriesCopy } from "../../content/stories";
import { getEnquiryCaptcha, sendEnquiry } from "../../lib/api/enquiry.functions";
import { useContactInfo } from "./contact-context";

/* ------------------------------------------------------------------ home --- */

export function HomePage({ copy, stories, lang }: { copy: Copy; stories: StoriesCopy; lang: Lang }) {
  return (
    <>
      <SiteHeader copy={copy} lang={lang} />
      <main>
        <Hero copy={copy} lang={lang} />
        <Paths copy={copy} lang={lang} />
        <Services copy={copy} lang={lang} />
        <Clinic copy={copy} lang={lang} />
        <Levels copy={copy} lang={lang} />
        <SuccessStories copy={stories} lang={lang} />
        <Reach copy={copy} />
        <Founder copy={copy} />
        <Evidence copy={copy} />
        <Close copy={copy} lang={lang} />
      </main>
      <SiteFooter copy={copy} lang={lang} />
    </>
  );
}

/* ------------------------------------------------------------ consulting --- */

export function ConsultingPage({ copy, stories, lang }: { copy: Copy; stories: StoriesCopy; lang: Lang }) {
  const page = copy.pages.consulting;
  return (
    <>
      <SiteHeader copy={copy} lang={lang} />
      <main>
        <PageHead eyebrow={page.eyebrow} title={page.title} intro={page.intro}>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to={pathIn(lang, "/contact")}
              className="group inline-flex items-center gap-3 rounded-full bg-orange px-6 py-3 text-on-orange"
            >
              <span className="micro">{page.primary}</span>
              <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a
              href="#clinic"
              className="inline-flex items-center gap-3 rounded-full border border-white/25 px-6 py-3 text-white transition-colors hover:bg-white hover:text-ink"
            >
              <span className="micro">{page.secondary}</span>
            </a>
          </div>
        </PageHead>

        <section id="clinic" className="scroll-mt-24 bg-white py-24 md:py-32">
          <div className="shell">
            <div className="grid gap-10 md:grid-cols-[1fr_1.15fr] md:gap-20">
              <div>
                <p className="micro text-muted">{page.clinicEyebrow}</p>
                <h2 className="h2 mt-5 max-w-[15ch] text-ink">{page.clinicTitle}</h2>
              </div>
              <p className="body max-w-[52ch] text-muted md:pt-12">{page.clinicBody}</p>
            </div>

            <div className="relative mt-16">
              <div className="absolute inset-y-2 start-[13px] w-px bg-line md:start-[19px]" aria-hidden />
              <div className="space-y-12">
                {copy.clinic.stages.map((stage, i) => (
                  <div key={stage.n} className="relative grid gap-4 ps-12 md:grid-cols-[1fr_1.2fr] md:gap-12 md:ps-20">
                    <span
                      className="absolute start-0 top-0 grid h-7 w-7 place-items-center rounded-full bg-navy text-[0.62rem] font-semibold text-white md:h-10 md:w-10 md:text-[0.7rem]"
                      style={i === 1 ? { background: "var(--c-orange)", color: "var(--c-on-orange)" } : undefined}
                    >
                      {stage.n}
                    </span>
                    <h3 className="text-[clamp(1.35rem,2vw,1.75rem)] font-semibold leading-tight tracking-[-0.02em] text-ink">
                      {stage.name}
                    </h3>
                    <div>
                      <p className="body max-w-[46ch] text-muted">{stage.line}</p>
                      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                        {stage.points.map((point) => (
                          <li key={point} className="text-[0.8rem] text-muted">
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-paper py-24 md:py-32">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="h2 max-w-[16ch] text-ink">{page.listTitle}</h2>
              <p className="micro max-w-[32ch] text-muted">{page.listNote}</p>
            </div>

            <div className="mt-14 border-t border-line">
              {copy.practices.map((practice, i) => (
                <Link
                  key={practice.n}
                  to={pathIn(lang, `/consulting/${SERVICE_SLUGS[i]}`)}
                  className="group grid gap-3 border-b border-line py-7 transition-colors duration-300 hover:bg-surface md:grid-cols-[auto_0.9fr_1.1fr_auto] md:gap-10 md:py-8"
                >
                  <span className="tabular micro w-7 text-faint md:pt-2">{practice.n}</span>
                  <h3 className="text-[clamp(1.25rem,1.9vw,1.6rem)] font-semibold leading-tight tracking-[-0.02em] text-ink">
                    {practice.name}
                  </h3>
                  <div>
                    <p className="body text-muted">{practice.detail}</p>
                    <p className="mt-2 text-[0.78rem] text-faint">{practice.line}</p>
                  </div>
                  <span className="hidden place-items-center md:grid">
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-line-strong text-ink transition-colors duration-300 group-hover:border-orange group-hover:bg-orange group-hover:text-on-orange">
                      <Arrow />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <ClientStories copy={stories} lang={lang} />

        <Close copy={copy} lang={lang} eyebrow={page.closeEyebrow} />
      </main>
      <SiteFooter copy={copy} lang={lang} />
    </>
  );
}

/* --------------------------------------------------------------- academy --- */

export function AcademyPage({ copy, stories, lang }: { copy: Copy; stories: StoriesCopy; lang: Lang }) {
  const page = copy.pages.academy;
  return (
    <>
      <SiteHeader copy={copy} lang={lang} />
      <main>
        <PageHead eyebrow={page.eyebrow} title={page.title} intro={page.intro}>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to={pathIn(lang, "/contact")}
              className="group inline-flex items-center gap-3 rounded-full bg-orange px-6 py-3 text-on-orange"
            >
              <span className="micro">{page.primary}</span>
              <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </PageHead>

        <section className="bg-surface py-24 md:py-32">
          <div className="shell">
            <div className="space-y-5">
              {copy.levels.items.map((level, i) => (
                <article
                  key={level.n}
                  className="grid gap-8 rounded-[32px] border border-line p-7 md:grid-cols-[auto_1fr_1fr] md:gap-12 md:p-12"
                  style={
                    i === 1
                      ? { background: "var(--c-navy)", color: "#ffffff", borderColor: "rgba(255,255,255,0.14)" }
                      : i === 2
                        ? {
                            background: "var(--c-orange)",
                            color: "var(--c-on-orange)",
                            borderColor: "rgba(42,23,7,0.14)",
                          }
                        : { background: "var(--c-surface-2)", color: "var(--c-ink)" }
                  }
                >
                  <div className="flex items-start gap-4">
                    <span className="tabular text-[2.6rem] font-semibold leading-none opacity-30 md:text-[3.4rem]">
                      {level.n}
                    </span>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight tracking-[-0.02em]">
                        {level.name}
                      </h2>
                      <span
                        className="micro rounded-full px-3 py-1"
                        style={
                          level.status === "Free"
                            ? { background: "var(--c-orange)", color: "var(--c-on-orange)" }
                            : { border: "1px solid currentColor", opacity: 0.75 }
                        }
                      >
                        {level.status === "Free" ? copy.levels.free : copy.levels.paid}
                      </span>
                    </div>
                    <p className="body mt-4 max-w-[40ch] opacity-80">{level.line}</p>
                  </div>

                  <div className="flex flex-col justify-between gap-6">
                    <ul className="space-y-2">
                      {level.points.map((point) => (
                        <li key={point} className="flex gap-3 text-[0.88rem] leading-relaxed opacity-85">
                          <span aria-hidden className="mt-[0.5rem] h-1 w-1 shrink-0 rounded-full bg-current" />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={pathIn(lang, "/contact")}
                      className="inline-flex w-fit items-center gap-2 rounded-full border px-5 py-2.5 transition-colors duration-200"
                      style={{ borderColor: "currentColor" }}
                    >
                      <span className="micro">
                        {page.apply} {level.n}
                      </span>
                      <Arrow />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-paper py-24 md:py-28">
          <div className="shell grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="micro text-muted">{page.afterEyebrow}</p>
              <h2 className="h2 mt-5 max-w-[14ch] text-ink">{page.afterTitle}</h2>
            </div>
            <div className="divide-y divide-line border-t border-line">
              {copy.levels.after.map((item) => (
                <div key={item.title} className="py-6">
                  <h3 className="h3 text-ink">{item.title}</h3>
                  <p className="body mt-2 max-w-[48ch] text-muted">{item.line}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <TalentShowcase copy={stories} lang={lang} />

        <Close copy={copy} lang={lang} eyebrow={page.closeEyebrow} />
      </main>
      <SiteFooter copy={copy} lang={lang} />
    </>
  );
}

/* ----------------------------------------------------------------- about --- */

export function AboutPage({ copy, lang }: { copy: Copy; lang: Lang }) {
  const page = copy.pages.about;
  const contact = useContactInfo();
  const place = lang === "ar" ? contact.addressAr : contact.address;
  return (
    <>
      <SiteHeader copy={copy} lang={lang} />
      <main>
        <PageHead eyebrow={page.eyebrow} title={page.title} intro={page.intro} />

        <section className="bg-surface py-24 md:py-32">
          <div className="shell grid gap-14 md:grid-cols-2 md:gap-20">
            <div>
              <p className="micro text-muted">{page.divOne}</p>
              <h2 className="h2 mt-5 max-w-[15ch] text-ink">{page.divOneTitle}</h2>
              <p className="body mt-6 max-w-[46ch] text-muted">{page.divOneBody}</p>
              <Link to={pathIn(lang, "/consulting")} className="group mt-8 inline-flex items-center gap-2 text-[0.95rem] font-medium text-ink">
                <span className="border-b border-line-strong pb-0.5 transition-colors group-hover:border-orange">
                  {page.divOneLink}
                </span>
                <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            <div>
              <p className="micro text-muted">{page.divTwo}</p>
              <h2 className="h2 mt-5 max-w-[15ch] text-ink">{page.divTwoTitle}</h2>
              <p className="body mt-6 max-w-[46ch] text-muted">{page.divTwoBody}</p>
              <Link to={pathIn(lang, "/academy")} className="group mt-8 inline-flex items-center gap-2 text-[0.95rem] font-medium text-ink">
                <span className="border-b border-line-strong pb-0.5 transition-colors group-hover:border-orange">
                  {page.divTwoLink}
                </span>
                <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-paper py-24 md:py-28">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="h2 max-w-[14ch] text-ink">{page.valuesTitle}</h2>
              <p className="micro max-w-[30ch] text-muted">{page.valuesNote}</p>
            </div>
            <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2">
              {copy.values.map((value) => (
                <div key={value.n} className="border-t border-line-strong pt-6">
                  <div className="flex items-baseline gap-4">
                    <span className="tabular micro text-faint">{value.n}</span>
                    <h3 className="h3 text-ink">{value.name}</h3>
                  </div>
                  <p className="body mt-3 max-w-[44ch] ps-10 text-muted">{value.line}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Founder copy={copy} />
        <Reach copy={copy} />

        <section className="bg-surface py-20">
          <div className="shell flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="micro text-muted">{page.direct}</p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-3 block text-[clamp(1.4rem,2.4vw,2rem)] font-semibold tracking-[-0.02em] text-ink hover:text-orange"
              >
                {contact.email}
              </a>
            </div>
            <p className="body text-muted">
              {place}
              <br />
              {copy.brand.hours}
            </p>
          </div>
        </section>

        <Close copy={copy} lang={lang} eyebrow={page.closeEyebrow} />
      </main>
      <SiteFooter copy={copy} lang={lang} />
    </>
  );
}

/* --------------------------------------------------------------- contact --- */

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="micro text-muted">{label}</span>
      {children}
      {hint ? <span className="mt-2 block text-[0.72rem] text-muted">{hint}</span> : null}
    </label>
  );
}

const inputClass =
  "mt-2 w-full rounded-[14px] border border-line bg-surface px-4 py-3 text-[0.98rem] text-ink outline-none transition-colors placeholder:text-faint focus:border-orange";

export function ContactPage({ copy, lang }: { copy: Copy; lang: Lang }) {
  const page = copy.pages.contact;
  const contact = useContactInfo();
  const place = lang === "ar" ? contact.addressAr : contact.address;
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [captcha, setCaptcha] = useState<{ a: number; b: number; token: string } | null>(null);

  const refreshCaptcha = useCallback(async () => {
    try {
      setCaptcha(await getEnquiryCaptcha());
    } catch {
      setCaptcha(null);
    }
  }, []);

  useEffect(() => {
    void refreshCaptcha();
  }, [refreshCaptcha]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError("");
    try {
      const result = await sendEnquiry({
        data: {
          name: String(data.get("name") ?? ""),
          company: String(data.get("company") ?? ""),
          email: String(data.get("email") ?? ""),
          interest: String(data.get("interest") ?? page.interests[0]),
          message: String(data.get("message") ?? ""),
          answer: String(data.get("answer") ?? ""),
          token: captcha?.token ?? "",
          trap: String(data.get("trap") ?? ""),
        },
      });
      if (result.ok) {
        setStatus("sent");
        form.reset();
        void refreshCaptcha();
      } else {
        setStatus("error");
        setError(
          result.code === "captcha"
            ? page.captchaWrong
            : result.code === "rate"
              ? page.slowDown
              : page.errorDefault,
        );
        void refreshCaptcha();
      }
    } catch {
      setStatus("error");
      setError(page.errorDefault);
      void refreshCaptcha();
    }
  }

  return (
    <>
      <SiteHeader copy={copy} lang={lang} />
      <main>
        <PageHead eyebrow={page.eyebrow} title={page.title} intro={page.intro} />

        <section className="bg-paper py-20 md:py-28">
          <div className="shell grid gap-14 md:grid-cols-[1.15fr_0.85fr] md:gap-20">
            <div>
              {status === "sent" ? (
                <div className="rounded-[28px] border border-line bg-surface p-8 md:p-12">
                  <p className="micro text-orange">{page.successKicker}</p>
                  <h2 className="h2 mt-4 text-ink">{page.successTitle}</h2>
                  <p className="body mt-5 max-w-[44ch] text-muted">
                    {page.successBody} {contact.phone}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-8 inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-ink transition-colors hover:bg-navy hover:text-white"
                  >
                    <span className="micro">{page.again}</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="rounded-[28px] border border-line bg-surface p-6 md:p-10">
                  <div className="grid gap-6 md:grid-cols-2">
                    <Field label={page.name}>
                      <input name="name" required minLength={2} className={inputClass} placeholder={page.namePlaceholder} />
                    </Field>
                    <Field label={page.company} hint={page.companyHint}>
                      <input name="company" className={inputClass} placeholder={page.companyPlaceholder} />
                    </Field>
                    <Field label={page.email}>
                      <input name="email" type="email" required className={inputClass} placeholder={page.emailPlaceholder} dir="ltr" />
                    </Field>
                    <Field label={page.topic}>
                      <select name="interest" className={inputClass} defaultValue={page.interests[0]}>
                        {page.interests.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <div className="mt-6">
                    <Field label={page.message} hint={page.messageHint}>
                      <textarea
                        name="message"
                        required
                        minLength={10}
                        rows={5}
                        className={`${inputClass} resize-y`}
                        placeholder={page.messagePlaceholder}
                      />
                    </Field>
                  </div>

                  {/* honeypot: hidden from people, catches naive bots */}
                  <input
                    type="text"
                    name="trap"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="pointer-events-none absolute h-0 w-0 opacity-0"
                  />

                  <div className="mt-6 flex flex-wrap items-end gap-4">
                    <div>
                      <p className="micro text-muted">{page.captchaLabel}</p>
                      <div className="mt-2 flex items-center gap-3">
                        <span
                          dir="ltr"
                          className="tabular select-none rounded-[12px] border border-line bg-surface-2 px-4 py-3 text-[0.95rem] font-semibold text-ink"
                        >
                          {captcha ? `${captcha.a} + ${captcha.b} =` : "0 + 0 ="}
                        </span>
                        <input
                          name="answer"
                          required
                          inputMode="numeric"
                          autoComplete="off"
                          aria-label={page.captchaLabel}
                          className="w-24 rounded-[12px] border border-line bg-surface px-4 py-3 text-center text-[0.95rem] text-ink outline-none focus:border-orange"
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => void refreshCaptcha()}
                      className="rounded-full border border-line-strong px-4 py-3 text-ink transition-colors hover:border-orange"
                    >
                      <span className="micro">{page.captchaRefresh}</span>
                    </button>
                  </div>

                  {status === "error" ? (
                    <p role="alert" className="mt-4 rounded-[12px] bg-[#fdecec] px-4 py-3 text-[0.85rem] text-[#8a1c1c]">
                      {error}
                    </p>
                  ) : null}

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="inline-flex items-center gap-3 rounded-full bg-navy px-7 py-4 text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-deep disabled:translate-y-0 disabled:opacity-60"
                    >
                      <span className="micro">{status === "sending" ? page.sending : page.submit}</span>
                      <Arrow />
                    </button>
                    <p className="text-[0.78rem] text-muted">{page.privacyNote}</p>
                  </div>
                </form>
              )}
            </div>

            <aside className="md:pt-2">
              <p className="micro text-muted">{page.direct}</p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-3 block text-[1.35rem] font-semibold tracking-[-0.02em] text-ink hover:text-orange"
              >
                {contact.email}
              </a>
              <a
                href={`tel:${contact.phone.replace(/\s/g, "")}`}
                className="mt-2 block text-[1.35rem] font-semibold tracking-[-0.02em] text-ink hover:text-orange"
                dir="ltr"
              >
                {contact.phone}
              </a>

              <div className="mt-10 h-px w-full bg-line" />
              <div className="mt-8">
                <p className="micro text-muted">{page.studio}</p>
                <p className="body mt-3 text-ink">{place}</p>
                <p className="body mt-1 text-muted">{copy.brand.hours}</p>
              </div>

              <div className="mt-10 h-px w-full bg-line" />
              <div className="mt-8">
                <p className="micro text-muted">{page.visits}</p>
                <p className="body mt-3 max-w-[32ch] text-muted">{page.visitsBody}</p>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter copy={copy} lang={lang} />
    </>
  );
}

/* --------------------------------------------------------- service page --- */

export function ServicePage({
  copy,
  stories,
  lang,
  slug,
}: {
  copy: Copy;
  stories: StoriesCopy;
  lang: Lang;
  slug: string;
}) {
  const index = (SERVICE_SLUGS as readonly string[]).indexOf(slug);
  const practice = index >= 0 ? copy.practices[index] : undefined;
  const detail = stories.service[slug];

  if (!practice || !detail) {
    return (
      <>
        <SiteHeader copy={copy} lang={lang} />
        <main className="min-h-[70vh] bg-paper">
          <div className="shell flex min-h-[60vh] flex-col items-start justify-center gap-6 py-32">
            <p className="micro text-muted">404</p>
            <h1 className="h2 max-w-[20ch] text-ink">{copy.services.cardTitle}</h1>
            <Link
              to={pathIn(lang, "/consulting")}
              className="inline-flex items-center gap-3 rounded-full bg-navy px-6 py-3 text-white"
            >
              <span className="micro">{stories.servicePage.back}</span>
              <Arrow />
            </Link>
          </div>
        </main>
        <SiteFooter copy={copy} lang={lang} />
      </>
    );
  }

  return (
    <>
      <SiteHeader copy={copy} lang={lang} />
      <main>
        <PageHead eyebrow={stories.servicePage.kicker} title={practice.name} intro={detail.intro}>
          <div className="mt-10 flex flex-wrap items-center gap-8">
            <Link
              to={pathIn(lang, "/contact")}
              className="group inline-flex items-center gap-3 rounded-full bg-orange px-6 py-3 text-on-orange"
            >
              <span className="micro">{stories.servicePage.cta}</span>
              <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              to={pathIn(lang, "/consulting")}
              className="group inline-flex items-center gap-2 text-[0.9rem] font-medium text-white/60 hover:text-white"
            >
              <Arrow className="rotate-180" />
              {stories.servicePage.back}
            </Link>
          </div>
        </PageHead>

        <section className="bg-surface py-20 md:py-28">
          <div className="shell grid gap-14 md:grid-cols-2 md:gap-20">
            <div>
              <p className="micro text-muted">{stories.servicePage.covers}</p>
              <h2 className="h2 mt-5 max-w-[16ch] text-ink">{practice.name}</h2>
              <p className="body mt-5 max-w-[46ch] text-muted">{practice.detail}</p>
              <ul className="mt-8 space-y-3">
                {detail.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-[0.95rem] text-ink/85">
                    <span aria-hidden className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[28px] border border-line bg-surface-2 p-7 md:p-10">
              <p className="micro text-muted">{copy.clinic.title}</p>
              <div className="mt-7 space-y-7">
                {copy.clinic.stages.map((stage) => (
                  <div key={stage.n} className="border-t border-line pt-5 first:border-0 first:pt-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="tabular text-[1.05rem] font-semibold text-faint">{stage.n}</span>
                      <span className="micro text-muted">{stage.weeks}</span>
                    </div>
                    <h3 className="mt-2 text-[1.05rem] font-semibold leading-snug text-ink">{stage.name}</h3>
                    <p className="body mt-1.5 text-muted">{stage.short}</p>
                  </div>
                ))}
              </div>
              <Link
                to={pathIn(lang, "/consulting")}
                hash="clinic"
                className="group mt-8 inline-flex items-center gap-2 text-[0.9rem] font-medium text-ink"
              >
                <span className="border-b border-line-strong pb-0.5 transition-colors group-hover:border-orange">
                  {copy.clinic.cta}
                </span>
                <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>

        <ServiceStories copy={stories} lang={lang} slug={slug} />

        <Close copy={copy} lang={lang} eyebrow={copy.pages.consulting.closeEyebrow} />
      </main>
      <SiteFooter copy={copy} lang={lang} />
    </>
  );
}
