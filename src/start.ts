import { createStart, createMiddleware } from "@tanstack/react-start";

const ERROR_HTML =
  '<!doctype html><meta charset="utf-8"><title>Iraq Talent</title><body style="font-family:system-ui;background:#0f1a2f;color:#fff;display:grid;place-items:center;min-height:100vh;margin:0"><p>Something went wrong. Please refresh.</p></body>';

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    // A thrown response or status-bearing error should keep its status.
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(ERROR_HTML, {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

export const startInstance = createStart(() => ({
  requestMiddleware: [errorMiddleware],
}));
