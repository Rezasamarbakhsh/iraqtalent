import { createFileRoute } from "@tanstack/react-router";

import { AcademyPage } from "../components/site/pages";
import { copy } from "../content/site";
import { storiesCopy } from "../content/stories";

export const Route = createFileRoute("/ar/academy")({
  head: () => ({
    meta: [
      { title: "تطوير الكفاءات | Iraq Talent" },
      { name: "description", content: "ثلاثة مستويات تعليمية في بغداد: تأسيسي مجاني، وتخصص مدفوع بالتقييم، وإدارة وقيادة للمتخصصين ذوي الخبرة." },
      { property: "og:title", content: "تطوير الكفاءات | Iraq Talent" },
      { property: "og:description", content: "ثلاثة مستويات تعليمية في بغداد: تأسيسي مجاني، وتخصص مدفوع بالتقييم، وإدارة وقيادة للمتخصصين ذوي الخبرة." },
      { property: "og:locale", content: "ar_IQ" },
    ],
    links: [
      { rel: "alternate", hrefLang: "en", href: "/academy" },
      { rel: "alternate", hrefLang: "ar", href: "/ar/academy" },
      { rel: "alternate", hrefLang: "x-default", href: "/academy" },
    ],
  }),
  component: () => <AcademyPage copy={copy.ar} stories={storiesCopy.ar} lang="ar" />,
});
