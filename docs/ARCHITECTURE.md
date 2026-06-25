# Architecture

## Stack Recomendado

### Web

- Next.js.
- TypeScript.
- Tailwind CSS.
- Rendering hibrido: paginas publicas estaticas/ISR cuando sea posible y contenido dinamico donde aplique.

### Backend y Admin

- Laravel.
- Filament Admin.
- API REST inicial, preparada para consumo web y mobile.

### Base de Datos

- PostgreSQL recomendado por consistencia, busqueda y crecimiento.
- MySQL es viable si el hosting final lo favorece.

### Mobile

- React Native.
- Expo.
- Expo Notifications en fase posterior.

## Dominios

- Content.
- Events.
- Sectors.
- Groups.
- Radio.
- Media.
- Prayer Requests.
- Users / Admin.
- Notifications.

## Diagrama Inicial

```mermaid
flowchart LR
  Web["Web publica Next.js"] --> API["Laravel API"]
  Admin["Filament Admin"] --> DB["PostgreSQL"]
  API --> DB
  Mobile["App movil Expo"] --> API
  API --> Storage["Storage de imagenes"]
  Web --> Radio["Radio streaming"]
  Mobile --> Radio
  Web --> YouTube["YouTube / embeds"]
  Web --> Maps["Google Maps"]
```

## Principios Tecnicos

- El admin es la fuente principal de contenido editable.
- La web y la app consumen el mismo modelo de datos.
- Cada entidad publica debe tener `slug`, estado de publicacion y campos SEO basicos.
- Las imagenes deben gestionarse como media assets con alt text.
- Las integraciones externas deben quedar encapsuladas para poder cambiarlas.
- El MVP debe ser simple, pero no improvisado.

## Contratos Iniciales de API

- `GET /api/home` contenido destacado.
- `GET /api/events` listado de eventos publicados.
- `GET /api/events/{slug}` detalle de evento.
- `GET /api/sectors` listado de sectores.
- `GET /api/sectors/{slug}` detalle de sector.
- `GET /api/groups` listado de grupos.
- `GET /api/groups/{slug}` detalle de grupo.
- `GET /api/radio` estado de radio, stream y programacion.
- `GET /api/news` noticias publicadas.
- `POST /api/contact` contacto general.

## Riesgos y Mitigaciones

- Contenido desactualizado: usar admin simple, responsables claros y estados de publicacion.
- Crecimiento desordenado: mantener dominios y taxonomias desde el inicio.
- Imagenes pesadas: definir compresion, formatos modernos y tamanos recomendados.
- Datos sensibles: tratar peticiones de oracion y contactos como privados por defecto.
