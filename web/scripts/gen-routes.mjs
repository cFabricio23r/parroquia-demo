// Generates the App Router page.tsx for every parish route. Each route is a
// thin server component that injects content/<slug>.{html,css} via PageContent.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
// Website routes live under app/sitio (the hub owns app/page.tsx at "/").
const APP = resolve(__dirname, "../app/sitio");

// route segment ("" = home), content slug, <title>
const ROUTES = [
  ["", "inicio", "Inicio"],
  ["horarios", "horarios", "Horarios y sacramentos"],
  ["sectores", "sectores", "Sectores y ermitas"],
  ["sector", "sector", "Sector"],
  ["grupos", "grupos", "Grupos y ministerios"],
  ["grupo", "grupo", "Grupo"],
  ["eventos", "eventos", "Eventos"],
  ["evento", "evento", "Evento"],
  ["radio", "radio", "Radio parroquial"],
  ["noticias", "noticias", "Noticias y formación"],
  ["contacto", "contacto", "Contacto"],
];

for (const [segment, slug, title] of ROUTES) {
  const dir = segment ? resolve(APP, segment) : APP;
  mkdirSync(dir, { recursive: true });
  const file = resolve(dir, "page.tsx");
  const body = `import type { Metadata } from "next";
import { PageContent } from "@/lib/page-content";

export const metadata: Metadata = { title: ${JSON.stringify(title)} };

export default function Page() {
  return <PageContent slug=${JSON.stringify(slug)} />;
}
`;
  writeFileSync(file, body, "utf8");
  console.log(`generated app/sitio/${segment ? segment + "/" : ""}page.tsx (${slug})`);
}
console.log("done");
