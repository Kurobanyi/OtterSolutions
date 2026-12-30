<div align="center">
  <img src="public/img/ottersolutions.png" alt="OtterSolutions" width="144" height="144" />
  <h1>OtterSolutions</h1>
  <p><strong>Portal web oficial de OtterSolutions: aplicaciones de escritorio locales, educativas y de mantenimiento para Windows 10 / 11 (x64)</strong></p>
  <p>
    <a href="LICENSE"><img src="https://img.shields.io/badge/Licencia-MIT-success" alt="Licencia MIT" /></a>
    <img src="https://img.shields.io/badge/Cloudflare-Workers%20%2F%20Pages-F38020?logo=cloudflare&logoColor=white" alt="Cloudflare Workers / Pages" />
    <img src="https://img.shields.io/badge/CSP-Estricta%20(sin%20unsafe--inline)-0F766E" alt="CSP Estricta" />
    <img src="https://img.shields.io/badge/Telemetr%C3%ADa-0%25-4F46E5" alt="0% Telemetría" />
  </p>
</div>

---

## Suite de Aplicaciones

| Icono | Aplicación | Versión | Enfoque principal | Verificación y canales |
| :---: | :--- | :---: | :--- | :--- |
| <img src="public/img/otterhtml.png" alt="OtterHTML" width="52" /> | **[OtterHTML](https://github.com/Kurobanyi/OtterHTML)** | `v1.8.0` | Aprende HTML5, CSS3 y JavaScript con vista previa responsive real, exportación `.zip`, `Ctrl+K`, simulacro cronometrado, 8 retos DOM/JS, Inspector CSS y respaldo JSON. | Firma **Minisign (`.sig`)** + SHA-256 · [GitHub Releases](https://github.com/Kurobanyi/OtterHTML/releases) |
| <img src="public/img/otteroffice.png" alt="OtterOffice" width="52" /> | **[OtterOffice](https://github.com/Kurobanyi/OtterOffice)** | `v2.5.1` | Estudia Microsoft Office, Access y Power BI & Fabric con `Ctrl+K`, hoja 5×5, SQL/DAX, gráficos SVG con negativos, 930 retos diarios y diálogos nativos JSON. | Firma **Minisign (`.sig`)** + SHA-256 · [GitHub Releases](https://github.com/Kurobanyi/OtterOffice/releases) |
| <img src="public/img/otterswiss.png" alt="OtterSwiss" width="52" /> | **[OtterSwiss](https://github.com/Kurobanyi/OtterSwiss)** | `v8.2.0` | Optimización transaccional con rollback, extracción `.rar` paralela y cifrada (`-p`/`-hp`) con SIMD/AES, `Ctrl+K`, 10 idiomas, visor 3D y player GPU/RIFE 4.17 Lite + FSR Vulkan. | **SHA-256** en [GitHub Releases](https://github.com/Kurobanyi/OtterSwiss/releases) · **MSIX** en [Microsoft Store](https://apps.microsoft.com/detail/9pnftq64v3kx) |
| <img src="public/img/otterunrar.png" alt="OtterUnrar" width="52" /> | **[OtterUnrar](https://github.com/Kurobanyi/OtterUnrar)** | `v1.1.0` | Port en Rust puro de UnRAR 7.2.4 (solo lectura y descompresión RAR 1.4–7.0, sólidos, SFX y cifrado `-p`/`-hp`) con aceleración SIMD/AES para Windows, Linux y macOS. | **SHA-256 + `SHA256SUMS`** · [GitHub Releases](https://github.com/Kurobanyi/OtterUnrar/releases) (licencia UnRAR) |

---

## Características del Portal

- **HTML estático completo (funciona incluso sin JavaScript):** fichas de las 4 herramientas, tamaño exacto en bytes, hash **SHA-256 real**, páginas dedicadas (`/otterhtml/`, `/otteroffice/`, `/otterswiss/`, `/otterunrar/`), `releases.xml`, `sitemap.xml`, `llms.txt` y las **44 entradas de changelog** pre-renderizadas en `public/index.html`.
- **Hidratación progresiva y copia en 1 clic:** filtro por aplicación, buscador instantáneo de versiones/cambios, modal de historial por app, botones **Copiar SHA-256** y **Copiar comando PowerShell (`Get-FileHash`)**, y sincronización automática con GitHub Releases (`/api/releases`) que propaga los `digest` SHA-256 de todos los assets, `extraHashes` y enlaces a notas de versión.
- **Herramientas locales 100% client-side (`#verificar`):** verificador de integridad **SHA-256** con drag-and-drop vía **Web Crypto API** (`.exe`, `.zip`, `.tar.gz`, `.msix`, comparado contra todos los hashes oficiales e incluyendo enlace directo a las notas de versión en GitHub) y visor seguro de respaldos **JSON** de OtterHTML/OtterOffice (máximo 10 MB, sin subida de datos, renderizado seguro con `textContent`/`createElement` y botón para imprimir resumen).
- **10 idiomas (i18n local sin CDNs):** Español (`es`), English (`en`), Português (`pt`), Français (`fr`), Deutsch (`de`), Italiano (`it`), 日本語 (`ja`), 中文 (`zh`), Lietuvių (`lt`) e हिन्दी (`hi`), con persistencia en `localStorage` (`otter_solutions_lang_v1`), traducciones al inglés internacional (`public/data-en.js`) y fallback estático en español sin JavaScript.
- **3 temas con contraste accesible:** **Carmesí** (por defecto), **Claro** y **Oscuro**, con restauración sin parpadeo (`public/theme-init.js`) y logos PNG transparentes integrados sin marcos rígidos.
- **Seguridad endurecida ([`SECURITY.md`](SECURITY.md)) y CI (`.github/workflows/ci.yml`):**
  - **CSP estricta** (`script-src 'self'; style-src 'self'`) verificada automáticamente en CI sobre todos los archivos HTML generados.
  - Cabeceras `HSTS`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `COOP`, `CORP`, `Referrer-Policy` y `Permissions-Policy`.
  - Sin claves API, sin tokens, sin cookies y sin rastreadores.

---

## Estructura del Repositorio

```text
OtterSolutions/
├── public/
│   ├── index.html          # Portal estático pre-renderizado (4 fichas, hashes, Get-FileHash y 44 changelogs)
│   ├── otterhtml/          # Página dedicada de OtterHTML (generada por sync-releases.mjs)
│   ├── otteroffice/        # Página dedicada de OtterOffice (generada por sync-releases.mjs)
│   ├── otterswiss/         # Página dedicada de OtterSwiss (generada por sync-releases.mjs)
│   ├── otterunrar/         # Página dedicada de OtterUnrar (generada por sync-releases.mjs)
│   ├── releases.xml        # Feed RSS 2.0 determinista de lanzamientos oficiales
│   ├── sitemap.xml         # Mapa XML del sitio con fechas deterministas
│   ├── llms.txt            # Resumen estructurado para buscadores e IA
│   ├── styles.css          # Sistema visual adaptable y temas Carmesí / Claro / Oscuro
│   ├── theme-init.js       # Inicialización temprana del tema compatible con CSP estricta
│   ├── data.js             # Fuente de datos estructurada de las 4 herramientas (español)
│   ├── data-en.js          # Traducciones al inglés de descripciones, highlights, verificación y changelogs
│   ├── i18n.js             # Diccionario en 10 idiomas (ES, EN, PT, FR, DE, IT, JA, ZH, LT, HI)
│   ├── app.js              # Filtros, búsqueda, copia de SHA-256 / Get-FileHash, idioma, modal y /api/releases
│   ├── app-page.js         # Comportamiento ligero CSP-safe para páginas dedicadas
│   ├── tools.js            # Verificador SHA-256 (Web Crypto API) y visor local de respaldos JSON
│   ├── _headers            # Cabeceras HTTP de seguridad y caché para Cloudflare Pages
│   └── img/                # Logos oficiales en PNG transparente
├── scripts/
│   ├── sync-releases.mjs   # Sincronizador de index.html, páginas dedicadas, RSS y sitemap
│   └── validate-portal.mjs # Validador CI de paridad data/i18n, SHA-256, JSON-LD y CSP estricta
├── src/
│   └── worker.js           # Cloudflare Worker (activos estáticos + /api/health + /api/releases con caché)
├── functions/api/
│   └── releases.js         # Función equivalente para despliegues en Cloudflare Pages
├── wrangler.jsonc          # Configuración de despliegue para Cloudflare Workers
├── SECURITY.md             # Política de seguridad y cabeceras activas
└── LICENSE                 # Licencia MIT
```

---

## Despliegue en Cloudflare

### Opción A — Cloudflare Workers (configuración activa)
- **Build command:** *(vacío)*
- **Deploy command:** `npx wrangler deploy`

### Opción B — Cloudflare Pages
- **Framework preset:** `None`
- **Build command:** *(vacío)*
- **Build output directory:** `public`

---

## Licencia y Aviso de Marca

El código del portal se distribuye bajo licencia **[MIT](LICENSE)** (`OtterUnrar` se distribuye en su propio repositorio bajo licencia UnRAR de solo lectura y descompresión).

> **Aviso legal:** OtterSolutions, OtterHTML, OtterOffice, OtterSwiss y OtterUnrar son proyectos independientes de código abierto y **no están afiliados, patrocinados ni respaldados por Microsoft Corporation ni RARLAB**. Microsoft, Windows, Office, Access, Power BI, Microsoft Fabric y Microsoft Store son marcas comerciales de Microsoft Corporation.
