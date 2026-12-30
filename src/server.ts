type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let entryPromise: Promise<ServerEntry> | undefined;

function getEntry(): Promise<ServerEntry> {
  entryPromise ??= import("@tanstack/react-start/server-entry").then((mod) => (mod.default ?? mod) as ServerEntry);
  return entryPromise;
}

function errorPage(): Response {
  return new Response(
    '<!doctype html><meta charset="utf-8"><title>Iraq Talent</title><body style="font-family:system-ui;background:#0f1a2f;color:#fff;display:grid;place-items:center;min-height:100vh;margin:0"><p>Something went wrong. Please refresh.</p></body>',
    { status: 500, headers: { "content-type": "text/html; charset=utf-8" } },
  );
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const entry = await getEntry();
      return await entry.fetch(request, env, ctx);
    } catch (error) {
      console.error("[iraqtalent] SSR failed", error);
      return errorPage();
    }
  },
};
