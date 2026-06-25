# Proyecto Digital — Parroquia Inmaculada Concepción de María (Ciudad Arce)

Paquete de entrega para desarrollo. Este repositorio contiene el **diseño completo** (prototipos en HTML, totalmente navegables) de un ecosistema digital parroquial: **sitio web**, **app móvil** y una **presentación** de propuesta.

> **Importante para quien desarrolla (Claude Code u otro):**
> Los archivos de este paquete son **referencias de diseño hechas en HTML/CSS/JS plano** — muestran el aspecto y el comportamiento buscados, **no son el código de producción a copiar tal cual**. La tarea es **recrear estos diseños en un entorno de producción real** (p. ej. Next.js/React, Astro, o el stack que el equipo prefiera), con un CMS para que la parroquia edite el contenido, streaming real de radio, y empaquetado de la app. Si no existe aún un codebase, elige el framework más apropiado y reconstruye allí estos diseños.

---

## 1. Visión del producto

Hoy la información de la parroquia está dispersa (Facebook, boca a boca). El objetivo es **reunirla en una casa digital propia** que cumpla tres funciones:

1. **Informar** — horarios de misa, sacramentos, eventos y avisos siempre actualizados.
2. **Conectar** — sectores, ermitas, grupos y ministerios visibles para toda la comunidad.
3. **Evangelizar** — llevar la **radio parroquial** (que ya existe pero llega a pocos) a muchos más oyentes a través de la app, dentro y fuera del país.

**Fidelidad:** Alta (hi-fi). Colores, tipografía, espaciado e interacciones son definitivos. Recrear pixel-perfect usando las librerías/patrones del codebase destino.

**Idioma:** Español (El Salvador).

---

## 2. Tokens de diseño

Definidos en `app/ds.css` (`:root`). Fuente única de verdad.

### Color
| Token | Hex | Uso |
|---|---|---|
| `--navy-deep` | `#051733` | Fondos oscuros, barra superior, footer |
| `--navy` | `#09203E` | Tarjetas/secciones oscuras |
| `--blue` | `#134C92` | **Primario** — botones, enlaces, acentos |
| `--blue-700` | `#0F3D75` | Hover del primario |
| `--sky` | `#1F95C7` | Secundario |
| `--sky-light` | `#61C2E6` | Acentos sobre fondo oscuro |
| `--amber` | `#E88F21` | **Acento, uso sobrio** — "en vivo", radio, destacados |
| `--bg-soft` | `#F4FBFF` | Fondo de página suave |
| `--blue-soft` | `#DFF4FC` | Fondos de tarjetas/realces |
| `--blue-tint` | `#EAF3FB` | Chips, íconos suaves |
| `--ink` | `#0F1726` | Texto principal |
| `--muted` | `#64748B` | Texto secundario |
| `--border` | `#D9E7F5` | Bordes |
| `--ok` | `#1F9E6E` | Éxito / WhatsApp |

### Tipografía
- **Display (títulos):** `Newsreader` (serif editorial; pesos 400–600; se usa la **cursiva** para palabras destacadas).
- **Texto e interfaz:** `Hanken Grotesk` (400–800).
- Ambas desde Google Fonts.

### Radios, sombras, layout
- Radios: `--r-sm:10px · --r-md:14px · --r-lg:20px · --r-xl:26px · --r-pill:999px`
- Sombras: `--sh-sm`, `--sh-md`, `--sh-lg` (ver `ds.css`).
- Ancho máx. de contenido: `--maxw:1200px`; gutter responsivo `--gutter`.
- Breakpoints: nav colapsa a menú lateral en `≤1040px`; ajustes adicionales en `≤620px`.

---

## 3. Sitio web

Carpeta `app/`. Cada página es HTML independiente que carga `ds.css` y `partials.js`.

- **`partials.js`** — inyecta el **encabezado** (barra superior + nav pegajosa + menú móvil) y el **footer** (con barra de radio) en cada página. Cada página define `window.PAGE = '<id>'` para marcar el enlace activo. Al recrear: convertir esto en componentes compartidos `<Header>`/`<Footer>`/`<Layout>`.
- **`ds.css`** — design system (tokens + componentes: botones, badges, chips, tarjetas, etc.).
- **`image-slot.js`** — marcador de imagen donde el usuario suelta su foto. En producción: reemplazar por imágenes reales gestionadas por el CMS.

### Secciones (8)
| Página | Archivo | Propósito |
|---|---|---|
| Inicio | `index.html` | Portada-tablero: misa de hoy, radio en vivo, accesos rápidos, próximos eventos, sector destacado, grupos, noticias, contacto. |
| Horarios y sacramentos | `horarios.html` | Horario regular de misas + preparación de cada sacramento + celebraciones especiales. |
| Sectores y ermitas | `sectores.html` → `sector.html` | Directorio de sectores con búsqueda/filtros; detalle de sector con misa, responsable, actividades. |
| Grupos y ministerios | `grupos.html` → `grupo.html` | Directorio filtrable; detalle de grupo con horario, lugar, cómo integrarse. |
| Eventos | `eventos.html` → `evento.html` | Agenda por mes; detalle de evento con programa, ubicación, compartir. |
| Radio | `radio.html` | Reproductor en vivo + programación semanal + programas destacados. |
| Noticias y formación | `noticias.html` | Avisos oficiales + material de formación. |
| Contacto | `contacto.html` | Canales oficiales (WhatsApp, Facebook, YouTube), horario de oficina, formulario, mapa. |

