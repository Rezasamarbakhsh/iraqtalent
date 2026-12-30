import { createFileRoute, Link } from "@tanstack/react-router";

import { SiteFooter, SiteHeader } from "../components/site/chrome";
import { Close, PageHead } from "../components/site/home-sections";
import { clinic, practices } from "../content/site";

export const Route = createFileRoute("/consulting")({
  head: () => ({
    meta: [
      { title: "Business consulting | Iraq Talent" },
      {
        name: "description",
        content:
          "Management, financial, investment, marketing, sales, HR and legal advisory for Iraqi companies, run through a three stage management clinic.",
      },
    ],
  }),
  component: Consulting,
});

function Consulting() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHead
          eyebrow="Business consulting"
          title="Seven practices, one diagnosis."
          intro="A consulting engagement starts in the management clinic. We look at the numbers, the people and the market, write down what we find, and then bring in the practice that fits."
        >
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-orange px-6 py-3 text-[var(--c-on-orange)]"
            >
              <span className="micro">Book a consultation</span>
              <span className="text-sm transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
            <a
              href="#clinic"
              className="inline-flex items-center gap-3 rounded-full border border-white/25 px-6 py-3 text-white transition-colors hover:bg-surface hover:text-ink"
            >
              <span className="micro">How the clinic runs</span>
            </a>
          </div>
        </PageHead>

        {/* Clinic */}
        <section id="clinic" className="scroll-mt-24 bg-surface py-24 md:py-32">
          <div className="shell">
            <div className="grid gap-10 md:grid-cols-[1fr_1.15fr] md:gap-20">
              <div>
                <p className="micro text-muted">The management clinic</p>
                <h2 className="h2 mt-5 max-w-[15ch] text-ink">Three stages, in this order.</h2>
              </div>
              <p className="body max-w-[52ch] text-muted md:pt-12">
                The clinic is the front door to every consulting engagement. Nothing is implemented until the diagnosis
                is agreed in writing, and nothing is called finished until the measurement says it moved.
              </p>
            </div>

            <div className="relative mt-16">
              <div className="absolute left-[13px] top-2 bottom-2 w-px bg-navy/12 md:left-[19px]" aria-hidden />
              <div className="space-y-12">
                {clinic.map((stage, i) => (
                  <div key={stage.n} className="relative grid gap-4 pl-12 md:grid-cols-[1fr_1.2fr] md:gap-12 md:pl-20">
                    <span
                      className="absolute left-0 top-0 grid h-7 w-7 place-items-center rounded-full bg-navy text-[0.62rem] font-semibold text-white md:h-10 md:w-10 md:text-[0.7rem]"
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
                        {stage.points.map((p) => (
                          <li key={p} className="text-[0.8rem] text-faint">
                            {p}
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

        {/* Practices */}
        <section className="bg-paper py-24 md:py-32">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="h2 max-w-[16ch] text-ink">What each practice covers</h2>
              <p className="micro max-w-[32ch] text-muted">
                Scoped after diagnosis. Engagements run from six weeks to twelve months.
              </p>
            </div>

            <div className="mt-14 border-t border-line">
              {practices.map((p) => (
                <div
                  key={p.n}
                  className="group grid gap-3 border-b border-line py-7 transition-colors duration-300 hover:bg-surface md:grid-cols-[auto_0.9fr_1.1fr] md:gap-10 md:py-8"
                >
                  <span className="tabular micro w-7 text-faint md:pt-2">{p.n}</span>
                  <h3 className="text-[clamp(1.25rem,1.9vw,1.6rem)] font-semibold leading-tight tracking-[-0.02em] text-ink">
                    {p.name}
                  </h3>
                  <div>
                    <p className="body text-muted">{p.detail}</p>
                    <p className="mt-2 text-[0.78rem] text-faint">{p.line}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Close eyebrow="Start with the diagnosis" />
      </main>
      <SiteFooter />
    </>
  );
}
