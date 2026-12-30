import { createFileRoute } from "@tanstack/react-router";

import { ConsultingPage } from "../components/site/pages";
import { copy } from "../content/site";
import { storiesCopy } from "../content/stories";

export const Route = createFileRoute("/consulting")({
  head: () => ({
    meta: [
      { title: "Business consulting | Iraq Talent" },
      { name: "description", content: "Management, financial, investment, marketing, sales, HR, legal and operations advisory, run through a three stage management clinic." },
      { property: "og:title", content: "Business consulting | Iraq Talent" },
      { property: "og:description", content: "Management, financial, investment, marketing, sales, HR, legal and operations advisory, run through a three stage management clinic." },
      { property: "og:locale", content: "en_GB" },
    ],
    links: [
      { rel: "alternate", hrefLang: "en", href: "/consulting" },
      { rel: "alternate", hrefLang: "ar", href: "/ar/consulting" },
      { rel: "alternate", hrefLang: "x-default", href: "/consulting" },
    ],
  }),
  component: () => <ConsultingPage copy={copy.en} stories={storiesCopy.en} lang="en" />,
});
