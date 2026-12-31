import { useCallback, useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

import {
  consoleCaptcha,
  consoleInbox,
  consoleLogin,
  consoleLogout,
  consoleSaveSettings,
  consoleSession,
} from "../lib/api/console.functions";
import type { SiteSettings, StoredEnquiry } from "../lib/store-types";

export const Route = createFileRoute("/console")({
  head: () => ({
    meta: [
      { title: "Console | Iraq Talent" },
      { name: "robots", content: "noindex, nofollow" },
      { name: "description", content: "Private console." },
    ],
  }),
  component: Console,
});

const input =
  "mt-2 w-full rounded-[12px] border border-line bg-surface px-4 py-3 text-[0.95rem] text-ink outline-none transition-colors placeholder:text-faint focus:border-orange";

function Console() {
  const [checked, setChecked] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [user, setUser] = useState("");

  const [loginUser, setLoginUser] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginCaptcha, setLoginCaptcha] = useState<{ a: number; b: number; token: string } | null>(null);
  const [loginAnswer, setLoginAnswer] = useState("");
  const [busy, setBusy] = useState(false);

  const [items, setItems] = useState<StoredEnquiry[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [addressAr, setAddressAr] = useState("");
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [loading, setLoading] = useState(false);

  const refreshLoginCaptcha = useCallback(async () => {
    try {
      setLoginCaptcha(await consoleCaptcha());
    } catch {
      setLoginCaptcha(null);
    }
    setLoginAnswer("");
  }, []);

  useEffect(() => {
    if (!authed) void refreshLoginCaptcha();
  }, [authed, refreshLoginCaptcha]);

  const loadInbox = useCallback(async () => {
    setLoading(true);
    try {
      const result = await consoleInbox();
      if (result.ok) {
        setItems(result.items);
        setSettings(result.settings);
        setPhone(result.settings.phone);
        setEmail(result.settings.email);
        setAddress(result.settings.address);
        setAddressAr(result.settings.addressAr);
      } else {
        setAuthed(false);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void (async () => {
      const session = await consoleSession();
      setAuthed(session.authed);
      if (session.authed) setUser(session.user);
      setChecked(true);
      if (session.authed) await loadInbox();
    })();
  }, [loadInbox]);

  async function onLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setLoginError("");
    try {
      const result = await consoleLogin({
        data: { user: loginUser, password, answer: loginAnswer, token: loginCaptcha?.token ?? "" },
      });
      if (result.ok) {
        setAuthed(true);
        setUser(loginUser.trim());
        setPassword("");
        await loadInbox();
      } else {
        setLoginError(
          result.code === "rate"
            ? "Too many attempts. Wait 15 minutes."
            : result.code === "captcha"
              ? "The security answer did not match. Try the new question."
              : "Wrong username or password.",
        );
        void refreshLoginCaptcha();
      }
    } catch {
      setLoginError("Login failed. Try again.");
    } finally {
      setBusy(false);
    }
  }

  async function onSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaveState("saving");
    try {
      const result = await consoleSaveSettings({ data: { phone, email, address, addressAr } });
      if (result.ok) {
        setSettings(result.settings);
        setSaveState("saved");
        setTimeout(() => setSaveState("idle"), 2500);
      } else {
        setSaveState("error");
      }
    } catch {
      setSaveState("error");
    }
  }

  async function onLogout() {
    await consoleLogout();
    setAuthed(false);
    setItems([]);
    setSettings(null);
  }

  if (!checked) {
    return (
      <main className="grid min-h-dvh place-items-center bg-paper">
        <p className="micro text-muted">Loading</p>
      </main>
    );
  }

  if (!authed) {
    return (
      <main className="grid min-h-dvh place-items-center bg-paper px-5">
        <form onSubmit={onLogin} className="w-full max-w-[26rem] rounded-[24px] border border-line bg-surface p-7 md:p-9">
          <img src="/assets/logo.svg" alt="Iraq Talent" className="h-6 w-auto" />
          <h1 className="h3 mt-6 text-ink">Console</h1>
          <p className="mt-2 text-[0.85rem] text-muted">Private. Sign in to read enquiries and edit contact details.</p>

          <label className="mt-6 block">
            <span className="micro text-muted">Username</span>
            <input
              value={loginUser}
              onChange={(e) => setLoginUser(e.target.value)}
              className={input}
              autoComplete="username"
              required
            />
          </label>

          <label className="mt-4 block">
            <span className="micro text-muted">Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={input}
              autoComplete="current-password"
              required
            />
          </label>

          <div className="mt-4">
            <span className="micro text-muted">Security check</span>
            <div className="mt-2 flex items-center gap-3">
              <span
                dir="ltr"
                className="tabular select-none rounded-[12px] border border-line bg-surface-2 px-4 py-2.5 text-[0.9rem] font-semibold text-ink"
              >
                {loginCaptcha ? `${loginCaptcha.a} + ${loginCaptcha.b} =` : "0 + 0 ="}
              </span>
              <input
                value={loginAnswer}
                onChange={(e) => setLoginAnswer(e.target.value)}
                inputMode="numeric"
                autoComplete="off"
                required
                aria-label="Security check answer"
                className="w-20 rounded-[12px] border border-line bg-surface px-3 py-2.5 text-center text-[0.9rem] text-ink outline-none focus:border-orange"
              />
              <button
                type="button"
                onClick={() => void refreshLoginCaptcha()}
                className="rounded-full border border-line-strong px-3 py-2.5 text-ink"
              >
                <span className="micro">New</span>
              </button>
            </div>
          </div>

          {loginError ? (
            <p role="alert" className="mt-4 rounded-[10px] bg-[#fdecec] px-3 py-2 text-[0.82rem] text-[#8a1c1c]">
              {loginError}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={busy}
            className="mt-6 w-full rounded-full bg-navy px-6 py-3.5 text-white transition-colors hover:bg-deep disabled:opacity-60"
          >
            <span className="micro">{busy ? "Checking" : "Sign in"}</span>
          </button>

          <Link to="/" className="mt-5 block text-center text-[0.8rem] text-muted hover:text-ink">
            Back to the site
          </Link>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-dvh bg-paper pb-20">
      <div className="border-b border-line bg-surface">
        <div className="shell flex flex-wrap items-center justify-between gap-4 py-4">
          <div className="flex items-center gap-4">
            <img src="/assets/logo.svg" alt="Iraq Talent" className="h-5 w-auto" />
            <span className="micro text-muted">Console</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[0.78rem] text-muted">{user}</span>
            <Link to="/" className="text-[0.8rem] text-muted hover:text-ink">
              View site
            </Link>
            <button type="button" onClick={onLogout} className="rounded-full border border-line-strong px-4 py-2">
              <span className="micro">Sign out</span>
            </button>
          </div>
        </div>
      </div>

      <div className="shell grid gap-6 pt-8 lg:grid-cols-[0.9fr_1.1fr]">
        {/* contact details */}
        <section className="rounded-[24px] border border-line bg-surface p-6 md:p-7">
          <h2 className="h3 text-ink">Contact details</h2>
          <p className="mt-2 text-[0.82rem] text-muted">
            Shown in the header menu, the footer, the contact page and on the about page.
          </p>

          <form onSubmit={onSave} className="mt-6">
            <label className="block">
              <span className="micro text-muted">Phone</span>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} className={input} dir="ltr" required />
            </label>

            <label className="mt-4 block">
              <span className="micro text-muted">Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={input}
                dir="ltr"
                required
              />
            </label>

            <label className="mt-4 block">
              <span className="micro text-muted">Address (English)</span>
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className={input}
                dir="ltr"
                required
              />
            </label>

            <label className="mt-4 block">
              <span className="micro text-muted">Address (Arabic)</span>
              <input
                value={addressAr}
                onChange={(e) => setAddressAr(e.target.value)}
                className={input}
                dir="rtl"
                required
              />
            </label>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={saveState === "saving"}
                className="rounded-full bg-navy px-6 py-3 text-white transition-colors hover:bg-deep disabled:opacity-60"
              >
                <span className="micro">{saveState === "saving" ? "Saving" : "Save"}</span>
              </button>
              {saveState === "saved" ? <span className="text-[0.8rem] text-[#1f6b3a]">Saved</span> : null}
              {saveState === "error" ? <span className="text-[0.8rem] text-[#8a1c1c]">Not saved. Try again.</span> : null}
            </div>

            {settings?.updatedAt ? (
              <p className="mt-4 text-[0.72rem] text-faint">
                Last changed {new Date(settings.updatedAt).toLocaleString()}
              </p>
            ) : null}
          </form>
        </section>

        {/* inbox */}
        <section className="rounded-[24px] border border-line bg-surface p-6 md:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="h3 text-ink">Enquiries</h2>
              <p className="mt-1 text-[0.8rem] text-muted">
                {items.length === 0 ? "Nothing yet." : `${items.length} message${items.length === 1 ? "" : "s"}`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void loadInbox()}
              className="rounded-full border border-line-strong px-4 py-2"
            >
              <span className="micro">{loading ? "Loading" : "Refresh"}</span>
            </button>
          </div>

          <div className="mt-5 space-y-3">
            {items.length === 0 ? (
              <p className="rounded-[14px] border border-dashed border-line px-4 py-8 text-center text-[0.85rem] text-muted">
                Contact form submissions will appear here.
              </p>
            ) : (
              items.map((item) => (
                <article key={item.id} className="rounded-[16px] border border-line p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-[0.92rem] font-semibold text-ink">{item.name}</p>
                    <time className="text-[0.72rem] text-faint" dir="ltr">
                      {new Date(item.createdAt).toLocaleString()}
                    </time>
                  </div>
                  <p className="mt-1 text-[0.78rem] text-muted">
                    <span dir="ltr">{item.email}</span>
                    {item.company ? ` · ${item.company}` : ""}
                  </p>
                  <p className="mt-1 text-[0.72rem] text-orange">{item.interest}</p>
                  <p className="mt-3 whitespace-pre-line text-[0.85rem] leading-relaxed text-ink/80">{item.message}</p>
                </article>
              ))
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
