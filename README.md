# Iraq Talent, website

Business consulting and talent development practice site. React 19 with TanStack
Start (server rendered), Tailwind v4, deployed as a plain Node application.

Five pages: home, business consulting, talent development, about, contact. The
contact form posts to a server function and stores every enquiry; nothing is
sent to a third party.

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

- All copy lives in `src/content/site.ts`. Practices, levels, the clinic stages,
  the two entry paths and the contact details are plain arrays, so text changes
  never touch layout code.
- Section components are in `src/components/site/home-sections.tsx`; the header,
  menu and footer are in `src/components/site/chrome.tsx`.
- Colours, radii and type scale are tokens at the top of `src/styles.css`. Light
  and dark values sit in `:root` and `[data-theme="dark"]`.
- Photography is in `public/assets`. Replace `hero-*.jpg`, `svc-*.jpg` and
  `lvl-*.jpg` with the same file names and nothing else changes. To use a real
  hero film instead of the photo reel, set `HERO_VIDEO` at the top of
  `home-sections.tsx` to the video path.

## Contact form submissions

Appended as one JSON object per line to `data/enquiries.jsonl`
(or `$ENQUIRY_DIR/enquiries.jsonl`). Make sure that directory is writable by the
app user, and include it in whatever backup the host provides. It is gitignored.

## Project layout

```
server.mjs              Node http server: static files + TanStack Start handler
src/server.ts           SSR entry, exports { fetch }
src/routes/             pages (file based routing)
src/components/site/    header, footer, sections, theme store
src/content/site.ts     all copy
src/styles.css          design tokens, light and dark themes, motion
public/assets/          logo, cover, photography
```
