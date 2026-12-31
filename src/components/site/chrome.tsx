import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";

import { pathIn, type Copy, type Lang } from "../../content/site";
import { ThemeToggle, useTheme } from "./theme";
import { useContactInfo } from "./contact-context";

export function Wordmark({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <img
      src={light ? "/assets/logo-light.svg" : "/assets/logo.svg"}
      alt="Iraq Talent"
      width={1322}
      height={298}
      className={`block h-[24px] w-auto md:h-[28px] ${className}`}
    />
  );
}

function Burger({ open }: { open: boolean }) {
  return (
    <span className="relative flex h-3 w-4 flex-col justify-between" aria-hidden>
      <span className={`h-[1.5px] w-full bg-current transition-transform duration-300 ${open ? "translate-y-[5px] rotate-45" : ""}`} />
      <span className={`h-[1.5px] w-full bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
      <span className={`h-[1.5px] w-full bg-current transition-transform duration-300 ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
    </span>
  );
}

/** Plain language link, used in the footer where a control would be too loud. */
function LangLink({ lang }: { lang: Lang }) {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const other: Lang = lang === "ar" ? "en" : "ar";
  return (
    <a href={pathIn(other, path)} hrefLang={other} className="hover:text-white/80">
      {other === "ar" ? "العربية" : "English"}
    </a>
  );
}

/** EN / AR switch, pointing at the same page in the other language. */
function LangSwitch({ lang }: { lang: Lang }) {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const other: Lang = lang === "ar" ? "en" : "ar";
  return (
    <a
      href={pathIn(other, path)}
      hrefLang={other}
      aria-label={other === "ar" ? "التبديل إلى العربية" : "Switch to English"}
      className="grid h-10 min-w-[2.6rem] place-items-center rounded-full border border-line bg-surface px-2.5 text-ink transition-colors duration-300 hover:border-orange"
    >
      <span className="text-[0.72rem] font-semibold tracking-[0.06em]">{other === "ar" ? "ع" : "EN"}</span>
    </a>
  );
}

export function SiteHeader({ copy, lang }: { copy: Copy; lang: Lang }) {
  const [open, setOpen] = useState(false);
  const [lifted, setLifted] = useState(false);
  const { theme } = useTheme();
  const contact = useContactInfo();
  const place = lang === "ar" ? contact.addressAr : contact.address;

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Over the hero film the mark is white; once the bar turns opaque it follows
  // the theme, so the logo is never lost against what sits behind it.
  const lightMark = !lifted || theme === "dark";

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 ${lifted && !open ? "" : "site-head--floating"}`}>
        <div className="head-shell">
          <div className="shell flex items-center justify-between gap-2 py-3 md:gap-3 md:py-4">
            <Link to={pathIn(lang, "/")} aria-label="Iraq Talent" className="relative z-10 shrink-0">
              <Wordmark light={lightMark} />
            </Link>

            <div className="flex items-center gap-2">
              <Link
                to={pathIn(lang, "/contact")}
                className="group hidden items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-white lg:inline-flex"
              >
                <span className="micro">{copy.header.book}</span>
                <span className="arrow text-[0.7rem] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </Link>
              <Link
                to={pathIn(lang, "/academy")}
                className="group relative hidden overflow-hidden rounded-full bg-orange px-5 py-2.5 text-on-orange lg:inline-flex"
              >
                <span className="micro relative z-10">{copy.header.programs}</span>
                <span className="absolute inset-0 -translate-x-full bg-deep transition-transform duration-300 group-hover:translate-x-0" />
                <span className="micro absolute inset-0 z-20 flex items-center justify-center text-white opacity-0 transition-opacity delay-150 duration-200 group-hover:opacity-100">
                  {copy.header.programs}
                </span>
              </Link>

              <LangSwitch lang={lang} />
              <ThemeToggle />

              <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-label={open ? copy.header.close : copy.header.menu}
                className="relative z-10 flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2.5 text-ink transition-colors duration-300 hover:border-line-strong"
              >
                <Burger open={open} />
                <span className="micro">{open ? copy.header.close : copy.header.menu}</span>
                <span className="mx-0.5 hidden h-3.5 w-px bg-line-strong sm:block" />
                <span className="micro hidden text-muted sm:block">{copy.header.country}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full screen menu */}
      <div
        className={`fixed inset-0 z-40 bg-deep text-white transition-[opacity,visibility] duration-300 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="shell flex h-full flex-col justify-between overflow-y-auto pb-10 pt-28 md:pt-32">
          <nav className="grid gap-x-10 gap-y-2 md:grid-cols-[1.4fr_1fr]" aria-label="Main">
            <ul>
              {copy.nav.map((item, i) => (
                <li key={item.label} className="border-b border-white/10">
                  <Link
                    to={pathIn(lang, item.to)}
                    hash={item.hash}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline justify-between gap-6 py-3 md:py-4"
                  >
                    <span className="text-[1.4rem] font-semibold leading-tight tracking-[-0.02em] transition-colors duration-300 group-hover:text-orange md:text-[2rem]">
                      {item.label}
                    </span>
                    <span className="micro text-muted-light">{i + 1 < 10 ? `0${i + 1}` : i + 1}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-6 md:mt-0">
              <div>
                <p className="micro text-muted-light">{copy.menu.talk}</p>
                <a href={`mailto:${contact.email}`} className="mt-3 block text-lg font-medium hover:text-orange">
                  {contact.email}
                </a>
                <a
                  href={`tel:${contact.phone.replace(/\s/g, "")}`}
                  className="mt-1 block text-lg font-medium hover:text-orange"
                  dir="ltr"
                >
                  {contact.phone}
                </a>
              </div>
              <div>
                <p className="micro text-muted-light">{copy.menu.studio}</p>
                <p className="body mt-3 text-white/80">
                  {place}
                  <br />
                  {copy.brand.hours}
                </p>
              </div>
              <p className="body max-w-xs text-white/55">{copy.menu.blurb}</p>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}

export function SiteFooter({ copy, lang }: { copy: Copy; lang: Lang }) {
  const contact = useContactInfo();
  const place = lang === "ar" ? contact.addressAr : contact.address;
  return (
    <footer className="bg-deep pb-10 pt-20 text-white">
      <div className="shell">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <Wordmark light />
            <p className="body mt-6 max-w-[26ch] text-white/60">{copy.footer.blurb}</p>
          </div>

          <div>
            <p className="micro text-muted-light">{copy.footer.browse}</p>
            <ul className="mt-5 space-y-2.5">
              {copy.nav.map((item) => (
                <li key={item.label}>
                  <Link
                    to={pathIn(lang, item.to)}
                    hash={item.hash}
                    className="text-[1.02rem] font-medium text-white/85 transition-colors hover:text-orange"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="micro text-muted-light">{copy.footer.divisions}</p>
            <ul className="mt-5 space-y-2.5 text-[1.02rem] font-medium text-white/85">
              <li>
                <Link to={pathIn(lang, "/consulting")} className="transition-colors hover:text-orange">
                  {copy.nav[0].label}
                </Link>
              </li>
              <li>
                <Link to={pathIn(lang, "/academy")} className="transition-colors hover:text-orange">
                  {copy.nav[1].label}
                </Link>
              </li>
              <li className="text-white/45">{copy.footer.clinic}</li>
              <li className="text-white/45">{copy.footer.levels}</li>
            </ul>
          </div>

          <div>
            <p className="micro text-muted-light">{copy.footer.talk}</p>
            <a href={`mailto:${contact.email}`} className="mt-5 block text-[1.06rem] font-medium hover:text-orange">
              {contact.email}
            </a>
            <a
              href={`tel:${contact.phone.replace(/\s/g, "")}`}
              className="mt-2 block text-[1.06rem] font-medium hover:text-orange"
              dir="ltr"
            >
              {contact.phone}
            </a>
            <p className="body mt-4 text-white/60">
              {place}
              <br />
              {copy.brand.hours}
            </p>
          </div>
        </div>

        <div className="mt-16 h-px w-full bg-white/15" />
        <div className="mt-6 flex flex-col gap-3 text-[0.72rem] text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Iraq Talent. {copy.footer.rights}
          </p>
          <div className="flex flex-wrap gap-6">
            <Link to={pathIn(lang, "/contact")} className="hover:text-white/80">
              {copy.footer.privacy}
            </Link>
            <Link to={pathIn(lang, "/contact")} className="hover:text-white/80">
              {copy.footer.terms}
            </Link>
            <LangLink lang={lang} />
          </div>
        </div>
      </div>
    </footer>
  );
}
