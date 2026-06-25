# Streaming Overlays Plan

## Proposito

Crear un kit visual reutilizable para transmisiones en vivo de la Parroquia Inmaculada Concepcion de Maria, Ciudad Arce, especialmente para Facebook Live, YouTube Live, OBS Studio y StreamYard.

Este kit forma parte del ecosistema digital parroquial y debe mantener continuidad visual con la web, app movil, radio parroquial y redes sociales.

## Alternativa HTML para OBS

Se inicio una alternativa en HTML/CSS/JavaScript para usar directamente como `Browser Source` en OBS:

- Documento: `docs/OBS_HTML_OVERLAYS.md`
- Prototipo: `docs/prototypes/obs-overlays/index.html`

Esta ruta se considera prioritaria para exploracion porque permite overlays mas dinamicos, animados y faciles de editar que piezas estaticas exportadas desde Figma.

## Linea Editable En Canva

Tambien se abrio una ruta editable en Canva para que el equipo parroquial pueda producir artes estaticas sin depender de Figma o codigo:

- Documento guia: `docs/CANVA_BROADCAST_KIT.md`
- Archivo base Canva: `Pantalla de espera Misa en Vivo 1920x1080`
- URL: `https://www.canva.com/design/DAHKx1G8EEk/5tT2tgbcSKAabFciH865xg/edit`

Canva se recomienda para pantallas estaticas, thumbnails, avisos y variantes rapidas. OBS HTML se mantiene como ruta preferida para overlays dinamicos, lower thirds reutilizables y escenas con parametros.

## Pagina Figma

- Pagina: `13 — Streaming Overlays`
- Hub principal: `Streaming Overlays V1 - Broadcast Kit`
- Node id: `127:3`

## Version Actual

- Version oficial: `Broadcast V3 editorial overlay direction`
- Cambio principal: se elevo la direccion visual para que las piezas se sientan mas profesionales y listas para broadcast.
- Mejoras: fondos con profundidad, marcos tipo vidrio, patrones liturgicos sutiles, zona de video mas clara, lower third mas robusto, mejor jerarquia y composicion para pantallas 16:9 y 9:16.
- Correccion de direccion: las referencias compartidas por el encargado corresponden a overlays de transmision, no a artes sociales independientes.
- Nueva linea V2: imagen protagonista, curva editorial amplia, bloque limpio de informacion, identidad parroquial visible y formato real `1920 x 1080`.
- Nueva linea V3: composicion mas editorial, uso de serif elegante en titulares, mayor aire visual, curvas mas limpias y estructura pensada directamente para overlays de transmision.

## Plantillas V1.1

- `Overlay / Iniciamos pronto - 16:9`
  - Node id: `127:46`
  - Uso: pantalla de espera antes de misa, vigilia, formacion o evento.

- `Overlay / Transmision en pausa - 16:9`
  - Node id: `127:71`
  - Uso: pausa breve sin cortar la identidad institucional de la transmision.

- `Overlay / Gracias por acompanarnos - 16:9`
  - Node id: `127:96`
  - Uso: cierre de misa, evento o programa pastoral.

- `Overlay / Lower Third - sacerdote o invitado`
  - Node id: `127:121`
  - Uso: cintillo con nombre y rol de sacerdote, lector, salmista, invitado, coordinador o ministerio.

- `Overlay / Aviso parroquial o evento - 16:9`
  - Node id: `127:134`
  - Uso: eventos, vigilias, horarios especiales, comunicados y actividades de sectores.

- `Overlay / Reels Shorts Vertical - 9:16`
  - Node id: `127:154`
  - Uso: clips verticales para Reels, Shorts, TikTok e historias.

- `Overlay / Bienvenidos Eucaristia - 16:9`
  - Node id: `137:2`
  - Uso: pantalla de bienvenida antes de iniciar la Eucaristia o transmision liturgica.
  - Direccion: imagen superior amplia, curva inferior organica, mensaje de bienvenida y bloque de identidad parroquial.

## Plantillas Broadcast V2

- `Broadcast V2 / Bienvenida Eucaristia - 16:9`
  - Node id: `145:2`
  - Uso: pantalla de espera antes de misa o celebracion liturgica.

