import { createFileRoute, Link } from "@tanstack/react-router";

import { SiteFooter, SiteHeader } from "../components/site/chrome";
import { Close, Founder, PageHead, Reach } from "../components/site/home-sections";
import { brand, values } from "../content/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Iraq Talent" },
      {
        name: "description",
        content:
          "Iraq Talent is a business consulting and talent development practice based in Baghdad, working with companies and individuals across Iraq.",
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHead
          eyebrow="About Iraq Talent"
          title="Two divisions, one idea of good work."
          intro="Companies do not fail because they lack ambition. They fail because nobody has written down what is actually happening, and because the people who could fix it have never been trained to. We work on both halves."
        />

        <section className="bg-surface py-24 md:py-32">
          <div className="shell grid gap-14 md:grid-cols-2 md:gap-20">
            <div>
              <p className="micro text-muted">Division one</p>
              <h2 className="h2 mt-5 max-w-[15ch] text-ink">Business consulting</h2>
              <p className="body mt-6 max-w-[46ch] text-muted">
                Management, financial, investment, marketing, sales, human resources and legal advisory, delivered
                through the management clinic. The clinic is the primary business: diagnosis, implementation, then
                optimisation.
              </p>
              <Link
                to="/consulting"
                className="group mt-8 inline-flex items-center gap-2 text-[0.95rem] font-medium text-ink"
              >
                <span className="border-b border-line-strong pb-0.5 transition-colors group-hover:border-orange">
                  See the seven practices
                </span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </div>

            <div>
              <p className="micro text-muted">Division two</p>
              <h2 className="h2 mt-5 max-w-[15ch] text-ink">Talent development</h2>
              <p className="body mt-6 max-w-[46ch] text-muted">
                Three levels of education: a free foundation year for anyone curious about business, a paid
                specialization for people selected on ability, and a leadership level for specialists about to run
                teams. Certification, introductions and workplace support come with levels 02 and 03.
              </p>
              <Link
                to="/academy"
                className="group mt-8 inline-flex items-center gap-2 text-[0.95rem] font-medium text-ink"
              >
                <span className="border-b border-line-strong pb-0.5 transition-colors group-hover:border-orange">
                  See the three levels
                </span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-paper py-24 md:py-28">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="h2 max-w-[14ch] text-ink">How we work</h2>
              <p className="micro max-w-[30ch] text-muted">Four rules the practice runs on</p>
            </div>
            <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2">
              {values.map((v) => (
                <div key={v.n} className="border-t border-line pt-6">
                  <div className="flex items-baseline gap-4">
                    <span className="tabular micro text-faint">{v.n}</span>
                    <h3 className="h3 text-ink">{v.name}</h3>
                  </div>
                  <p className="body mt-3 max-w-[44ch] pl-10 text-muted">{v.line}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Founder />
        <Reach />

        <section className="bg-surface py-20">
          <div className="shell flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="micro text-muted">Direct</p>
              <a
                href={`mailto:${brand.email}`}
                className="mt-3 block text-[clamp(1.4rem,2.4vw,2rem)] font-semibold tracking-[-0.02em] text-ink hover:text-orange"
              >
                {brand.email}
              </a>
            </div>
            <p className="body text-muted">
              {brand.city}
              <br />
              {brand.hours}
            </p>
          </div>
        </section>

        <Close eyebrow="Work with us" />
      </main>
      <SiteFooter />
    </>
  );
}
