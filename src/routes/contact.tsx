import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "../components/site/pages";
import { copy } from "../content/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Iraq Talent" },
      { name: "description", content: "Book a consultation or apply to a level. Iraq Talent, Baghdad. Reply within one working day." },
      { property: "og:title", content: "Contact | Iraq Talent" },
      { property: "og:description", content: "Book a consultation or apply to a level. Iraq Talent, Baghdad. Reply within one working day." },
      { property: "og:locale", content: "en_GB" },
    ],
    links: [
      { rel: "alternate", hrefLang: "en", href: "/contact" },
      { rel: "alternate", hrefLang: "ar", href: "/ar/contact" },
      { rel: "alternate", hrefLang: "x-default", href: "/contact" },
    ],
  }),
  component: () => <ContactPage copy={copy.en} lang="en" />,
});
