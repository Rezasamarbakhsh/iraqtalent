import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "../components/site/pages";
import { copy } from "../content/site";

export const Route = createFileRoute("/ar/contact")({
  head: () => ({
    meta: [
      { title: "تواصل معنا | Iraq Talent" },
      { name: "description", content: "احجز استشارة أو تقدّم إلى مستوى. Iraq Talent، بغداد. نجيب خلال يوم عمل." },
      { property: "og:title", content: "تواصل معنا | Iraq Talent" },
      { property: "og:description", content: "احجز استشارة أو تقدّم إلى مستوى. Iraq Talent، بغداد. نجيب خلال يوم عمل." },
      { property: "og:locale", content: "ar_IQ" },
    ],
    links: [
      { rel: "alternate", hrefLang: "en", href: "/contact" },
      { rel: "alternate", hrefLang: "ar", href: "/ar/contact" },
      { rel: "alternate", hrefLang: "x-default", href: "/contact" },
    ],
  }),
  component: () => <ContactPage copy={copy.ar} lang="ar" />,
});
