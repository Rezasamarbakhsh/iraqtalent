import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "../components/site/pages";
import { copy } from "../content/site";
import { storiesCopy } from "../content/stories";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Iraq Talent | Building better businesses, developing better leaders" },
      { name: "description", content: "Business consulting and talent development for companies and people across Iraq. Baghdad based, working nationwide." },
      { property: "og:title", content: "Iraq Talent | Building better businesses, developing better leaders" },
      { property: "og:description", content: "Business consulting and talent development for companies and people across Iraq. Baghdad based, working nationwide." },
      { property: "og:locale", content: "en_GB" },
    ],
    links: [
      { rel: "alternate", hrefLang: "en", href: "/" },
      { rel: "alternate", hrefLang: "ar", href: "/ar" },
      { rel: "alternate", hrefLang: "x-default", href: "/" },
    ],
  }),
  component: () => <HomePage copy={copy.en} stories={storiesCopy.en} lang="en" />,
});