- `Broadcast V2 / Jueves de Adoracion - 16:9`
  - Node id: `146:2`
  - Uso: anuncio/espera para adoracion eucaristica en transmision.

- `Broadcast V2 / Horario de Misas 2025 - 16:9`
  - Node id: `147:2`
  - Uso: overlay informativo de horarios durante espera, pausa o loop de avisos.

- `Broadcast V2 / Despacho Parroquial - 16:9`
  - Node id: `149:2`
  - Uso: overlay informativo de oficina parroquial, contacto y ubicacion.

## Plantillas Broadcast V3

- `Broadcast V3 / Bienvenida Eucaristia - 16:9`
  - Node id: `152:2`
  - Uso: pantalla principal de espera antes de misa.

- `Broadcast V3 / Jueves de Adoracion - 16:9`
  - Node id: `152:49`
  - Uso: pantalla de adoracion eucaristica.

- `Broadcast V3 / Horario de Misas 2025 - 16:9`
  - Node id: `152:108`
  - Uso: loop informativo de horarios durante transmisiones.

- `Broadcast V3 / Despacho Parroquial - 16:9`
  - Node id: `152:160`
  - Uso: loop informativo de despacho, secretaria y contacto.

## Formatos

- Horizontal principal: `1920 x 1080`
- Vertical: `1080 x 1920`
- Lower third: disenado dentro de `1920 x 1080`
- Export recomendado para lower thirds: PNG con fondo transparente
- Export recomendado para pantallas completas: PNG o JPG alta calidad

## Reglas Visuales

- Usar la paleta oficial navy, blue, sky, light sky, soft y amber.
- Mantener contraste alto porque las piezas se veran sobre video en movimiento.
- Evitar textos largos en overlays.
- Mantener zona segura para Facebook y YouTube.
- Priorizar claridad liturgica e institucional.
- Usar amber solo como acento para estado, vivo o llamados importantes.
- Usar Inter como tipografia base.

## Casos de Uso Prioritarios

- Santa Misa en vivo.
- Vigilia de Pentecostes.
- Horas Santas.
- Novenas.
- Formacion catolica.
- Programas de radio transmitidos en vivo.
- Entrevistas pastorales.
- Eventos de sectores y ermitas.
- Avisos parroquiales urgentes.

## Flujo Recomendado de Produccion

1. Diseñar y aprobar la plantilla maestra en Figma.
2. Exportar pantallas completas en `1920 x 1080`.
3. Exportar lower thirds en PNG transparente.
4. Cargar assets en OBS Studio o StreamYard.
5. Preparar variantes con nombre de celebrante, evento y horario.
6. Guardar versiones finales por fecha o evento.

## Posible Extension

- Versiones editables simplificadas en Canva para voluntarios.
- Paquete OBS con escenas preconfiguradas.
- Plantillas verticales adicionales para clips de homilia, evangelio del dia y avisos.
- Animaciones ligeras en una fase posterior.

## Estado

- V1 creada en Figma.
- V1.1 premium aplicada en Figma.
- Variante de bienvenida para Eucaristia creada en Figma.
- Nota: los frames V2 y V3 documentados anteriormente no persisten en el archivo; la pagina contiene solo los 8 frames V1.
- Mejoras V1 aplicadas (2026-05-26):
  - Texto overflow corregido en `Volvemos en breve` y `Gracias por acompanarnos`: service detail width aumentado de 440 a 528px, subtitle height aumentado de 44 a 88px para texto de 2 lineas.
  - Safe area guides reducidos de 12% a 3% de opacidad (practicamente invisibles).
  - Video windows: stroke amber de 2px al 50% de opacidad anadido a los 3 overlays principales.
  - Etiqueta de area de camara actualizada de "AREA DE CAMARA / ALTAR" a "CAMARA EN VIVO" en los 3 overlays principales.
  - `Bienvenidos Eucaristia`: overflow del Parish name corregido (height 34 → 100), Ciudad Arce reposicionado a y=810 sin overlap.
- Screenshots validados para los 8 frames actuales.
- Auditoria de texto validada: `0` desbordes.
