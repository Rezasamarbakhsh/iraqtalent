import { useCallback, useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

const KEY = "iraq-talent-theme";
const SWITCH_CLASS = "theme-switching";

// One shared store, so the toggle, the header logo and anything else that cares
// always read the same value. Two independent useState copies was how the white
// mark ended up on a white bar.
let current: Theme = "light";
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): Theme {
  return current;
}

function getServerSnapshot(): Theme {
  return "light";
}

// Mirrors the attribute the head script set before paint. Guarded so the module
// stays safe to import during SSR.
if (typeof document !== "undefined") {
  current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

export function setTheme(next: Theme, animate = true) {
  if (next === current) return;
  current = next;

  const root = document.documentElement;
  root.setAttribute("data-theme", next);

  if (animate) {
    root.classList.add(SWITCH_CLASS);
    window.setTimeout(() => root.classList.remove(SWITCH_CLASS), 340);
  }

  try {
    window.localStorage.setItem(KEY, next);
  } catch {
    // storage can be blocked; the attribute alone still switches the theme
  }

  emit();
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const toggle = useCallback(() => {
    setTheme(current === "dark" ? "light" : "dark");
  }, []);
  return { theme, toggle };
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={dark}
      className={`group relative grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-ink transition-colors duration-300 hover:border-orange ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        width="17"
        height="17"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        className={`absolute transition-all duration-300 ${dark ? "scale-50 opacity-0" : "scale-100 opacity-100"}`}
        aria-hidden
      >
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        width="17"
        height="17"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        className={`absolute transition-all duration-300 ${dark ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
        aria-hidden
      >
        <path d="M20 14.4A8.4 8.4 0 0 1 9.6 4a8.4 8.4 0 1 0 10.4 10.4Z" />
      </svg>
    </button>
  );
}
