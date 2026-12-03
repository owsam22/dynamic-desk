#!/usr/bin/env node
/**
 * Static prerender for the DynamicDesk site.
 *
 *   node scripts/prerender.mjs
 *       Renders <App /> to HTML and writes it into index.html (inside #root), so the
 *       built page is fully readable without JavaScript. Run it after changing any
 *       component or copy, then run `npm run build`.
 *
 *   node scripts/prerender.mjs --site-url=https://example.com/
 *       Additionally switches the production origin everywhere it is declared:
 *       index.html (canonical, Open Graph, JSON-LD), public/sitemap.xml,
 *       public/robots.txt and src/lib/site.ts.
 *
 * It also keeps "softwareVersion" in the JSON-LD in sync with VERSION in src/lib/site.ts.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import react from "@vitejs/plugin-react";
import { build } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "node_modules", ".prerender");
const p = (...parts) => path.join(root, ...parts);

const START = "<!--app-html-start-->";
const END = "<!--app-html-end-->";

async function setSiteUrl(next) {
  const url = new URL(next);
  const nextOrigin = url.origin;
  const siteTs = await fs.readFile(p("src/lib/site.ts"), "utf8");
  const match = siteTs.match(/export const SITE_URL = "([^"]+)"/);
  if (!match) throw new Error("SITE_URL not found in src/lib/site.ts");
  const prevOrigin = new URL(match[1]).origin;
  if (prevOrigin === nextOrigin) return;

  for (const file of ["src/lib/site.ts", "index.html", "public/sitemap.xml", "public/robots.txt"]) {
    const text = await fs.readFile(p(file), "utf8");
    await fs.writeFile(p(file), text.split(prevOrigin).join(nextOrigin));
  }
  console.log(`site url: ${prevOrigin} -> ${nextOrigin}`);
}

const urlArg = process.argv.find((a) => a.startsWith("--site-url="));
if (urlArg) await setSiteUrl(urlArg.slice("--site-url=".length));

// 1. Build a server bundle of the app (kept out of dist/).
await build({
  root,
  configFile: false,
  logLevel: "warn",
  plugins: [react()],
  resolve: { alias: { "@": p("src") } },
  build: {
    ssr: p("src/entry-server.tsx"),
    outDir,
    emptyOutDir: true,
    rollupOptions: { output: { format: "esm", entryFileNames: "entry-server.mjs" } },
  },
});

// 2. Render it.
const mod = await import(`${pathToFileURL(path.join(outDir, "entry-server.mjs")).href}?t=${Date.now()}`);
const appHtml = mod.render();

// 3. Write the snapshot (and the current version) into index.html.
let html = await fs.readFile(p("index.html"), "utf8");
const i = html.indexOf(START);
const j = html.indexOf(END);
if (i < 0 || j < 0 || j < i) throw new Error("Prerender markers not found in index.html");
html = `${html.slice(0, i + START.length)}<div id="root">${appHtml}</div>${html.slice(j)}`;
html = html.replace(/("softwareVersion":\s*")[^"]*(")/, `$1${mod.VERSION}$2`);
await fs.writeFile(p("index.html"), html);

await fs.rm(outDir, { recursive: true, force: true });
console.log(`prerendered ${(appHtml.length / 1024).toFixed(1)} kB of HTML into index.html (v${mod.VERSION}, ${mod.SITE_URL})`);
