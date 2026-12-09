# Arquitectura · Lektora

El proyecto sigue **Screaming Architecture** en `src/`: cada funcionalidad del dominio tiene su propia carpeta vertical con modelo (`*.model.ts`), acceso a datos (`*.repository.ts`), rutas (`*.routes.ts`) y vista (`*.view.ts`), sin carpetas técnicas globales (`controllers`, `models`, `services`).

## Estructura de `src/`

- `src/app/` — Ensamblaje del servidor Express (`create-app.ts`), arranque (`server.ts`) y cliente web (`web/`).
- `src/shared/` — Infraestructura reutilizable: pool PostgreSQL (`db.ts`), configuración (`config.ts`), logger (`logger.ts`), estructuras de datos y algoritmos.
- `src/books/` — Catálogo y búsqueda de libros (entidad principal).
- `src/shelves/` — Clasificación por estanterías (`to_read`, `reading`, `read`, `abandoned`).
- `src/progress/` — Seguimiento de páginas leídas y porcentaje de avance.
- `src/reviews/` — Reseñas y calificaciones de 1 a 5 estrellas.
- `src/lists/` — Listas personalizadas de lectura (relación N:M con libros).
- `src/stats/` — Resumen y métricas de lectura acumulada.