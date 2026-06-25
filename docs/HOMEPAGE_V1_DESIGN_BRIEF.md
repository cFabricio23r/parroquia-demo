# Homepage V1 Design Brief

## Objetivo

Crear una homepage nueva desde cero que funcione como la pantalla ancla del ecosistema digital parroquial. Esta version reemplaza el rumbo visual anterior y debe sentirse mas editorial, institucional, catolica, moderna y comunitaria, sin depender de un UI kit generico.

## Direccion Visual

La homepage debe partir de la identidad azul/celeste/blanco de la parroquia, usando la silueta de iglesia como lenguaje propio. El resultado debe sentirse como una parroquia viva y organizada, no como una plantilla SaaS ni como un wireframe decorado.

### Sensacion Buscada

- Institucional, pero cercana.
- Catolica, sin exceso ornamental.
- Moderna, sin parecer startup.
- Comunitaria, con contenido humano y pastoral.
- Mobile-first, clara y rapida.
- Administrable, con secciones que luego puedan venir del CMS.

## Concepto

**Una portada pastoral con centro comunitario.**

La homepage debe abrir con un hero fuerte que combine:

- Nombre publico de la parroquia.
- Frase guia.
- Acciones inmediatas para el feligres.
- Imagen o silueta parroquial.
- Proximo evento destacado.
- Radio en vivo como presencia permanente.

El hero no debe ser un bloque vacio con texto enorme. Debe tener utilidad desde el primer viewport.

## Estructura Desktop

Frame recomendado: `1440 x variable`, contenido maximo `1180-1220px`.

### 1. Top Bar Institucional

Altura: 40px.

Contenido:

- Texto breve: `Ciudad Arce, La Libertad, El Salvador`
- Links secundarios: Facebook, YouTube, WhatsApp.
- CTA pequeno: `Escuchar radio`

Tratamiento:

- Fondo Navy `#051733`.
- Texto blanco con opacidad 85%.
- Amber solo para un pequeno indicador `En vivo`.

### 2. Header Principal

Altura: 88px.

Contenido:

- Logo + nombre: `Inmaculada Concepcion de Maria`
- Nav: Inicio, Horarios, Sectores, Grupos, Radio, Eventos, Contacto.
- Boton primario: `Ver horarios`

Tratamiento:

- Fondo blanco.
- Borde inferior `#D9E7F5`.
- Header limpio, con mucho aire.
- Logo visible pero no enorme.

### 3. Hero

Altura desktop sugerida: 640-720px.

Layout:

- Columna izquierda: contenido principal.
- Columna derecha: composicion visual con silueta/imagen de iglesia, evento destacado y mini player de radio.

Contenido izquierdo:

- Eyebrow: `Parroquia de Ciudad Arce`
- H1: `Inmaculada Concepcion de Maria`
- Subcopy: `Una parroquia viva, una comunidad en mision. Encuentra horarios, eventos, sectores, grupos, radio y avisos oficiales en un solo lugar.`
- Acciones:
  - Primaria: `Ver horarios de misa`
  - Secundaria: `Conocer sectores`
- Accesos rapidos:
  - Radio en vivo
  - Eventos
  - Grupos
  - Contacto

Contenido derecho:

- Tarjeta principal visual con fondo Soft Blue y silueta de iglesia inspirada en el logo.
- Card flotante de evento:
  - `Proximo evento`
  - `Vigilia de Pentecostes`
  - `Sabado 24 de mayo - 6:00 p.m.`
  - `Ermita Las Cruces`
- Card compacta de radio:
  - Estado `En vivo`
  - Nombre `Radio parroquial`
  - Boton circular play.

Tratamiento:

- Fondo general con gradiente muy sutil de `#F4FBFF` a blanco.
- No usar globos, manchas decorativas ni fondos morados.
- Usar lineas suaves o silueta arquitectonica como identidad.
- Titular grande, pero no exagerado.

### 4. Bloque de Accesos Pastorales

Grid de 4 tarjetas:

- Horarios de misa.
- Radio parroquial.
- Agenda de eventos.
- Sectores y ermitas.

Cada tarjeta debe tener:

- Icono simple.
- Titulo claro.
- Texto de una linea.
- Flecha o accion.

Objetivo: resolver necesidades frecuentes en segundos.

### 5. Seccion Agenda

Titulo: `Proximas actividades`

Layout:

- Izquierda: lista de 3 eventos proximos.
- Derecha: card destacada del evento principal.

Eventos de ejemplo:

- Vigilia de Pentecostes.
- Hora Santa comunitaria.
- Reunion de servidores.

Cada evento:

- Fecha visual.
- Tipo.
- Titulo.
- Lugar.
- Hora.

