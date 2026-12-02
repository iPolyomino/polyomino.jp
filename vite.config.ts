import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

export default defineConfig({
  appType: "custom",
  optimizeDeps: { entries: ["site/client.tsx"] },
  resolve: {
    alias: { "@": fileURLToPath(new URL(".", import.meta.url)) },
  },
  plugins: [
    {
      name: "static-pages",
      configureServer(server) {
        return () => {
          server.middlewares.use(async (request, response, next) => {
            if (
              !request.url ||
              (request.method !== "GET" && request.method !== "HEAD") ||
              !request.headers.accept?.includes("text/html")
            ) {
              next();
              return;
            }

            try {
              const url = new URL(request.url, "http://localhost");
              const pathname = url.pathname.replace(/\/$/, "") || "/";
              const { renderPage } =
                await server.ssrLoadModule("/site/render.tsx");
              const { html, status } = await renderPage(
                pathname,
                "/site/client.tsx",
                [],
              );
              const document = await server.transformIndexHtml(
                url.pathname,
                html,
              );
              response.statusCode = status;
              response.setHeader("Content-Type", "text/html; charset=utf-8");
              response.end(request.method === "HEAD" ? undefined : document);
            } catch (error) {
              next(error);
            }
          });
        };
      },
    },
  ],
});
