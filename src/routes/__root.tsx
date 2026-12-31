import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouterState, useRouter, HeadContent, Scripts } from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "../styles.css?url";
import appMetaJson from "../app-meta.json";
import { isArabicPath } from "../content/site";
import { getPublicContact } from "../lib/api/console.functions";
import { ContactProvider } from "../components/site/contact-context";

const DEFAULT_TITLE = "Iraq Talent";
const DEFAULT_DESCRIPTION = "Business consulting and talent development, Baghdad, Iraq.";

type AppMeta = {
  og_title?: string | null;
  og_description?: string | null;
  og_image_url?: string | null;
  favicon_url?: string | null;
  og_video_url?: string | null;
};

const appMeta = appMetaJson as AppMeta;

function buildHead(meta: AppMeta) {
  const title = meta.og_title ?? DEFAULT_TITLE;
  const description = meta.og_description ?? DEFAULT_DESCRIPTION;
  const ogImage = meta.og_image_url ?? null;
  const favicon = meta.favicon_url ?? "/assets/favicon.svg";

  return {
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title },
      { name: "description", content: description },
      { name: "theme-color", content: "#1e3057" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: ogImage ? "summary_large_image" : "summary" },
      ...(ogImage
        ? [
            { property: "og:image", content: ogImage },
            { name: "twitter:image", content: ogImage },
          ]
        : []),
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: favicon, type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/assets/icon-180.png" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700&family=Outfit:wght@300;400;500;600;700&display=swap",
      },
    ],
  };
}

function NotFoundComponent() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-paper px-6 text-center">
      <img src="/assets/logo.svg" alt="Iraq Talent" className="h-7 w-auto" />
      <p className="micro text-muted">404</p>
      <h1 className="h2 max-w-[18ch] text-ink">That page is not here.</h1>
      <Link
        to="/"
        className="inline-flex items-center gap-3 rounded-full bg-navy px-6 py-3 text-white transition-colors hover:bg-deep"
      >
        <span className="micro">Back to home</span>
        <span aria-hidden>→</span>
      </Link>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  console.error(error);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-5 bg-paper px-6 text-center">
      <img src="/assets/logo.svg" alt="Iraq Talent" className="h-7 w-auto" />
      <h1 className="h2 max-w-[18ch] text-ink">This page did not load.</h1>
      <p className="body max-w-[40ch] text-muted">Something went wrong on our side. Refresh, or head back home.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="rounded-full bg-navy px-6 py-3 text-white"
        >
          <span className="micro">Try again</span>
        </button>
        <a href="/" className="rounded-full border border-line-strong px-6 py-3 text-ink">
          <span className="micro">Home</span>
        </a>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => buildHead(appMeta),
  // Contact details are editable in /console, so they are read per request.
  loader: async () => ({ contact: await getPublicContact() }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

const THEME_BOOT = `(function(){try{var k="iraq-talent-theme";var s=localStorage.getItem(k);var d=window.matchMedia("(prefers-color-scheme: dark)").matches;var t=(s==="light"||s==="dark")?s:(d?"dark":"light");document.documentElement.setAttribute("data-theme",t);}catch(e){document.documentElement.setAttribute("data-theme","light");}})();`;

function RootShell({ children }: { children: ReactNode }) {
  // The document language and direction follow the route, so Arabic pages are
  // served as dir="rtl" from the first byte and there is no flip on hydration.
  const pathname = useRouterState({ select: (state) => state.location.pathname ?? "/" });
  const arabic = isArabicPath(pathname);

  return (
    <html lang={arabic ? "ar" : "en"} dir={arabic ? "rtl" : "ltr"} data-theme="light" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
      </head>
      <body className="bg-paper text-ink antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const { contact } = Route.useLoaderData();

  return (
    <QueryClientProvider client={queryClient}>
      <ContactProvider value={contact}>
        <Outlet />
      </ContactProvider>
    </QueryClientProvider>
  );
}
