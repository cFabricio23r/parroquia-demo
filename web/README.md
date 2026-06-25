# Proyecto Digital — Parroquia Inmaculada Concepción de María (Next.js)

Reconstrucción en **Next.js (App Router)** del **proyecto digital completo** de la
parroquia, a partir del paquete de diseño hi-fi (`../_ds_extract`). Mantiene el
diseño **pixel-perfect**: mismo `ds.css`, mismas tipografías (Newsreader + Hanken
Grotesk) y mismo marcado.

## Las tres piezas

| Ruta | Qué es |
|---|---|
| `/` | **Hub** — la portada con 3 tarjetas: presentación, sitio web y app móvil. |
| `/sitio` … `/sitio/contacto` | **Sitio web** de la parroquia (8 secciones + detalles). |
| `/presentacion.html` | **Presentación** (deck 16:9, archivo estático autónomo). |
| `/app-demo.html` | **Demo de la app móvil** (prototipo de una página, estático). |

La presentación y la demo de la app son HTML autónomos servidos como estáticos
desde `public/`; el hub y el sitio web son rutas de Next.

## Cómo correr

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start   # producción
```

## Cómo está armado

El marcado de cada página se conserva **verbatim** desde el prototipo; lo único
que se transformó fueron los enlaces `*.html` → rutas limpias (`/horarios`, etc.).

```
app/
  layout.tsx          Layout raíz: fuentes (next/font), ds.css, globals (sin chrome)
  globals.css         Enlaza las fuentes a las variables --display/--sans de ds.css
  ds.css              Design system de la parroquia (copiado tal cual del prototipo)
  page.tsx            HUB → inyecta content/hub.{html,css}
  sitio/
    layout.tsx        Chrome del sitio: Header, Footer, SiteBehaviors, image-slot
    page.tsx          /sitio (inicio) → inyecta content/inicio.{html,css}
    <ruta>/page.tsx   Cada sección (horarios, sectores, grupos, eventos, radio, …)

components/
  Header.tsx          Barra superior + nav pegajosa + drawer móvil (de partials.js)
  Footer.tsx          Footer con barra de radio (de partials.js)
  SiteBehaviors.tsx   Reveal-on-scroll, filtros (chips) y play/pausa de radio

content/
  hub.{html,css}      Portada de 3 tarjetas (marcado original, enlaces reescritos)
  <slug>.{html,css}   Cada página del sitio (marcado original, enlaces a /sitio/…)

lib/page-content.tsx  Helper de servidor que inyecta el html + css de cada slug

public/
  presentacion.html   Deck de la propuesta (estático autónomo)
  app-demo.html       Demo de la app móvil (estático)
  image-slot.js       Marcador de imagen (placeholder de fotos)
  assets/             Logo de la parroquia
  deck-assets/        Capturas usadas en el hub y la presentación

scripts/
  port.mjs            Regenera content/ (sitio + hub) desde ../_ds_extract
  gen-routes.mjs      Regenera los app/sitio/<ruta>/page.tsx
```

## Regenerar el contenido

Si cambian los HTML de origen en `../_ds_extract/app`, regenera con:

```bash
node scripts/port.mjs
node scripts/gen-routes.mjs
```

## Pendiente (siguientes proyectos, fuera de este alcance)

- **CMS** para que la parroquia edite horarios/eventos/sectores/grupos/noticias.
- **Radio**: stream real (Icecast/HLS) en el reproductor + mini-reproductor persistente.
- **App móvil** (PWA o nativa) reutilizando el mismo diseño y datos.
- Reemplazar los `image-slot` (placeholders) por fotografía real.
- Mapa real (Google Maps embed) y envío real del formulario de contacto / WhatsApp.
