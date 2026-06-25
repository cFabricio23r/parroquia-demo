# Radio Plan

## Relacion con Transmisiones en Vivo

La radio parroquial y las transmisiones en vivo deben compartir identidad visual y tono pastoral. Para esto se creo el plan de overlays en:

- `docs/STREAMING_OVERLAYS_PLAN.md`
- Figma: `13 — Streaming Overlays`

Estos assets pueden apoyar programas de radio transmitidos por Facebook Live o YouTube, especialmente reflexiones, entrevistas, saludos, programas juveniles, testimonios y eventos especiales.

## Rol de la Radio

La radio parroquial sera un canal de evangelizacion digital y cercania comunitaria. Debe integrarse con la web y la app movil para que cualquier feligres pueda escuchar en vivo, revisar programacion y participar con saludos o peticiones.

## MVP de Radio

- Player en vivo con URL configurable.
- Estado visual: en vivo, fuera de aire o programacion.
- Programacion semanal administrable.
- Programas destacados.
- Bloque de avisos parroquiales.
- CTA para enviar saludo o peticion.

## Programas Sugeridos

- Evangelio del dia.
- Una voz desde mi sector.
- Jovenes con fe.
- Matrimonios con proposito.
- Hora de alabanza.
- Testimonios que edifican.
- Avisos parroquiales.

## Modelo de Contenido

- Programa: titulo, descripcion, conductor, dia, hora, imagen, estado.
- Episodio: programa, titulo, descripcion, audio URL, fecha de publicacion.
- Aviso radial: titulo, descripcion, fecha, prioridad.

## Fases

### Fase 1

- Player en web.
- Programacion semanal.
- Programas de ejemplo.

### Fase 2

- Programas grabados.
- Saludos y peticiones moderadas.
- Archivo de reflexiones.

### Fase 3

- Player en app movil.
- Notificaciones de programas.
- Segmentacion por intereses pastorales.

## Consideraciones Tecnicas

- El streaming debe iniciar como URL administrable.
- La web no debe depender de una integracion compleja para reproducir.
- Si el proveedor cambia, solo debe actualizarse la configuracion.
- Los audios grabados pueden iniciar como enlaces externos antes de tener storage propio.