### Interacciones del sitio
- Nav pegajosa con sombra al hacer scroll; menú lateral (drawer) en móvil.
- Reveal al hacer scroll (IntersectionObserver) con red de seguridad por timeout.
- Reproductor de radio: play/pausa con ecualizador animado (CSS).
- Filtros tipo chip en sectores/grupos/eventos (visual; conectar a datos reales).
- Formulario de contacto (maqueta; conectar a envío real / WhatsApp).
- `image-slot` para fotos (reemplazar por gestión de medios del CMS).

---

## 4. App móvil

Archivo `app/app-movil.html` — prototipo de una sola página que simula la app dentro de un marco de teléfono.

- **Navegación:** barra de pestañas inferior (Inicio · Horarios · **Radio** central destacada · Eventos · Más) + navegación push/back en pantallas de detalle. Recuerda la última pantalla en `localStorage` (`pca_app_screen`).
- **9 pantallas:** Inicio, Horarios, Radio (reproductor completo), Eventos, Más, + detalle de Sector, Evento, Sectores, Contacto.
- **Radio:** banner de radio en la pantalla de inicio + reproductor a pantalla completa + **mini-reproductor flotante** que aparece al navegar fuera de la pantalla de radio.
- Misma identidad y tokens que el sitio.

Al recrear como app real: React Native / Flutter / PWA, según el equipo. La radio debe usar un stream de audio real (HLS/Icecast); el mini-reproductor persiste entre pantallas.

---

## 5. Presentación

`Presentación - Parroquia Ciudad Arce.html` — deck 16:9 (usa `deck/deck-stage.js`). Recorrido de venta para el párroco y comunicaciones: necesidad → la radio → propuesta → tour de las 8 secciones web → tour de las 6 pantallas de la app → cierre. Capturas en `deck-assets/`. No requiere desarrollo; es material de presentación.

---

## 6. Recursos (assets)
- **Logo:** `app/assets/logo-full.png` (logo + texto) y `app/assets/logo-mark.png` (solo escudo), sobre su campo azul claro `#DCEAF5`. Extraídos del logo oficial provisto por la parroquia. Pedir versión vectorial (SVG) al equipo para producción.
- **Fotos:** actualmente son marcadores (`image-slot`) o degradados. Reemplazar por fotografía real de la parroquia.
- **Íconos:** SVG inline (estilo lineal). Pueden migrarse a una librería (p. ej. Lucide).
- **Capturas del deck:** `deck-assets/*.jpg` (solo para la presentación).

---

## 7. Camino a producción (sugerido)
1. Elegir stack (p. ej. **Next.js + Tailwind** mapeando los tokens de `ds.css`, o Astro para sitio + contenido).
2. Convertir `partials.js` en componentes `Layout/Header/Footer` reutilizables.
3. **CMS** (p. ej. Sanity, Strapi o headless) para que la parroquia edite horarios, eventos, sectores, grupos, noticias y avisos sin tocar código.
4. **Radio:** integrar el stream real y un reproductor persistente (web + app), con el mini-reproductor flotante en móvil.
5. **App:** PWA instalable o app nativa; reutilizar la misma API/CMS.
6. Datos reales: nombre del párroco, sectores y horarios exactos, redes oficiales, ubicación (Google Maps embed).
7. Accesibilidad e i18n (base en español; dejar preparado por si se añade otro idioma).

---

## 8. Mapa de archivos
```
index.html                         Hub que enlaza presentación + web + app
Presentación - Parroquia Ciudad Arce.html   Deck de propuesta
deck/deck-stage.js                 Motor del deck
deck-assets/                       Capturas usadas en el deck

app/
  ds.css                           Design system (tokens + componentes)
  partials.js                      Encabezado + footer compartidos
  image-slot.js                    Marcador de imagen (placeholder)
  index.html                       Web · Inicio
  horarios.html                    Web · Horarios y sacramentos
  sectores.html / sector.html      Web · Sectores (lista + detalle)
  grupos.html / grupo.html         Web · Grupos (lista + detalle)
  eventos.html / evento.html       Web · Eventos (lista + detalle)
  radio.html                       Web · Radio
  noticias.html                    Web · Noticias y formación
  contacto.html                    Web · Contacto
  app-movil.html                   Demo de la app móvil (9 pantallas)
  assets/                          Logo de la parroquia
```

Para abrir el demo localmente, sirve la carpeta como sitio estático (p. ej. `npx serve`) y entra a `index.html`.