### 6. Seccion Sectores y Ermitas

Titulo: `Sectores y ermitas`

Copy: `La vida parroquial tambien se vive en cada comunidad. Encuentra tu sector, horarios, responsables y actividades.`

Layout:

- Card destacada: `Sector #8 - Ermita Las Cruces`.
- Tres cards secundarias preparadas para otros sectores.
- CTA: `Ver directorio de sectores`.

Tratamiento:

- Fondo Soft `#F4FBFF`.
- Cards blancas con borde azul suave.
- Usar un detalle superior celeste inspirado en vitrales/arquitectura, pero simple.

### 7. Seccion Radio

Titulo: `Radio parroquial`

Layout:

- Player amplio con estado en vivo.
- Programacion de hoy.
- CTA para saludos/peticiones.

Contenido:

- `Evangelio del dia`
- `Una voz desde mi sector`
- `Hora de alabanza`

Tratamiento:

- Fondo Navy 2.
- Texto blanco.
- Acents Sky y Amber.
- El player debe sentirse propio, no como widget incrustado.

### 8. Grupos y Ministerios

Titulo: `Integrate a la vida parroquial`

Grid de cards:

- Encuentros Conyugales.
- Renovacion Carismatica.
- Pastoral Juvenil.
- Catequesis.

Cada card:

- Tipo.
- Nombre.
- Descripcion corta.
- Horario/lugar.
- CTA `Como integrarme`.

### 9. Noticias y Formacion

Layout:

- Columna de noticias/comunicados.
- Columna de formacion catolica.

Contenido ejemplo:

- Aviso parroquial.
- Reflexion semanal.
- Recurso para comunidades.

Objetivo: abrir camino a contenido pastoral sin saturar la primera version.

### 10. Multimedia / YouTube

Titulo: `Transmisiones y multimedia`

Layout:

- Video destacado grande.
- Lista de videos secundarios.
- CTA a YouTube.

### 11. Contacto y Ubicacion

Fondo claro.

Contenido:

- Direccion.
- WhatsApp.
- Redes oficiales.
- Mapa o placeholder de mapa.
- CTA `Contactar parroquia`.

### 12. Footer

Footer institucional en Navy.

Contenido:

- Logo/nombre.
- Frase guia.
- Links principales.
- Redes.
- Contacto.
- Credito discreto.

## Estructura Mobile

Prioridad en mobile:

1. Header compacto.
2. Hero con H1, frase y botones.
3. Accesos rapidos en grid 2x2.
4. Mini radio player sticky o cercano al hero.
5. Proximo evento.
6. Horarios.
7. Sectores.
8. Grupos.
9. Contacto.

No esconder lo importante debajo de secciones largas. La homepage mobile debe servir como tablero de acceso.

## Copy Base

### Hero

**Eyebrow:** Parroquia de Ciudad Arce  
**H1:** Inmaculada Concepcion de Maria  
**Subcopy:** Una parroquia viva, una comunidad en mision. Encuentra horarios, eventos, sectores, grupos, radio y avisos oficiales en un solo lugar.  
**CTA primario:** Ver horarios de misa  
**CTA secundario:** Conocer sectores

### Accesos Rapidos

- Horarios de misa: `Consulta celebraciones y sacramentos.`
- Radio parroquial: `Escucha reflexiones, musica y avisos.`
- Eventos: `Participa en la agenda parroquial.`
- Sectores: `Encuentra tu ermita y comunidad.`

## Componentes que Nacen de Esta Homepage

- Public Top Bar.
- Public Header.
- Hero pastoral.
- Quick Access Card.
- Event Card.
- Featured Event Card.
- Sector Card.
- Radio Player.
- Program Schedule Row.
- Ministry Card.
- Content Card.
- YouTube Preview Card.
- Contact Card.
- Footer.

## Criterios de Calidad

- Debe verse terminada, no como wireframe.
- Debe tener suficiente contenido realista para evaluar jerarquia.
- Debe usar la identidad parroquial como lenguaje propio.
- Debe funcionar visualmente en desktop y mobile.
- Debe evitar UI kit generico.
- Debe dejar claro que esto es un ecosistema: web, radio, sectores, grupos, eventos, redes y futura app.

## Proxima Accion en Figma

Cuando Figma este disponible:

1. Confirmar metadata del archivo.
2. Crear o limpiar pagina `04 - Web Homepage`.
3. Crear frame `Homepage V1 - Desktop`.
4. Crear frame `Homepage V1 - Mobile`.
5. Crear secciones principales con auto-layout.
6. Validar con screenshot.
7. Actualizar `00 - Project Hub`, `01 - Brand & Foundations` y `02 - Component Library` solo con decisiones nacidas de esta homepage.
