import { createFileRoute } from "@tanstack/react-router";

import { ServicePage } from "../components/site/pages";
import { copy } from "../content/site";
import { storiesCopy } from "../content/stories";

export const Route = createFileRoute("/ar/consulting/$service")({
  head: () => ({
    meta: [{ title: "خدمة | Iraq Talent" }, { name: "description", content: "ممارسة استشارية واحدة من Iraq Talent، موضّحة." }],
  }),
  component: ServiceRoute,
});

function ServiceRoute() {
  const { service } = Route.useParams();
  return <ServicePage copy={copy.ar} stories={storiesCopy.ar} lang="ar" slug={service} />;
}
