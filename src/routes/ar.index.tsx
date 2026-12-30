import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "../components/site/pages";
import { copy } from "../content/site";
import { storiesCopy } from "../content/stories";

export const Route = createFileRoute("/ar/")({
  head: () => ({
    meta: [
      { title: "Iraq Talent | نبني شركات أفضل ونصنع قادة أفضل" },
      { name: "description", content: "استشارات إدارية وتطوير كفاءات للشركات والأفراد في عموم العراق. مقرّنا بغداد ونعمل في كل المحافظات." },
      { property: "og:title", content: "Iraq Talent | نبني شركات أفضل ونصنع قادة أفضل" },
      { property: "og:description", content: "استشارات إدارية وتطوير كفاءات للشركات والأفراد في عموم العراق. مقرّنا بغداد ونعمل في كل المحافظات." },
      { property: "og:locale", content: "ar_IQ" },
    ],
    links: [
      { rel: "alternate", hrefLang: "en", href: "/" },
      { rel: "alternate", hrefLang: "ar", href: "/ar" },
      { rel: "alternate", hrefLang: "x-default", href: "/" },
    ],
  }),
  component: () => <HomePage copy={copy.ar} stories={storiesCopy.ar} lang="ar" />,
});
