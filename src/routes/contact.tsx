import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { SiteFooter, SiteHeader } from "../components/site/chrome";
import { PageHead } from "../components/site/home-sections";
import { sendEnquiry } from "../lib/api/enquiry.functions";
import { brand } from "../content/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Iraq Talent" },
      {
        name: "description",
        content:
          "Book a consultation or apply to a level. Iraq Talent, Baghdad. Reply within one working day.",
      },
    ],
  }),
  component: Contact,
});

const interests = [
  "Business consulting",
  "Management clinic",
  "Talent development, level 01",
  "Talent development, level 02",
  "Talent development, level 03",
  "Something else",
];

function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="micro text-faint">{label}</span>
      {children}
      {hint ? <span className="mt-2 block text-[0.72rem] text-muted">{hint}</span> : null}
    </label>
  );
}

const inputClass =
  "mt-2 w-full rounded-[14px] border border-line bg-surface px-4 py-3 text-[0.98rem] text-ink outline-none transition-colors placeholder:text-faint focus:border-orange";

function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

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
          interest: String(data.get("interest") ?? "Business consulting"),
          message: String(data.get("message") ?? ""),
        },
      });
      if (result.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
        setError(result.error);
      }
    } catch {
      setStatus("error");
      setError("That did not send. Email us directly and we will pick it up.");
    }
  }

  return (
    <>
      <SiteHeader />
      <main>
        <PageHead
          eyebrow="Contact"
          title="Tell us what is happening."
          intro="One form for both divisions. Say whether you are writing about a company problem or a course, and we will route it to the right person. Reply within one working day."
        />

        <section className="bg-paper py-20 md:py-28">
          <div className="shell grid gap-14 md:grid-cols-[1.15fr_0.85fr] md:gap-20">
            <div>
              {status === "sent" ? (
                <div className="rounded-[28px] border border-line bg-surface p-8 md:p-12">
                  <p className="micro text-orange">Received</p>
                  <h2 className="h2 mt-4 text-ink">Thank you. It is with us.</h2>
                  <p className="body mt-5 max-w-[44ch] text-muted">
                    We read every message and reply within one working day. If it is urgent, call {brand.phone}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-8 inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-ink transition-colors hover:bg-navy hover:text-white"
                  >
                    <span className="micro">Send another</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="rounded-[28px] border border-line bg-surface p-6 md:p-10">
                  <div className="grid gap-6 md:grid-cols-2">
                    <Field label="Your name">
                      <input name="name" required minLength={2} className={inputClass} placeholder="Full name" />
                    </Field>
                    <Field label="Company" hint="Leave empty if you are writing as an individual.">
                      <input name="company" className={inputClass} placeholder="Company name" />
                    </Field>
                    <Field label="Email">
                      <input
                        name="email"
                        type="email"
                        required
                        className={inputClass}
                        placeholder="name@company.com"
                      />
                    </Field>
                    <Field label="What is this about">
                      <select name="interest" className={inputClass} defaultValue={interests[0]}>
                        {interests.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <div className="mt-6">
                    <Field label="What is happening" hint="A paragraph is enough. Figures help.">
                      <textarea
                        name="message"
                        required
                        minLength={10}
                        rows={5}
                        className={`${inputClass} resize-y`}
                        placeholder="Describe the situation, the timeline and who is involved."
                      />
                    </Field>
                  </div>

                  {status === "error" ? (
                    <p role="alert" className="mt-4 rounded-[12px] bg-red-50 px-4 py-3 text-[0.85rem] text-red-700">
                      {error}
                    </p>
                  ) : null}

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="inline-flex items-center gap-3 rounded-full bg-navy px-7 py-4 text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-deep disabled:translate-y-0 disabled:opacity-60"
                    >
                      <span className="micro">{status === "sending" ? "Sending" : "Send enquiry"}</span>
                      <span aria-hidden>↗</span>
                    </button>
                    <p className="text-[0.78rem] text-muted">We do not share your details with anyone.</p>
                  </div>
                </form>
              )}
            </div>

            <aside className="md:pt-2">
              <p className="micro text-muted">Direct</p>
              <a
                href={`mailto:${brand.email}`}
                className="mt-3 block text-[1.35rem] font-semibold tracking-[-0.02em] text-ink hover:text-orange"
              >
                {brand.email}
              </a>
              <a
                href={`tel:${brand.phone.replace(/\s/g, "")}`}
                className="mt-2 block text-[1.35rem] font-semibold tracking-[-0.02em] text-ink hover:text-orange"
              >
                {brand.phone}
              </a>

              <div className="mt-10 hair" />
              <div className="mt-8">
                <p className="micro text-muted">Studio</p>
                <p className="body mt-3 text-ink">{brand.city}</p>
                <p className="body mt-1 text-muted">{brand.hours}</p>
              </div>

              <div className="mt-10 hair" />
              <div className="mt-8">
                <p className="micro text-muted">Visits</p>
                <p className="body mt-3 max-w-[32ch] text-muted">
                  The clinic and the academy both run from the Baghdad studio. Appointments are needed for both.
                </p>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
