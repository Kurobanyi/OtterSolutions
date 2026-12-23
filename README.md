# OtterSolutions

Portal web oficial de la suite **OtterSolutions** (**OtterHTML**, **OtterOffice** y **OtterSwiss**).

- Fichas, versiones, tamaños y **SHA-256 reales** de cada instalador.
- Changelogs en **HTML estático** (visibles incluso sin JavaScript).
- 3 temas visuales: **Carmesí** (por defecto), **Claro** y **Oscuro**.
- Privacidad, licencias de terceros y aviso de no afiliación con Microsoft.
- **Sin secretos, sin claves API y sin rastreo.**

## Despliegue en Cloudflare Pages

1. Conecta este repositorio en **Cloudflare → Workers & Pages → Create → Pages → Connect to Git**.
2. Configuración de compilación:
   - **Framework preset:** `None`
   - **Build command:** *(vacío)*
   - **Build output directory:** `public`
3. Haz clic en **Save and Deploy**.

Incluye:
- `public/_headers` con cabeceras de seguridad y **CSP estricta** (`script-src 'self'`, `style-src 'self'`, `X-Frame-Options: DENY`, `HSTS`, `nosniff`, `COOP`, `CORP`).
- `functions/api/releases.js` para consultar la API pública de GitHub Releases con caché en el borde de **10 minutos** (no requiere tokens ni variables de entorno).

## Estructura

- `public/index.html` — Portal estático completo.
- `public/styles.css` — Estilos y temas (Carmesí, Claro, Oscuro).
- `public/theme-init.js` — Restauración temprana del tema sin scripts inline.
- `public/data.js` — Metadatos y changelogs de la suite.
- `public/app.js` — Filtros, búsqueda, cambio de tema, modal de changelog y validación segura de URLs.
- `public/_headers` — Cabeceras HTTP de seguridad y caché para Cloudflare Pages.
- `functions/api/releases.js` — Endpoint público `/api/releases` con caché en Cloudflare.

## Licencia

MIT (`LICENSE`).

> OtterSolutions, OtterHTML, OtterOffice y OtterSwiss son proyectos independientes y no están afiliados, patrocinados ni respaldados por Microsoft Corporation.
