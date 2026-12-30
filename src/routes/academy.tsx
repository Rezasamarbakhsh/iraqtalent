import { createFileRoute } from "@tanstack/react-router";

import { AcademyPage } from "../components/site/pages";
import { copy } from "../content/site";
import { storiesCopy } from "../content/stories";

export const Route = createFileRoute("/academy")({
  head: () => ({
    meta: [
      { title: "Talent development | Iraq Talent" },
      { name: "description", content: "Three levels of business education in Baghdad: a free foundation level, a paid specialization by assessment, and management and leadership." },
      { property: "og:title", content: "Talent development | Iraq Talent" },
      { property: "og:description", content: "Three levels of business education in Baghdad: a free foundation level, a paid specialization by assessment, and management and leadership." },
      { property: "og:locale", content: "en_GB" },
    ],
    links: [
      { rel: "alternate", hrefLang: "en", href: "/academy" },
      { rel: "alternate", hrefLang: "ar", href: "/ar/academy" },
      { rel: "alternate", hrefLang: "x-default", href: "/academy" },
    ],
  }),
  component: () => <AcademyPage copy={copy.en} stories={storiesCopy.en} lang="en" />,
});
