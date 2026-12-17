// Nitro produces a Cloudflare module in .output, not a Node entry in dist/server.
// Let Vite serve the compiled assets and pass page requests through the same
// fetch handler that runs on the deployed site.
import { photoFallback } from "./src/data/photoFallbacks";
import { defineConfig } from "vite";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export default defineConfig({
  appType: "custom",
  build: { outDir: ".output/public" },
  preview: { host: "127.0.0.1" },
  plugins: [
    {
      name: "digital-flow-preview",
      async configurePreviewServer(server) {
        const entry = pathToFileURL(resolve(server.config.root, ".output/server/index.mjs")).href;
        const { default: app } = await import(entry);
        // The editor asset service is not available on localhost.
        server.middlewares.use((req, _res, next) => {
          if (req.url?.startsWith("/__l5e/assets-v1/")) {
            const local = photoFallback(req.url);
            if (local) {
              _res.writeHead(302, { location: local }).end();
              return;
            }
          }
          next();
        });
        return () => {
          server.middlewares.use(async (req, res, next) => {
            if (req.method !== "GET" && req.method !== "HEAD") return next();
            try {
              const url = new URL(req.url || "/", "http://" + (req.headers.host || "127.0.0.1"));
              const request = new Request(url, { method: req.method, headers: req.headers });
              const response = await app.fetch(
                request,
                {},
                {
                  waitUntil(task) {
                    task.catch(console.error);
                  },
                },
              );
              res.writeHead(response.status, Object.fromEntries(response.headers));
              if (!response.body || req.method === "HEAD") return res.end();
              await pipeline(Readable.fromWeb(response.body), res);
            } catch (error) {
              next(error);
            }
          });
        };
      },
    },
  ],
});
