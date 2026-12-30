import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "../components/site/pages";
import { copy } from "../content/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Iraq Talent" },
      { name: "description", content: "A business consulting and talent development practice based in Baghdad, working with companies and individuals across Iraq." },
      { property: "og:title", content: "About | Iraq Talent" },
      { property: "og:description", content: "A business consulting and talent development practice based in Baghdad, working with companies and individuals across Iraq." },
      { property: "og:locale", content: "en_GB" },
    ],
    links: [
      { rel: "alternate", hrefLang: "en", href: "/about" },
      { rel: "alternate", hrefLang: "ar", href: "/ar/about" },
      { rel: "alternate", hrefLang: "x-default", href: "/about" },
    ],
  }),
  component: () => <AboutPage copy={copy.en} lang="en" />,
});
