# Figma Context

## Proyecto Correcto

- Project URL: https://www.figma.com/files/team/1501345109426554359/project/605970178?fuid=1501345107477184191
- Team key: `team::1501345109426554359`
- Project ID: `605970178`
- Cuenta esperada: `framirez@usource.com`

## Regla de Validacion

Antes de trabajar en Figma se debe confirmar que los cambios persisten. La verificacion debe hacerse mediante metadata, lectura de archivo o inspeccion real de nodos. No basta con que una herramienta diga `Code executed`.

## Paginas Requeridas

- `00 - Project Hub`
- `01 - Brand & Foundations`
- `02 - Component Library`
- `03 - Sitemap & User Flow`
- `04 - Web Homepage`
- `05 - Web Sectores`
- `06 - Web Sector Detail`
- `07 - Web Radio`
- `08 - Web Eventos`
- `09 - Web Grupos`
- `10 - Web Contacto`
- `12 - Mobile App`
- `13 - Streaming Overlays`
- `14 - Social Announcements`

## Reinicio V1

Las iteraciones anteriores se consideran exploracion descartada. El nuevo rumbo empieza como `Homepage V1`, construida desde cero y sin depender de un UI kit generico. La homepage sera la pantalla ancla; Brand & Foundations, Component Library y Project Hub se actualizaran progresivamente a partir de decisiones reales que nazcan de esta pantalla.

## Objetivo del Archivo

Construir un archivo de diseno serio, no wireframe, que sirva como base visual para implementacion. Debe contener fundamentos, componentes reutilizables, flujo de informacion, pantallas web y primeras pantallas mobile.

## Contenido Minimo por Pagina

### 00 - Project Hub

- Resumen del proyecto.
- Links o referencias internas a paginas principales.
- Estado de diseno, producto y desarrollo.
- Prioridades del MVP.

### 01 - Brand & Foundations

- Paleta.
- Tipografia.
- Espaciado.
- Radios.
- Sombras.
- Iconografia.
- Tratamiento de imagenes.

### 02 - Component Library

- Header.
- Footer.
- Buttons.
- Cards.
- Event card.
- Sector card.
- Group card.
- Radio player.
- Inputs.
- Badges.

### 03 - Sitemap & User Flow

- Mapa de navegacion web.
- Flujos principales: buscar horario, escuchar radio, encontrar sector, integrarse a grupo, ver evento, contactar parroquia.

### 04 a 10 - Web Screens

- Pantallas desktop y mobile-friendly.
- Jerarquia visual real.
- Contenido de ejemplo pastoral.
- Estados principales de componentes.

### 12 - Mobile App

- Home mobile.
- Radio.
- Eventos.
- Directorio de sectores.
- Directorio de grupos.
- Detalle simple.

### 13 - Streaming Overlays

- Hub de overlays para transmisiones.
- Pantalla `Iniciamos pronto`.
- Pantalla `Transmision en pausa`.
- Pantalla `Gracias por acompanarnos`.
- Lower third para sacerdote, lector, invitado o ministerio.
- Plantilla de aviso parroquial o evento.
- Plantilla vertical para Reels, Shorts e historias.

### 14 - Social Announcements

- Hub de direccion visual para anuncios parroquiales.
- Plantilla horizontal 16:9.
- Plantilla cuadrada 1:1.
- Plantilla vertical 9:16.
- Linea visual inspirada en foto protagonista, curva editorial y bloque limpio de texto.

## Criterios de Diseno

- Identidad catolica sin exceso ornamental.
- Azul, celeste y blanco como base.
- Amber solo como acento.
- Componentes listos para traducirse a Tailwind.
- Mobile-first, aunque existan frames desktop.
- Contenido realista usando ejemplos del proyecto.

## Estado Actual de Paginas Base V1

- Pagina usada: `00 — Project Hub`.
- Frame creado: `Project Hub V1 - Current Source of Truth`, node id `115:2`.
- Frame V1 colocado como vista principal de la pagina en `x=0, y=0`.
- Frames anteriores V3, V4 y V5 archivados a la derecha para referencia historica.
- Pagina usada: `01 — Brand & Foundations`.
- Frame creado: `Brand & Foundations V1`, node id `116:2`.
- Pagina usada: `02 — Component Library`.
- Frame creado: `Component Library V1`, node id `117:2`.
- Pagina usada: `03 — Sitemap & User Flow`.
- Frame creado: `Sitemap & User Flow V1`, node id `119:2`.
- Render visual validado con screenshot desde Figma para las cuatro paginas.
- Auditoria de texto validada: `0` desbordes.

