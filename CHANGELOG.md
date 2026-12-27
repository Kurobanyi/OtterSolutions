# Changelog

Todos los cambios notables del portal **OtterSolutions** (`ottersolutions.org`) se documentan en este archivo.

## [Sin publicar]

### Agregado
- **Páginas dedicadas por aplicación (`/otterhtml/`, `/otteroffice/`, `/otterswiss/`), feed RSS (`/releases.xml`), sección `#solucion-problemas` y sincronización en CI (`scripts/sync-releases.mjs`, `.github/workflows/sync-releases.yml`).**

### Corregido
- **Generación determinista de `public/releases.xml` y `public/sitemap.xml` (`scripts/sync-releases.mjs`):** `lastBuildDate` y `lastmod` ahora usan la fecha del lanzamiento más reciente (`getLatestReleaseDate`) en lugar de la fecha/hora actual, evitando commits diarios sin cambios reales.
- **Desbordamiento horizontal en 375 px (`public/styles.css`, `scripts/sync-releases.mjs`):** habilitado `flex-wrap: wrap` en `.site-nav`, añadidas clases `.nav-link` y reglas de layout/envolvimiento (`grid-template-columns: minmax(0, 1fr)`, `overflow-wrap: anywhere`) para `.timeline-item`, `.timeline-changes`, `.spec-table` y botones en móvil, manteniendo CSP estricta (cero scripts y estilos inline).
