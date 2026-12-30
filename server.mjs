import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const clientDir = join(root, "dist", "client");

/** Loaded once, on the first request. */
const serverEntry = import("./dist/server/server.js").then((mod) => mod.default ?? mod);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

function serveStatic(pathname, res) {
  const clean = normalize(decodeURIComponent(pathname)).replace(/^(\.\.[/\\])+/, "");
  if (clean === "/" || clean === "\\") return false;

  const file = join(clientDir, clean);
  if (!file.startsWith(clientDir)) return false;
  if (!existsSync(file) || !statSync(file).isFile()) return false;

  const ext = extname(file).toLowerCase();
  res.writeHead(200, {
    "content-type": MIME[ext] ?? "application/octet-stream",
    // Vite fingerprints everything under /assets; the loose root files change
    // rarely enough that a day of caching is safe.
    "cache-control": clean.startsWith("/assets/")
      ? "public, max-age=31536000, immutable"
      : "public, max-age=86400",
  });
  createReadStream(file).pipe(res);
  return true;
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return Buffer.concat(chunks);
}

const server = createServer(async (req, res) => {
  try {
    const protocol = req.headers["x-forwarded-proto"] ?? "http";
    const host = req.headers.host ?? "localhost";
    const url = new URL(req.url ?? "/", `${protocol}://${host}`);

    if (req.method === "GET" || req.method === "HEAD") {
      if (serveStatic(url.pathname, res)) return;
    }

    const entry = await serverEntry;

    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers)) {
      if (typeof value === "string") headers.set(key, value);
      else if (Array.isArray(value)) headers.set(key, value.join(", "));
    }

    const hasBody = req.method !== "GET" && req.method !== "HEAD";
    const request = new Request(url, {
      method: req.method,
      headers,
      body: hasBody ? await readBody(req) : undefined,
    });

    const response = await entry.fetch(request, {}, {});

    res.statusCode = response.status;
    response.headers.forEach((value, key) => {
      if (key.toLowerCase() === "content-encoding") return;
      res.setHeader(key, value);
    });

    const body = Buffer.from(await response.arrayBuffer());
    res.end(body);
  } catch (error) {
    console.error("[iraqtalent] request failed", error);
    if (!res.headersSent) {
      res.writeHead(500, { "content-type": "text/html; charset=utf-8" });
      res.end(
        "<!doctype html><meta charset=utf-8><title>Iraq Talent</title><body style=\"font-family:system-ui;background:#0f1a2f;color:#fff;display:grid;place-items:center;min-height:100vh;margin:0\"><p>Something went wrong. Please refresh.</p></body>",
      );
    } else {
      res.end();
    }
  }
});

const port = Number(process.env.PORT ?? 3000);
server.listen(port, () => {
  console.log(`[iraqtalent] listening on http://localhost:${port}`);
});