## Estado Actual de Homepage V1

- Conexion Figma recuperada y verificada con metadata.
- Pagina usada: `04 — Web Homepage`.
- Frame desktop creado: `Homepage V1 - Desktop`, node id `76:3`.
- Frame mobile creado: `Homepage V1 - Mobile`, node id `76:234`.
- Persistencia validada con metadata de la pagina.
- Render visual validado con screenshot desde Figma para desktop y mobile.

## Estado Actual de Homepage V2

- Pagina usada: `04 — Web Homepage`.
- Archivo Figma: `Parroquia Ciudad Arce — Website Design System V2`, file key `7sGDbxOTgeycLSr3yTVJxK`.
- Frame desktop creado: `Homepage V2 - Desktop Fresh Community`, node id `184:2`.
- Frame mobile creado: `Homepage V2 - Mobile Fresh Community`, node id `184:3`.
- Footer desktop agregado: `Footer V2 Rich Community`, node id `190:2`.
- Secciones mobile posteriores a radio agregadas en `Mobile V2 completion sections`, node id `191:2`.
- Footer mobile agregado: `Mobile Footer V2 Rich Community`, node id `191:56`.
- Nueva direccion visual basada en el prototipo local `docs/prototypes/homepage-v1.html`: hero mas comunitario, accesos pastorales renovados, horarios tempranos, radio/eventos destacados y secciones con look editorial.
- Persistencia validada con metadata de la pagina.
- Render visual validado con screenshot desde Figma para desktop y mobile.

## Estado Actual de Web Sectores V1

- Pagina usada: `05 — Web Sectores`.
- Frame desktop creado: `Web Sectores V1 - Desktop`, node id `89:2`.
- Frame mobile creado: `Web Sectores V1 - Mobile`, node id `89:234`.
- Render visual validado con screenshot desde Figma para desktop y mobile.
- Auditoria de texto validada: `0` desbordes en desktop y mobile.

## Estado Actual de Web Sectores V2

- Pagina usada: `05 — Web Sectores`.
- Frame desktop creado: `Web Sectores V2 - Desktop Fresh Community`, node id `194:2`.
- Frame mobile creado: `Web Sectores V2 - Mobile Fresh Community`, node id `194:3`.
- Direccion visual alineada con Homepage V2: hero editorial comunitario, filtros suaves, estadisticas pastorales, cards de sectores con acentos claros, mapa pastoral y footer V2.
- Render visual validado con screenshot desde Figma para desktop y mobile.

## Estado Actual de Web Sector Detail V1

- Pagina usada: `06 — Web Sector Detail`.
- Frame desktop creado: `Web Sector Detail V1 - Desktop`, node id `93:2`.
- Frame mobile creado: `Web Sector Detail V1 - Mobile`, node id `93:205`.
- Footer desktop reutiliza el footer de homepage, node id `93:167`.
- Footer mobile reutiliza el footer mobile de homepage, node id `93:272`.
- Render visual validado con screenshot desde Figma para desktop y mobile.
- Auditoria de texto validada: `0` desbordes en desktop y mobile.

## Estado Actual de Web Radio V1

- Pagina usada: `07 — Web Radio`.
- Frame desktop creado: `Web Radio V1 - Desktop`, node id `95:2`.
- Frame mobile creado: `Web Radio V1 - Mobile`, node id `95:254`.
- Footer desktop reutiliza el footer de homepage, node id `95:216`.
- Footer mobile reutiliza el footer mobile de homepage, node id `95:337`.
- Render visual validado con screenshot desde Figma para desktop y mobile.
- Auditoria de texto validada: `0` desbordes en desktop y mobile.

## Estado Actual de Web Eventos V1

- Pagina usada: `08 — Web Eventos`.
- Frame desktop creado: `Web Eventos V1 - Desktop`, node id `103:2`.
- Frame mobile creado: `Web Eventos V1 - Mobile`, node id `103:310`.
- Footer desktop reutiliza el footer de homepage, node id `103:272`.
- Footer mobile reutiliza el footer mobile de homepage, node id `103:403`.
- Render visual validado con screenshot desde Figma para desktop y mobile.
- Auditoria de texto validada: `0` desbordes en desktop y mobile.

## Estado Actual de Web Grupos V1

