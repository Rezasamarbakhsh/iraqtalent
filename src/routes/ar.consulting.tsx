import { createFileRoute } from "@tanstack/react-router";

import { ConsultingPage } from "../components/site/pages";
import { copy } from "../content/site";
import { storiesCopy } from "../content/stories";

export const Route = createFileRoute("/ar/consulting")({
  head: () => ({
    meta: [
      { title: "الاستشارات الإدارية | Iraq Talent" },
      { name: "description", content: "استشارات إدارية ومالية واستثمارية وتسويقية وتطوير مبيعات وموارد بشرية وقانونية وعمليات، عبر عيادة إدارية من ثلاث مراحل." },
      { property: "og:title", content: "الاستشارات الإدارية | Iraq Talent" },
      { property: "og:description", content: "استشارات إدارية ومالية واستثمارية وتسويقية وتطوير مبيعات وموارد بشرية وقانونية وعمليات، عبر عيادة إدارية من ثلاث مراحل." },
      { property: "og:locale", content: "ar_IQ" },
    ],
    links: [
      { rel: "alternate", hrefLang: "en", href: "/consulting" },
      { rel: "alternate", hrefLang: "ar", href: "/ar/consulting" },
      { rel: "alternate", hrefLang: "x-default", href: "/consulting" },
    ],
  }),
  component: () => <ConsultingPage copy={copy.ar} stories={storiesCopy.ar} lang="ar" />,
});
