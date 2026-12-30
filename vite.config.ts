import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

// Node / GoDaddy build. `vite build` emits:
//   dist/client  the static assets (served by server.mjs)
//   dist/server/server.js  a module exporting { fetch }
// server.mjs wires the two into a plain node:http server, so the app runs on any
// Node 20+ host without a platform runtime.
export default defineConfig({
  ssr: {
    noExternal: true,
  },
  build: {
    rollupOptions: {
      // A Cloudflare Worker runtime module, only reachable behind a guarded
      // dynamic import. External so a plain Node build never tries to resolve it.
      external: [/^cloudflare:/],
    },
  },
  plugins: [tanstackStart({ server: { entry: "server" } }), react(), tailwindcss(), tsconfigPaths()],
});
