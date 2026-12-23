<div align="center">
  <img src="public/img/ottersolutions.png" alt="OtterSolutions" width="140" height="140" />
  <h1>OtterSolutions</h1>
  <p><strong>Portal web oficial de la suite OtterSolutions (OtterHTML, OtterOffice y OtterSwiss)</strong></p>
</div>

- Fichas, versiones, tamaños y **SHA-256 reales** de cada instalador.
- Changelogs en **HTML estático** (visibles incluso sin JavaScript).
- 3 temas visuales: **Carmesí** (por defecto), **Claro** y **Oscuro**.
- Privacidad, licencias de terceros y aviso de no afiliación con Microsoft.
- **Sin secretos, sin claves API y sin rastreo.**

## Despliegue en Cloudflare (Workers o Pages)

- **Cloudflare Workers** (usando `wrangler.jsonc` y `src/worker.js`):
  - **Build command:** *(vacío)*
  - **Deploy command:** `npx wrangler deploy`
- **Cloudflare Pages**:
  - **Framework preset:** `None`
  - **Build command:** *(vacío)*
  - **Build output directory:** `public`

Incluye:
- `public/_headers` y `src/worker.js` con cabeceras de seguridad y **CSP estricta** (`script-src 'self'`, `style-src 'self'`, `X-Frame-Options: DENY`, `HSTS`, `nosniff`, `COOP`, `CORP`).
- `src/worker.js` y `functions/api/releases.js` para consultar la API pública de GitHub Releases con caché en el borde de **10 minutos** (sin tokens ni variables de entorno).

## Estructura

- `public/index.html` — Portal estático completo.
- `public/styles.css` — Estilos y temas (Carmesí, Claro, Oscuro).
- `public/theme-init.js` — Restauración temprana del tema sin scripts inline.
- `public/data.js` — Metadatos y changelogs de la suite.
- `public/app.js` — Filtros, búsqueda, cambio de tema, modal de changelog y validación segura de URLs.
- `public/img/` — Logos transparentes oficiales de la suite.
- `public/_headers` — Cabeceras HTTP de seguridad y caché para Cloudflare Pages.
- `wrangler.jsonc` y `src/worker.js` — Configuración y Worker para Cloudflare Workers.
- `functions/api/releases.js` — Endpoint público `/api/releases` con caché en Cloudflare Pages.

## Licencia y Aviso Legal

Distribuido bajo licencia **MIT** (`LICENSE`).

> OtterSolutions, OtterHTML, OtterOffice y OtterSwiss son proyectos independientes y **no están afiliados, patrocinados ni respaldados por Microsoft Corporation**. Microsoft, Windows, Office, Access, Power BI, Microsoft Fabric y Microsoft Store son marcas comerciales de Microsoft Corporation.
