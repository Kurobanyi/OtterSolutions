# Política de Seguridad — OtterSolutions

## Alcance

Este repositorio contiene el código fuente del portal web oficial de **OtterSolutions** (`public/`, `src/worker.js`, `functions/api/releases.js` y `wrangler.jsonc`).

## Medidas de Seguridad Activas

1. **Sin secretos ni credenciales:** el repositorio y su despliegue no almacenan claves API, tokens privados ni bases de datos de usuarios.
2. **Content-Security-Policy (CSP) estricta sin `'unsafe-inline'`:**
   - `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests`
   - Cero bloques `<script>` inline y cero atributos `style="..."` inline.
3. **Cabeceras de aislamiento y transporte:**
   - `Strict-Transport-Security: max-age=31536000; includeSubDomains`
   - `X-Content-Type-Options: nosniff`
   - `X-Frame-Options: DENY`
   - `Cross-Origin-Opener-Policy: same-origin` y `Cross-Origin-Resource-Policy: same-origin`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy` restrictiva (`camera=(), microphone=(), geolocation=(), payment=(), usb=()`).
4. **Superficie HTTP mínima:**
   - El Worker solo acepta `GET` y `HEAD` (`405 Method Not Allowed` para el resto) y bloquea rutas ocultas (`/.env`, dotfiles → `403`).
   - Las URLs dinámicas en el cliente se validan con lista blanca de dominios (`github.com` y `apps.microsoft.com`) sobre `https:`.
5. **Verificación de integridad de las aplicaciones:**
   - **OtterHTML** y **OtterOffice**: instaladores verificados por **SHA-256** y autoactualizador firmado con **Minisign (`.sig`)**.
   - **OtterSwiss**: instalador de GitHub verificado por **SHA-256** y edición oficial **MSIX** en Microsoft Store.

## Cómo Reportar una Vulnerabilidad

- Si detectas un problema de seguridad en el portal o en cualquiera de las aplicaciones de la suite, utiliza la pestaña **Security → Report a vulnerability** (Private Vulnerability Reporting) del repositorio correspondiente en `github.com/Kurobanyi`, o abre un reporte sin incluir exploits públicos sensibles.
