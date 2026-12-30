import { createFileRoute } from "@tanstack/react-router";

import { SERVICE_SLUGS } from "../content/stories";

const BASE_PAGES: Array<[string, string]> = [
  ["/", "/ar"],
  ["/consulting", "/ar/consulting"],
  ["/academy", "/ar/academy"],
  ["/about", "/ar/about"],
  ["/contact", "/ar/contact"],
];

const SERVICE_PAGES: Array<[string, string]> = SERVICE_SLUGS.map((slug) => [
  `/consulting/${slug}`,
  `/ar/consulting/${slug}`,
]);

const PAGES = [...BASE_PAGES, ...SERVICE_PAGES];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;
        const today = new Date().toISOString().split("T")[0];

        const entry = (en: string, ar: string, path: string) =>
          [
            "  <url>",
            `    <loc>${origin}${path}</loc>`,
            `    <lastmod>${today}</lastmod>`,
            "    <changefreq>monthly</changefreq>",
            `    <priority>${path === "/" || path === "/ar" ? "1.0" : "0.8"}</priority>`,
            `    <xhtml:link rel="alternate" hreflang="en" href="${origin}${en}" />`,
            `    <xhtml:link rel="alternate" hreflang="ar" href="${origin}${ar}" />`,
            `    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${en}" />`,
            "  </url>",
          ].join("\n");

        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
          ...PAGES.flatMap(([en, ar]) => [entry(en, ar, en), entry(en, ar, ar)]),
          "</urlset>",
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
