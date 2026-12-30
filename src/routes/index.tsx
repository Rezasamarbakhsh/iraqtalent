import { createFileRoute } from "@tanstack/react-router";

import { SiteFooter, SiteHeader } from "../components/site/chrome";
import { Clinic, Close, Evidence, Founder, Hero, Levels, Paths, Reach, Services } from "../components/site/home-sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Iraq Talent | Building better businesses, developing better leaders" },
      {
        name: "description",
        content:
          "Iraq Talent helps companies diagnose what holds them back and develops the people who carry the business forward. Business consulting and talent development, Baghdad, Iraq.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Paths />
        <Services />
        <Clinic />
        <Levels />
        <Reach />
        <Founder />
        <Evidence />
        <Close />
      </main>
      <SiteFooter />
    </>
  );
}
