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
| <img src="public/img/otterhtml.png" alt="OtterHTML" width="52" /> | **[OtterHTML](https://github.com/Kurobanyi/OtterHTML)** | `v1.6.0` | Aprende HTML5, CSS3 y JavaScript con simulacro cronometrado, 5 retos DOM, 4 plantillas, linter a11y, notas/marcadores y respaldo JSON. | Firma **Minisign (`.sig`)** + SHA-256 · [GitHub Releases](https://github.com/Kurobanyi/OtterHTML/releases) |
| <img src="public/img/otteroffice.png" alt="OtterOffice" width="52" /> | **[OtterOffice](https://github.com/Kurobanyi/OtterOffice)** | `v2.3.0` | Estudia Microsoft Office, Access y Power BI & Fabric con simulacro por área, laboratorio offline Excel/SQL, hoja rápida de 42 atajos y notas. | Firma **Minisign (`.sig`)** + SHA-256 · [GitHub Releases](https://github.com/Kurobanyi/OtterOffice/releases) |
| <img src="public/img/otterswiss.png" alt="OtterSwiss" width="52" /> | **[OtterSwiss](https://github.com/Kurobanyi/OtterSwiss)** | `v7.6.0` | Optimización transaccional con rollback, perfiles rápidos, menú contextual HKLM/HKCU, `Ctrl+K`, 10 idiomas, visor 3D, player GPU/RIFE y manifiesto WinGet. | **SHA-256** en [GitHub Releases](https://github.com/Kurobanyi/OtterSwiss/releases) · **MSIX** en [Microsoft Store](https://apps.microsoft.com/detail/9pnftq64v3kx) |

---

## Características del Portal

- **HTML estático completo (funciona incluso sin JavaScript):** fichas de cada aplicación, tamaño exacto en bytes, hash **SHA-256 real** y las **27 entradas de changelog** pre-renderizadas en `public/index.html`.
- **Hidratación progresiva y copia en 1 clic:** filtro por aplicación, buscador instantáneo de versiones/cambios, modal de historial por app, botones **Copiar SHA-256** y **Copiar comando PowerShell (`Get-FileHash`)**, y sincronización automática con GitHub Releases (`/api/releases`) que propaga los `digest` SHA-256 de todos los assets, `extraHashes` y enlaces a notas de versión.
- **Herramientas locales 100% client-side (`#verificar`):** verificador de integridad **SHA-256** con drag-and-drop vía **Web Crypto API** (comparado contra todos los hashes registrados en `window.OTTER_APPS`, incluidos lanzamientos recién sincronizados desde `/api/releases`, con enlace directo a las notas de versión en GitHub) y visor seguro de respaldos **JSON** de OtterHTML/OtterOffice (máximo 10 MB, sin subida de datos, renderizado seguro con `textContent`/`createElement` y botón para imprimir resumen).
- **10 idiomas (i18n local sin CDNs):** Español (`es`), English (`en`), Português (`pt`), Français (`fr`), Deutsch (`de`), Italiano (`it`), 日本語 (`ja`), 中文 (`zh`), Lietuvių (`lt`) e हिन्दी (`hi`), con persistencia en `localStorage` (`otter_solutions_lang_v1`), traducciones al inglés internacional para descripciones, highlights, métodos de verificación y changelogs (`public/data-en.js`) en idiomas distintos de `es`, y fallback estático en español sin JavaScript.
- **3 temas con contraste accesible:** **Carmesí** (por defecto), **Claro** y **Oscuro**, con restauración sin parpadeo (`public/theme-init.js`) y logos PNG transparentes integrados sin marcos rígidos.
- **Seguridad endurecida ([`SECURITY.md`](SECURITY.md)):**
  - **CSP estricta** (`script-src 'self'; style-src 'self'`) sin scripts ni estilos inline y sin fuentes o CDNs de terceros.
  - Cabeceras `HSTS`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `COOP`, `CORP`, `Referrer-Policy` y `Permissions-Policy`.
  - Sin claves API, sin tokens, sin cookies y sin rastreadores.

---

## Estructura del Repositorio

```text
OtterSolutions/
├── public/
│   ├── index.html        # Portal estático pre-renderizado (fichas, hashes, comandos Get-FileHash y changelogs)
│   ├── styles.css        # Sistema visual adaptable y temas Carmesí / Claro / Oscuro
│   ├── theme-init.js     # Inicialización temprana del tema compatible con CSP estricta
│   ├── data.js           # Fuente de datos estructurada de las 3 aplicaciones (español)
│   ├── data-en.js        # Traducciones al inglés de descripciones, highlights, verificación y changelogs
│   ├── i18n.js           # Diccionario en 10 idiomas (ES, EN, PT, FR, DE, IT, JA, ZH, LT, HI) compatible con CSP estricta
│   ├── app.js            # Filtros, búsqueda, copia de SHA-256 / Get-FileHash, idioma, modal y sincronización /api/releases
│   ├── tools.js          # Verificador SHA-256 (Web Crypto API) con enlaces a notas de versión y visor local de respaldos JSON
│   ├── _headers          # Cabeceras HTTP de seguridad y caché para Cloudflare Pages
│   └── img/              # Logos oficiales en PNG transparente
├── src/
│   └── worker.js         # Cloudflare Worker (activos estáticos + /api/health + /api/releases con digests SHA-256 y caché)
├── functions/api/
│   └── releases.js       # Función equivalente para despliegues en Cloudflare Pages
├── wrangler.jsonc        # Configuración de despliegue para Cloudflare Workers
├── SECURITY.md           # Política de seguridad y cabeceras activas
└── LICENSE               # Licencia MIT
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

Distribuido bajo licencia **[MIT](LICENSE)**.

> **Aviso legal:** OtterSolutions, OtterHTML, OtterOffice y OtterSwiss son proyectos independientes de código abierto y **no están afiliados, patrocinados ni respaldados por Microsoft Corporation**. Microsoft, Windows, Office, Access, Power BI, Microsoft Fabric y Microsoft Store son marcas comerciales de Microsoft Corporation.
