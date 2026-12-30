# Iraq Talent, website

Bilingual site (English and Arabic) for a business consulting and talent
development practice. React 19 with TanStack Start (server rendered), Tailwind v4,
deployed as a plain Node application.

Ten pages: home, business consulting, talent development, about and contact, each
in English at `/` and in Arabic at `/ar`. Arabic pages are served as `dir="rtl"`
from the server, so there is no layout flip after hydration. The contact form
posts to a server function and stores every enquiry locally.

## Requirements

- Node.js 20 or newer (built and tested on 22)
- npm

## Local development

```bash
npm install
npm run dev          # http://localhost:5173
```

## Production build

```bash
npm install
npm run build        # writes dist/client (static) and dist/server/server.js
npm start            # serves the built site, default port 3000
```

`server.mjs` is a small `node:http` adapter: it serves `dist/client` directly and
passes every other request to the TanStack Start server bundle. There is no
platform runtime involved, so any Node host works.

Environment variables:

| Name | Default | Purpose |
| --- | --- | --- |
| `PORT` | `3000` | Port the server listens on (hosts usually set this) |
| `ENQUIRY_DIR` | `./data` | Where contact form submissions are appended |

## GoDaddy Node.js app

1. Connect the app to this GitHub repository.
2. Application root: the repository root.
3. Install command: `npm install`
4. Build command: `npm run build`
5. Start command: `npm start`
6. Set `NODE_ENV=production`. The host's `PORT` variable is picked up automatically.
7. Run the build once after the first deploy, and again after every pull, because
   `dist/` is intentionally not committed.

## Editing the site

- All copy for both languages lives in `src/content/site.ts`. English is the
  source of truth for the shape, and `ar` is typed as `typeof en`, so a missing
  or extra Arabic string is a build error, not a silent English fallback.
- Practises, levels, clinic stages, the two entry paths and contact details are
  plain arrays. Text changes never touch layout code.
- Section components are in `src/components/site/home-sections.tsx`; pages in
  `src/components/site/pages.tsx`; header, menu, footer and the language switch in
  `src/components/site/chrome.tsx`.
- Colours, radii and type scale are tokens at the top of `src/styles.css`. Light
  and dark values sit in `:root` and `[data-theme="dark"]`.
- Arabic typography is handled in the `arabic / rtl` block at the bottom of
  `src/styles.css`: tracking is removed (letter-spacing breaks Arabic joins),
  uppercase is dropped, line height opens up, and arrows mirror automatically in
  RTL. Arabic uses IBM Plex Sans Arabic; Latin keeps Outfit.
- The hero headline types itself character by character in English and word by
  word in Arabic, because splitting Arabic characters would break the joined
  script.
- Photography is in `public/assets`. Replace `hero-*.jpg`, `svc-*.jpg` and
  `lvl-*.jpg` with the same file names and nothing else changes. To use a real
  hero film instead of the photo reel, set `HERO_VIDEO` at the top of
  `home-sections.tsx` to the video path.

## Routes

| English | Arabic |
| --- | --- |
| `/` | `/ar` |
| `/consulting` | `/ar/consulting` |
| `/academy` | `/ar/academy` |
| `/about` | `/ar/about` |
| `/contact` | `/ar/contact` |

Every page carries `hreflang` alternates, and `/sitemap.xml` lists both languages
with the same annotations.

## Contact form submissions

Appended as one JSON object per line to `data/enquiries.jsonl`
(or `$ENQUIRY_DIR/enquiries.jsonl`). Make sure that directory is writable by the
app user, and include it in whatever backup the host provides. It is gitignored.

## Project layout

```
server.mjs              Node http server: static files + TanStack Start handler
src/server.ts           SSR entry, exports { fetch }
src/routes/             pages, file based. ar.* files are the Arabic routes
src/components/site/    header, footer, sections, pages, theme store
src/content/site.ts     all copy, English and Arabic
src/styles.css          design tokens, themes, Arabic and RTL rules, motion
public/assets/          logo, cover, photography
```
