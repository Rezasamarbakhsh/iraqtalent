import { createFileRoute } from "@tanstack/react-router";

import { ServicePage } from "../components/site/pages";
import { copy } from "../content/site";
import { storiesCopy } from "../content/stories";

export const Route = createFileRoute("/consulting/$service")({
  head: () => ({
    meta: [{ title: "Service | Iraq Talent" }, { name: "description", content: "A single Iraq Talent advisory practice, explained." }],
  }),
  component: ServiceRoute,
});

function ServiceRoute() {
  const { service } = Route.useParams();
  return <ServicePage copy={copy.en} stories={storiesCopy.en} lang="en" slug={service} />;
}
