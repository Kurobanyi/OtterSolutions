# Changelog

Todos los cambios notables del portal **OtterSolutions** (`ottersolutions.org`) se documentan en este archivo.

## [Sin publicar]

### Agregado
- **Sincronización con los lanzamientos actuales (4 herramientas · 44 versiones):** actualizados **OtterOffice `v2.5.1`**, **OtterSwiss `v8.2.0`** (`v8.1.0`–`v8.2.0`) y **OtterUnrar `v1.1.0`** con tamaños reales en bytes, hashes SHA-256 oficiales, changelogs ES/EN, traducciones en los 10 idiomas (`public/i18n.js`), logo transparente dedicado (`public/img/otterunrar.png`), páginas dedicadas (`/otterhtml/`, `/otteroffice/`, `/otterswiss/`, `/otterunrar/`), `releases.xml`, `sitemap.xml` y `llms.txt`.
- **Soporte completo de `OtterUnrar` en API, generador y CI (`src/worker.js`, `functions/api/releases.js`, `scripts/sync-releases.mjs`, `.github/workflows/ci.yml`):** añadido `"OtterUnrar"` a `REPOS`, selección de paquetes `Windows-X64.tar.gz` cuando no existe `.exe`, inclusión de `/otterunrar/` en `sitemap.xml` y menús de cabecera/pie, metadatos JSON-LD exactos (`UtilitiesApplication`, `operatingSystem` y `license`) y workflow de validación continua en GitHub Actions (sintaxis JS, paridad `data.js`/`data-en.js`, hashes SHA-256 y cumplimiento estricto de CSP sin scripts/estilos inline).
- **OtterSwiss `v8.0.1`:** actualizado OtterSwiss con el registro del menú contextual para `.rar` y demás formatos desde el instalador, tamaños y hashes SHA-256 oficiales, regenerando `/otterswiss/`, `releases.xml` y `sitemap.xml`.
- **OtterSwiss `v8.0.0` y nuevo producto `OtterUnrar v1.0.0`:** actualizado OtterSwiss con extracción nativa `.rar` vía OtterUnrar (reutilizando la ventana de `.zip`) y agregado `OtterUnrar` al catálogo (`public/data.js`, `public/data-en.js`), página dedicada (`/otterunrar/`), `releases.xml` y `sitemap.xml`.
- **Sincronización con los nuevos lanzamientos de la suite (35 versiones totales):** publicados **OtterHTML `v1.8.0`**, **OtterOffice `v2.5.0`** y **OtterSwiss `v7.9.0`** con tamaños reales, hashes SHA-256 (instaladores, portables y paquetes Store), changelogs ES/EN, páginas dedicadas (`/otterhtml/`, `/otteroffice/`, `/otterswiss/`), feed RSS (`/releases.xml`), `sitemap.xml` y `llms.txt`.
- **Páginas dedicadas por aplicación (`/otterhtml/`, `/otteroffice/`, `/otterswiss/`), feed RSS (`/releases.xml`), sección `#solucion-problemas` y sincronización en CI (`scripts/sync-releases.mjs`, `.github/workflows/sync-releases.yml`).**

### Corregido
- **Hidratación inicial en español y fichas de `OtterUnrar` (`public/app.js`, `public/index.html`, `public/i18n.js`):** `init()` ahora renderiza `release-index-list`, `apps-list` y `changelog-list` desde `public/data.js` también en español; ocultada la insignia `Store · Pronto` y la nota de SmartScreen en paquetes no `.exe` (`storeStatus: "none"`), mostrada la licencia propia de `OtterUnrar` y añadida su pestaña de filtro en `#changelog-tabs`.
- **Generación determinista de `public/releases.xml` y `public/sitemap.xml` (`scripts/sync-releases.mjs`):** `lastBuildDate` y `lastmod` ahora usan la fecha del lanzamiento más reciente (`getLatestReleaseDate`) en lugar de la fecha/hora actual, evitando commits diarios sin cambios reales.
- **Desbordamiento horizontal en 375 px (`public/styles.css`, `scripts/sync-releases.mjs`):** habilitado `flex-wrap: wrap` en `.site-nav`, añadidas clases `.nav-link` y reglas de layout/envolvimiento (`grid-template-columns: minmax(0, 1fr)`, `overflow-wrap: anywhere`) para `.timeline-item`, `.timeline-changes`, `.spec-table` y botones en móvil, manteniendo CSP estricta (cero scripts y estilos inline).
