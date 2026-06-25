# OBS HTML Overlays

## Proposito

Probar una alternativa mas flexible que los overlays estaticos de Figma: overlays hechos en HTML, CSS y JavaScript para usarse como `Browser Source` en OBS.

Esta ruta permite:

- Cambiar textos sin exportar imagenes.
- Usar animaciones suaves.
- Crear lower thirds dinamicos.
- Mantener fondo transparente cuando se necesite.
- Reutilizar una misma plantilla con parametros en la URL.
- Preparar escenas para misa, adoracion, horarios, despacho y avisos.

## Ubicacion

- Carpeta: `docs/prototypes/obs-overlays/`
- Archivo principal: `docs/prototypes/obs-overlays/index.html`
- Estilos: `docs/prototypes/obs-overlays/overlay.css`
- Logica: `docs/prototypes/obs-overlays/overlay.js`

## Escenas Disponibles

Abrir en navegador o usar como Browser Source:

- Bienvenida:
  - `file:///C:/Parroquia%20Ciudad%20Arce/docs/prototypes/obs-overlays/index.html?scene=welcome`

- Adoracion:
  - `file:///C:/Parroquia%20Ciudad%20Arce/docs/prototypes/obs-overlays/index.html?scene=adoration`

- Horario de misas:
  - `file:///C:/Parroquia%20Ciudad%20Arce/docs/prototypes/obs-overlays/index.html?scene=schedule`

- Despacho parroquial:
  - `file:///C:/Parroquia%20Ciudad%20Arce/docs/prototypes/obs-overlays/index.html?scene=office`

- Lower third:
  - `file:///C:/Parroquia%20Ciudad%20Arce/docs/prototypes/obs-overlays/index.html?scene=lower-third`

## Lower Third Dinamico

Se puede cambiar nombre y rol desde la URL:

```text
file:///C:/Parroquia%20Ciudad%20Arce/docs/prototypes/obs-overlays/index.html?scene=lower-third&role=Celebrante&name=Pbro.%20Nombre%20Apellido
```

## Configuracion Recomendada en OBS

- Source type: `Browser`
- Width: `1920`
- Height: `1080`
- FPS: `30`
- Local file: activar si se selecciona el archivo manualmente.
- Custom CSS: dejar vacio al inicio.
- Shutdown source when not visible: recomendado para escenas pesadas.
- Refresh browser when scene becomes active: recomendado durante pruebas.

## Direccion Visual

- La escena `welcome` fue redirigida hacia una linea mas parecida a la referencia nueva: fondo blanco limpio, imagen devocional grande a la izquierda, titular negro de alto impacto, punto rojo live, badges de YouTube/Facebook/LIVE, logo parroquial y ondas azules inferiores.
- Se agrego foto de la parroquia como fondo ambiental con efecto blanco/transparente:
  - `docs/prototypes/obs-overlays/assets/parroquia-bg.png`
- Se agrego logo real de la parroquia:
  - `docs/prototypes/obs-overlays/assets/logo-parroquia.png`
- Se agregaron badges reales para plataformas live:
  - `docs/prototypes/obs-overlays/assets/badge-youtube.jpg`
  - `docs/prototypes/obs-overlays/assets/badge-facebook-live.png`
- Se generaron versiones limpias con transparencia real para usar en OBS:
  - `docs/prototypes/obs-overlays/assets/badge-youtube-transparent.png`
  - `docs/prototypes/obs-overlays/assets/badge-facebook-live-transparent.png`
- Azul, celeste y blanco como base.
- Amber como acento liturgico secundario.
- La escena `welcome` ya usa una imagen real de Maria ubicada en `docs/prototypes/obs-overlays/assets/maria-inmaculada.png`.
- Se genero una version con transparencia real:
  - `docs/prototypes/obs-overlays/assets/maria-inmaculada-transparent.png`
- Nota tecnica: la imagen recibida no trae transparencia real; el patron cuadriculado viene incorporado en el PNG. Como el overlay usa fondo blanco, funciona para prototipo, pero conviene limpiar el fondo para produccion.
- Nota tecnica: el logo recibido tambien trae el patron cuadriculado incorporado. Se usa con `mix-blend-mode: multiply` para integrarlo sobre blanco en el prototipo.
- Nota tecnica: los badges originales conservan fondos blanco/cuadriculado; el overlay ya usa las versiones transparentes generadas para YouTube y Facebook Live.

## Proxima Mejora

- Sustituir fondos simulados por fotos reales de la parroquia.
- Revisar manualmente el recorte de `maria-inmaculada-transparent.png` y, si se desea, refinar bordes para produccion.
- Limpiar fondo del logo o conseguir version oficial con transparencia real.
- Separar cada escena en su propio archivo si OBS rinde mejor asi.
- Agregar archivo `config.json` para editar horarios, telefonos y nombres sin tocar HTML.
- Agregar reloj o cuenta regresiva opcional.
- Crear version transparente para lower thirds y avisos sobre camara en vivo.
