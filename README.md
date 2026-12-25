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
| <img src="public/img/otterhtml.png" alt="OtterHTML" width="52" /> | **[OtterHTML](https://github.com/Kurobanyi/OtterHTML)** | `v1.4.0` | Aprende HTML5, CSS3 y JavaScript con laboratorio en vivo, 310 retos diarios, repaso de errores, respaldo JSON, constancia HTML y validación CI. | Firma **Minisign (`.sig`)** + SHA-256 · [GitHub Releases](https://github.com/Kurobanyi/OtterHTML/releases) |
| <img src="public/img/otteroffice.png" alt="OtterOffice" width="52" /> | **[OtterOffice](https://github.com/Kurobanyi/OtterOffice)** | `v2.1.0` | Estudia Microsoft Office, Access y Power BI & Fabric con 32 módulos, 930 retos mezclados y equilibrados, repaso, constancia, respaldo JSON y validación CI. | Firma **Minisign (`.sig`)** + SHA-256 · [GitHub Releases](https://github.com/Kurobanyi/OtterOffice/releases) |
| <img src="public/img/otterswiss.png" alt="OtterSwiss" width="52" /> | **[OtterSwiss](https://github.com/Kurobanyi/OtterSwiss)** | `v7.4.0` | Optimización transaccional con rollback (`backup.json`), buscador `Ctrl+K`, 10 idiomas (incl. LT y HI), S.M.A.R.T./NVMe, visor 3D offline y reproductores GPU/RIFE. | **SHA-256** en [GitHub Releases](https://github.com/Kurobanyi/OtterSwiss/releases) · **MSIX** en [Microsoft Store](https://apps.microsoft.com/detail/9pnftq64v3kx) |

---

## Características del Portal

- **HTML estático completo (funciona incluso sin JavaScript):** fichas de cada aplicación, tamaño exacto en bytes, hash **SHA-256 real** y las **20 entradas de changelog** pre-renderizadas en `public/index.html`.
- **Hidratación progresiva y copia en 1 clic:** filtro por aplicación, buscador instantáneo de versiones/cambios, modal de historial por app, botón **Copiar SHA-256** y sincronización automática con GitHub Releases (`/api/releases`).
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
│   ├── index.html        # Portal estático pre-renderizado (fichas, hashes, previews y changelogs)
│   ├── styles.css        # Sistema visual adaptable y temas Carmesí / Claro / Oscuro
│   ├── theme-init.js     # Inicialización temprana del tema compatible con CSP estricta
│   ├── data.js           # Fuente de datos estructurada de las 3 aplicaciones
│   ├── app.js            # Filtros, búsqueda, copia de SHA-256, modal y sincronización /api/releases
│   ├── _headers          # Cabeceras HTTP de seguridad y caché para Cloudflare Pages
│   └── img/              # Logos oficiales en PNG transparente
├── src/
│   └── worker.js         # Cloudflare Worker (activos estáticos + /api/health + /api/releases con caché)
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
