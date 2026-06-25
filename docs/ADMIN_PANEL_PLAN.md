# Admin Panel Plan

## Objetivo

Crear un panel administrativo claro y seguro para que el equipo parroquial pueda mantener contenido actualizado sin tocar codigo.

## Tecnologia

- Laravel.
- Filament Admin.
- Roles basicos al inicio.

## Usuarios Iniciales

- Super admin.
- Administrador de contenido.
- Editor de comunicaciones.
- Responsable pastoral limitado, en fase posterior.

## Modulos MVP

- Eventos.
- Noticias/comunicados.
- Sectores.
- Ermitas.
- Grupos y ministerios.
- Programacion de radio.
- Media assets.
- Contenido destacado de home.
- Datos generales de contacto.

## Campos Comunes

- Titulo o nombre.
- Slug.
- Descripcion.
- Imagen destacada.
- Estado: draft, published, archived.
- Fecha de publicacion.
- Orden o destacado cuando aplique.

## Reglas de Administracion

- Nada sensible se publica automaticamente.
- Las peticiones de oracion requieren revision.
- Las imagenes deben incluir alt text.
- Los eventos deben tener fecha, hora y lugar.
- Los slugs deben ser unicos.
- El contenido destacado debe poder cambiarse sin despliegue.

## Fases

### Fase 1

CRUDs basicos y administracion de contenido publico.

### Fase 2

Peticiones, galerias, formacion y recursos.

### Fase 3

Roles avanzados, flujos editoriales, analytics y notificaciones.

## Criterios de Exito

- Un editor puede crear y publicar un evento en menos de cinco minutos.
- Un sector puede actualizar datos principales sin soporte tecnico.
- El home puede destacar eventos, noticias o radio desde el admin.
- El panel evita publicar informacion incompleta.
