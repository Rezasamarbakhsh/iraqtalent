import { createFileRoute, Link } from "@tanstack/react-router";

import { SiteFooter, SiteHeader } from "../components/site/chrome";
import { Close, PageHead } from "../components/site/home-sections";
import { levels } from "../content/site";

export const Route = createFileRoute("/academy")({
  head: () => ({
    meta: [
      { title: "Talent development | Iraq Talent" },
      {
        name: "description",
        content:
          "Three levels of business education in Baghdad: a free foundation level, a paid specialization level by assessment, and management and leadership for experienced specialists.",
      },
    ],
  }),
  component: Academy,
});

const support = [
  {
    title: "Professional certification",
    line: "A certificate that names the level completed and the competences assessed.",
  },
  {
    title: "Employment introductions",
    line: "Introductions to employers in our consulting network, matched to the specialisation.",
  },
  {
    title: "Workplace support",
    line: "Follow up in the first months of a new role, because the first job is where the learning gets tested.",
  },
];

function Academy() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHead
          eyebrow="Talent development"
          title="Three levels between a first job and a first team."
          intro="Some people need a way into business. Some need a specialism. Some need to learn how to run other people. The academy is built as three levels so nobody has to start at the wrong end."
        >
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-orange px-6 py-3 text-[var(--c-on-orange)]"
            >
              <span className="micro">Apply to a level</span>
              <span className="text-sm transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </PageHead>

        <section className="bg-surface py-24 md:py-32">
          <div className="shell">
            <div className="space-y-5">
              {levels.map((l, i) => (
                <article
                  key={l.n}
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
                    <span
                      className="tabular text-[2.6rem] font-semibold leading-none opacity-25 md:text-[3.4rem]"
                      style={{ opacity: 0.28 }}
                    >
                      {l.n}
                    </span>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight tracking-[-0.02em]">
                        {l.name}
                      </h2>
                      <span
                        className="micro rounded-full px-3 py-1"
                        style={
                          l.status === "Free"
                            ? { background: "var(--c-orange)", color: "var(--c-on-orange)" }
                            : { border: "1px solid currentColor", opacity: 0.75 }
                        }
                      >
                        {l.status}
                      </span>
                    </div>
                    <p className="body mt-4 max-w-[40ch] opacity-80">{l.line}</p>
                  </div>

                  <div className="flex flex-col justify-between gap-6">
                    <ul className="space-y-2">
                      {l.points.map((p) => (
                        <li key={p} className="flex gap-3 text-[0.88rem] leading-relaxed opacity-80">
                          <span aria-hidden className="mt-[0.5rem] h-1 w-1 shrink-0 rounded-full bg-current" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/contact"
                      className="inline-flex w-fit items-center gap-2 rounded-full border px-5 py-2.5 transition-colors duration-200"
                      style={{ borderColor: "currentColor" }}
                    >
                      <span className="micro">Apply to level {l.n}</span>
                      <span>↗</span>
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
              <p className="micro text-muted">After certification</p>
              <h2 className="h2 mt-5 max-w-[14ch] text-ink">The level ends. The support does not.</h2>
            </div>
            <div className="divide-y divide-line border-t border-line">
              {support.map((s) => (
                <div key={s.title} className="py-6">
                  <h3 className="h3 text-ink">{s.title}</h3>
                  <p className="body mt-2 max-w-[48ch] text-muted">{s.line}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Close eyebrow="Level 01 is free" />
      </main>
      <SiteFooter />
    </>
  );
}
