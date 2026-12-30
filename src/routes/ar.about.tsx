import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "../components/site/pages";
import { copy } from "../content/site";

export const Route = createFileRoute("/ar/about")({
  head: () => ({
    meta: [
      { title: "من نحن | Iraq Talent" },
      { name: "description", content: "ممارسة استشارات إدارية وتطوير كفاءات من بغداد، تعمل مع الشركات والأفراد في عموم العراق." },
      { property: "og:title", content: "من نحن | Iraq Talent" },
      { property: "og:description", content: "ممارسة استشارات إدارية وتطوير كفاءات من بغداد، تعمل مع الشركات والأفراد في عموم العراق." },
      { property: "og:locale", content: "ar_IQ" },
    ],
    links: [
      { rel: "alternate", hrefLang: "en", href: "/about" },
      { rel: "alternate", hrefLang: "ar", href: "/ar/about" },
      { rel: "alternate", hrefLang: "x-default", href: "/about" },
    ],
  }),
  component: () => <AboutPage copy={copy.ar} lang="ar" />,
});
