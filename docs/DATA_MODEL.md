# Data Model

## Convenciones

- Todas las entidades publicas usan `id`, `slug`, `status`, `published_at`, `created_at`, `updated_at`.
- Estados sugeridos: `draft`, `published`, `archived`.
- Los campos de contacto personal deben ser opcionales y protegidos.
- Las relaciones deben permitir crecer sin obligar a capturar todo desde el inicio.

## Entidades Principales

### Sector

- `id`
- `name`
- `slug`
- `number`
- `description`
- `history`
- `chapel_name`
- `responsible_name`
- `assistants`
- `address`
- `latitude`
- `longitude`
- `phone`
- `whatsapp`
- `social_links`
- `cover_image_id`
- `is_featured`
- `status`
- `published_at`

### Chapel / Ermita

- `id`
- `sector_id`
- `name`
- `slug`
- `description`
- `patron_or_dedication`
- `address`
- `latitude`
- `longitude`
- `mass_schedule`
- `cover_image_id`
- `status`

### Group / Ministry

- `id`
- `name`
- `slug`
- `type`
- `description`
- `coordinator_name`
- `meeting_day`
- `meeting_time`
- `meeting_place`
- `how_to_join`
- `contact_phone`
- `contact_whatsapp`
- `cover_image_id`
- `is_featured`
- `status`
- `published_at`

### Event

- `id`
- `title`
- `slug`
- `description`
- `event_type`
- `starts_at`
- `ends_at`
- `location_name`
- `sector_id`
- `group_id`
- `cover_image_id`
- `is_featured`
- `status`
- `published_at`

### News / Communique

- `id`
- `title`
- `slug`
- `excerpt`
- `body`
- `category`
- `cover_image_id`
- `is_featured`
- `status`
- `published_at`

### Formation Content

- `id`
- `title`
- `slug`
- `excerpt`
- `body`
- `category`
- `audience`
- `cover_image_id`
- `resource_file_id`
- `status`
- `published_at`

### Radio Program

- `id`
- `title`
- `slug`
- `description`
- `host_name`
- `day_of_week`
- `starts_at`
- `ends_at`
- `cover_image_id`
- `is_active`

### Radio Episode

- `id`
- `radio_program_id`
- `title`
- `slug`
- `description`
- `audio_url`
- `published_at`

### Prayer Request

- `id`
- `name`
- `contact`
- `message`
- `intention_type`
- `status`
- `allow_public_mention`
- `reviewed_by`
- `reviewed_at`
- `created_at`

### Media Asset

- `id`
- `file_path`
- `file_type`
- `mime_type`
- `alt_text`
- `caption`
- `credit`
- `uploaded_by`
- `created_at`

### Admin User

- `id`
- `name`
- `email`
- `password`
- `role`
- `is_active`
- `last_login_at`

## Relaciones

- Un sector puede tener una o varias ermitas.
- Un sector puede tener muchos eventos.
- Un grupo puede tener muchos eventos.
- Un programa de radio puede tener muchos episodios.
- Eventos, sectores, grupos, noticias y formacion pueden tener imagen destacada.
- Peticiones de oracion son privadas por defecto y solo visibles para administradores autorizados.

## Taxonomias Iniciales

- Tipos de evento: misa, vigilia, hora santa, jornada, reunion, novena, retiro, sector, grupo, patronal.
- Tipos de grupo: pastoral, ministerio, comunidad, servicio, formacion.
- Categorias de noticia: aviso, comunicado, celebracion, pastoral, emergencia.
- Audiencias de formacion: todos, jovenes, matrimonios, servidores, comunidades, catequesis.
