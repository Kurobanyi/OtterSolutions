# Changelog

Todos los cambios notables del portal **OtterSolutions** (`ottersolutions.org`) se documentan en este archivo.

## [Sin publicar]

### Agregado
- **OtterSwiss `v8.0.1`:** actualizado OtterSwiss con el registro del menú contextual para `.rar` y demás formatos desde el instalador, tamaños y hashes SHA-256 oficiales, regenerando `/otterswiss/`, `releases.xml` y `sitemap.xml`.
- **OtterSwiss `v8.0.0` y nuevo producto `OtterUnrar v1.0.0`:** actualizado OtterSwiss con extracción nativa `.rar` vía OtterUnrar (reutilizando la ventana de `.zip`) y agregado `OtterUnrar` al catálogo (`public/data.js`, `public/data-en.js`), página dedicada (`/otterunrar/`), `releases.xml` y `sitemap.xml`.
- **Sincronización con los nuevos lanzamientos de la suite (35 versiones totales):** publicados **OtterHTML `v1.8.0`**, **OtterOffice `v2.5.0`** y **OtterSwiss `v7.9.0`** con tamaños reales, hashes SHA-256 (instaladores, portables y paquetes Store), changelogs ES/EN, páginas dedicadas (`/otterhtml/`, `/otteroffice/`, `/otterswiss/`), feed RSS (`/releases.xml`), `sitemap.xml` y `llms.txt`.
- **Páginas dedicadas por aplicación (`/otterhtml/`, `/otteroffice/`, `/otterswiss/`), feed RSS (`/releases.xml`), sección `#solucion-problemas` y sincronización en CI (`scripts/sync-releases.mjs`, `.github/workflows/sync-releases.yml`).**

### Corregido
- **Generación determinista de `public/releases.xml` y `public/sitemap.xml` (`scripts/sync-releases.mjs`):** `lastBuildDate` y `lastmod` ahora usan la fecha del lanzamiento más reciente (`getLatestReleaseDate`) en lugar de la fecha/hora actual, evitando commits diarios sin cambios reales.
- **Desbordamiento horizontal en 375 px (`public/styles.css`, `scripts/sync-releases.mjs`):** habilitado `flex-wrap: wrap` en `.site-nav`, añadidas clases `.nav-link` y reglas de layout/envolvimiento (`grid-template-columns: minmax(0, 1fr)`, `overflow-wrap: anywhere`) para `.timeline-item`, `.timeline-changes`, `.spec-table` y botones en móvil, manteniendo CSP estricta (cero scripts y estilos inline).