- Pagina usada: `09 — Web Grupos`.
- Frame desktop creado: `Web Grupos V1 - Desktop`, node id `107:2`.
- Frame mobile creado: `Web Grupos V1 - Mobile`, node id `107:273`.
- Footer desktop reutiliza el footer de homepage, node id `107:235`.
- Footer mobile reutiliza el footer mobile de homepage, node id `107:367`.
- Render visual validado con screenshot desde Figma para desktop y mobile.
- Auditoria de texto validada: `0` desbordes en desktop y mobile.

## Estado Actual de Web Contacto V1

- Pagina usada: `10 — Web Contacto`.
- Frame desktop creado: `Web Contacto V1 - Desktop`, node id `109:2`.
- Frame mobile creado: `Web Contacto V1 - Mobile`, node id `109:210`.
- Footer desktop reutiliza el footer de homepage, node id `109:172`.
- Footer mobile reutiliza el footer mobile de homepage, node id `109:297`.
- Render visual validado con screenshot desde Figma para desktop y mobile.
- Auditoria de texto validada: `0` desbordes en desktop y mobile.

## Estado Actual de Mobile App V1

- Pagina usada: `12 — Mobile App`.
- Pagina `11 — Mobile Web Screens` eliminada porque cada pantalla web ya tiene version mobile propia.
- Pantalla creada: `Mobile App V1 - Home`, node id `111:2`.
- Pantalla creada: `Mobile App V1 - Radio`, node id `111:75`.
- Pantalla creada: `Mobile App V1 - Events`, node id `111:137`.
- Pantalla creada: `Mobile App V1 - Directory`, node id `111:206`.
- Pantalla creada: `Mobile App V1 - Prayer & More`, node id `111:272`.
- Render visual validado con screenshot desde Figma para las cinco pantallas.
- Auditoria de texto validada: `0` desbordes.

## Estado Actual de Streaming Overlays V1

- Pagina usada: `13 — Streaming Overlays`.
- Version visual actual: `Broadcast V3 editorial overlay direction`.
- Hub creado: `Streaming Overlays V1 - Broadcast Kit`, node id `127:3`.
- Overlay creado: `Overlay / Iniciamos pronto - 16:9`, node id `127:46`.
- Overlay creado: `Overlay / Transmision en pausa - 16:9`, node id `127:71`.
- Overlay creado: `Overlay / Gracias por acompanarnos - 16:9`, node id `127:96`.
- Overlay creado: `Overlay / Lower Third - sacerdote o invitado`, node id `127:121`.
- Overlay creado: `Overlay / Aviso parroquial o evento - 16:9`, node id `127:134`.
- Overlay creado: `Overlay / Reels Shorts Vertical - 9:16`, node id `127:154`.
- Overlay creado: `Overlay / Bienvenidos Eucaristia - 16:9`, node id `137:2`.
- Nota (2026-05-26): los frames V2 y V3 documentados anteriormente no existen en el archivo actual. La pagina contiene solo los 8 frames V1.
- Mejoras V1 aplicadas (2026-05-26): text overflow corregido en 3 overlays, safe area guides a 3% opacidad, border amber en video windows, etiqueta "CAMARA EN VIVO", fix de overflow en Bienvenidos Eucaristia.
- Render visual validado con screenshot desde Figma para los 8 frames.
- Auditoria de texto validada: `0` desbordes.

## Estado Actual de Social Announcements V1

- Pagina usada: `14 — Social Announcements`.
- Hub creado: `Social Announcements V1 - Direction`, node id `133:3`.
- Plantilla creada: `Anuncio / Jueves de Adoracion - 16:9`, node id `133:25`.
- Plantilla creada: `Anuncio / Fiesta Mariana - 1:1`, node id `133:77`.
- Plantilla creada: `Anuncio / Vigilia Pentecostes - 9:16`, node id `133:105`.
- Plantilla creada: `Anuncio / Horario de Misas 2025 - 16:9`, node id `139:2`.
- Plantilla creada: `Anuncio / Despacho Parroquial - 16:9`, node id `139:55`.
- Render visual validado con screenshot desde Figma para las cuatro piezas.
- Auditoria de texto validada: `0` desbordes.
- Render visual validado con screenshot para las dos piezas informativas nuevas. Auditoria programatica pendiente de repetir por timeout temporal de Figma.

## Nota de Trabajo

Las versiones V3, V4 y V5 anteriores se dejaron intactas como referencia historica. La nueva direccion oficial para evaluar es la familia `V1`.
