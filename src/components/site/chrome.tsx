import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

import { brand, nav } from "../../content/site";
import { ThemeToggle, useTheme } from "./theme";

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
      <span
        className={`h-[1.5px] w-full bg-current transition-transform duration-300 ${open ? "translate-y-[5px] rotate-45" : ""}`}
      />
      <span className={`h-[1.5px] w-full bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
      <span
        className={`h-[1.5px] w-full bg-current transition-transform duration-300 ${open ? "-translate-y-[5px] -rotate-45" : ""}`}
      />
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [lifted, setLifted] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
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
          <div className="shell flex items-center justify-between gap-2 py-3 md:gap-4 md:py-4">
            <Link to="/" aria-label="Iraq Talent home" className="relative z-10 shrink-0">
              <Wordmark light={lightMark} />
            </Link>

            <div className="flex items-center gap-2">
              <Link
                to="/contact"
                className="group hidden items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-white md:inline-flex"
              >
                <span className="micro">Book a consultation</span>
                <span className="text-[0.7rem] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </Link>
              <Link
                to="/academy"
                className="group relative hidden overflow-hidden rounded-full bg-orange px-5 py-2.5 text-on-orange md:inline-flex"
              >
                <span className="micro relative z-10">Explore programs</span>
                <span className="absolute inset-0 -translate-x-full bg-deep transition-transform duration-300 group-hover:translate-x-0" />
                <span className="micro absolute inset-0 z-20 flex items-center justify-center text-white opacity-0 transition-opacity delay-150 duration-200 group-hover:opacity-100">
                  Explore programs
                </span>
              </Link>

              <ThemeToggle />

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-label={open ? "Close menu" : "Open menu"}
                className="relative z-10 flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2.5 text-ink transition-colors duration-300 hover:border-line-strong"
              >
                <Burger open={open} />
                <span className="micro">{open ? "Close" : "Menu"}</span>
                <span className="mx-0.5 hidden h-3.5 w-px bg-line-strong sm:block" />
                <span className="micro hidden text-muted sm:block">IQ</span>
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
              {nav.map((item, i) => (
                <li key={item.label} className="border-b border-white/10">
                  <Link
                    to={item.to}
                    hash={item.hash}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline justify-between gap-6 py-3 md:py-4"
                  >
                    <span className="text-[1.4rem] font-semibold leading-tight tracking-[-0.02em] transition-colors duration-300 group-hover:text-orange md:text-[2rem]">
                      {item.label}
                    </span>
                    <span className="micro text-muted-light">0{i + 1}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-6 md:mt-0">
              <div>
                <p className="micro text-muted-light">Talk to us</p>
                <a href={`mailto:${brand.email}`} className="mt-3 block text-lg font-medium hover:text-orange">
                  {brand.email}
                </a>
                <a
                  href={`tel:${brand.phone.replace(/\s/g, "")}`}
                  className="mt-1 block text-lg font-medium hover:text-orange"
                >
                  {brand.phone}
                </a>
              </div>
              <div>
                <p className="micro text-muted-light">Studio</p>
                <p className="body mt-3 text-white/80">
                  {brand.city}
                  <br />
                  {brand.hours}
                </p>
              </div>
              <p className="body max-w-xs text-white/55">
                Two divisions, one practice. Consulting for companies, development for people.
              </p>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-deep pb-10 pt-20 text-white">
      <div className="shell">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <Wordmark light />
            <p className="body mt-6 max-w-[26ch] text-white/60">
              Business consulting and talent development, based in Baghdad and working across Iraq.
            </p>
          </div>

          <div>
            <p className="micro text-muted-light">Browse</p>
            <ul className="mt-5 space-y-2.5">
              {nav.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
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
            <p className="micro text-muted-light">Divisions</p>
            <ul className="mt-5 space-y-2.5 text-[1.02rem] font-medium text-white/85">
              <li>
                <Link to="/consulting" className="transition-colors hover:text-orange">
                  Business consulting
                </Link>
              </li>
              <li>
                <Link to="/academy" className="transition-colors hover:text-orange">
                  Talent development
                </Link>
              </li>
              <li className="text-white/45">Management clinic</li>
              <li className="text-white/45">Level 01 to 03</li>
            </ul>
          </div>

          <div>
            <p className="micro text-muted-light">Let us talk</p>
            <a href={`mailto:${brand.email}`} className="mt-5 block text-[1.06rem] font-medium hover:text-orange">
              {brand.email}
            </a>
            <a
              href={`tel:${brand.phone.replace(/\s/g, "")}`}
              className="mt-2 block text-[1.06rem] font-medium hover:text-orange"
            >
              {brand.phone}
            </a>
            <p className="body mt-4 text-white/60">
              {brand.city}
              <br />
              {brand.hours}
            </p>
          </div>
        </div>

        <div className="mt-16 h-px w-full bg-surface/15" />
        <div className="mt-6 flex flex-col gap-3 text-[0.72rem] text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Iraq Talent. All rights reserved.</p>
          <div className="flex flex-wrap gap-6">
            <Link to="/contact" className="hover:text-white/80">
              Privacy
            </Link>
            <Link to="/contact" className="hover:text-white/80">
              Terms
            </Link>
            <span>English</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
