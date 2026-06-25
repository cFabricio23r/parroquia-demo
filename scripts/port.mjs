// One-time porter: turns the static prototype pages (../_ds_extract/app/*.html)
// into verbatim content partials this Next app injects.
//   content/<slug>.html  — body markup between #site-header and #site-footer
//   content/<slug>.css   — the page's <style> block
// Only transformation applied to the markup is rewriting "*.html" links to
// clean Next routes (index.html -> "/", foo.html -> "/foo").
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SRC = resolve(__dirname, "../../_ds_extract/app");
const OUT = resolve(__dirname, "../content");
mkdirSync(OUT, { recursive: true });

// source file -> slug used for content files (index becomes "inicio")
const PAGES = {
  "index.html": "inicio",
  "horarios.html": "horarios",
  "sectores.html": "sectores",
  "sector.html": "sector",
  "grupos.html": "grupos",
  "grupo.html": "grupo",
  "eventos.html": "eventos",
  "evento.html": "evento",
  "radio.html": "radio",
  "noticias.html": "noticias",
  "contacto.html": "contacto",
};

// Website pages live under /sitio (the 3-card hub owns "/").
function rewriteLinks(html) {
  return html.replace(/href="([a-zA-Z0-9_-]+)\.html(#[^"]*)?"/g, (_m, name, hash = "") => {
    const path = name === "index" ? "/sitio" : `/sitio/${name}`;
    return `href="${path}${hash}"`;
  });
}

function extractStyle(src) {
  const m = src.match(/<style>([\s\S]*?)<\/style>/i);
  return m ? m[1].trim() : "";
}

function extractBody(src) {
  // Markup lives between the header mount and the footer mount.
  const start = src.indexOf('<div id="site-header"></div>');
  const end = src.indexOf('<div id="site-footer"></div>');
  if (start === -1 || end === -1) throw new Error("header/footer mount not found");
  return src.slice(start + '<div id="site-header"></div>'.length, end).trim();
}

for (const [file, slug] of Object.entries(PAGES)) {
  const src = readFileSync(resolve(SRC, file), "utf8");
  const css = extractStyle(src);
  const body = rewriteLinks(extractBody(src));
  writeFileSync(resolve(OUT, `${slug}.html`), body + "\n", "utf8");
  writeFileSync(resolve(OUT, `${slug}.css`), css + "\n", "utf8");
  console.log(`ported ${file} -> content/${slug}.{html,css}`);
}

// ---- Hub: the 3-card landing (../_ds_extract/index.html) at "/" ----
function rewriteHub(html) {
  return html
    .replace(/href="Presentaci[^"]*\.html"/g, 'href="/presentacion.html"')
    .replace(/href="app\/index\.html"/g, 'href="/sitio"')
    .replace(/href="app\/app-movil\.html"/g, 'href="/app-demo.html"')
    .replace(/src="app\/assets\//g, 'src="/assets/')
    .replace(/src="deck-assets\//g, 'src="/deck-assets/');
}

const hubSrc = readFileSync(resolve(SRC, "../index.html"), "utf8");
const hubCss = extractStyle(hubSrc);
const hubBodyStart = hubSrc.indexOf("<body>") + "<body>".length;
const hubBodyEnd = hubSrc.indexOf('<template id="__bundler_thumbnail">');
const hubBody = rewriteHub(hubSrc.slice(hubBodyStart, hubBodyEnd).trim());
writeFileSync(resolve(OUT, "hub.html"), hubBody + "\n", "utf8");
writeFileSync(resolve(OUT, "hub.css"), hubCss + "\n", "utf8");
console.log("ported index.html (hub) -> content/hub.{html,css}");

console.log("done");
