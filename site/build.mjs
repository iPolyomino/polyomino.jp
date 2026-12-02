import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const outDir = "out";
const serverDir = await mkdtemp("node_modules/.polyomino-render-");

try {
  await build({
    build: {
      outDir,
      emptyOutDir: true,
      manifest: true,
      cssCodeSplit: false,
      rollupOptions: { input: "site/client.tsx" },
    },
  });

  await build({
    build: {
      ssr: "site/render.tsx",
      outDir: serverDir,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: "render.mjs" } },
    },
  });

  const manifestPath = join(outDir, ".vite", "manifest.json");
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  const script = `/${manifest["site/client.tsx"].file}`;
  const stylesheets = Object.values(manifest)
    .filter(({ file }) => file.endsWith(".css"))
    .map(({ file }) => `/${file}`);
  const { getPagePaths, renderPage } = await import(
    pathToFileURL(resolve(serverDir, "render.mjs")).href
  );

  for (const pathname of await getPagePaths()) {
    const { html, status } = await renderPage(pathname, script, stylesheets);
    if (status !== 200 && pathname !== "/404") {
      throw new Error(`Could not generate ${pathname}`);
    }
    const file = join(
      outDir,
      pathname === "/" ? "index.html" : `${pathname.slice(1)}.html`,
    );
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html);
  }
  await rm(join(outDir, ".vite"), { recursive: true });
} finally {
  await rm(serverDir, { recursive: true, force: true });
}
