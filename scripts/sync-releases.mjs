#!/usr/bin/env node
/**
 * Sincroniza metadatos de releases desde GitHub Releases (con --fetch) y regenera
 * public/releases.xml, public/sitemap.xml y las páginas dedicadas /otterhtml,
 * /otteroffice y /otterswiss a partir de public/data.js.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const DATA_JS_PATH = path.join(PUBLIC_DIR, "data.js");
const SITE_ORIGIN = "https://ottersolutions.org";
const DO_FETCH = process.argv.includes("--fetch");

function escapeXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function loadApps() {
  const code = fs.readFileSync(DATA_JS_PATH, "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox);
  if (!Array.isArray(sandbox.window.OTTER_APPS)) {
    throw new Error("window.OTTER_APPS no encontrado en public/data.js");
  }
  return sandbox.window.OTTER_APPS;
}

function formatSizeEs(bytes) {
  const mb = (bytes / (1024 * 1024)).toFixed(2).replace(".", ",");
  const formattedBytes = String(Math.round(bytes)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${mb} MB (${formattedBytes} bytes)`;
}

function formatShortSizeEs(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(2).replace(".", ",")} MB`;
}

async function fetchLatestFromGitHub(apps) {
  let changed = false;
  let raw = fs.readFileSync(DATA_JS_PATH, "utf8");
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "OtterSolutions-Sync-Action",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  for (const app of apps) {
    const res = await fetch(`https://api.github.com/repos/Kurobanyi/${app.id}/releases/latest`, { headers });
    if (!res.ok) continue;
    const rel = await res.json();
    const tag = String(rel.tag_name || "").trim();
    if (!tag || tag === app.latestVersion) continue;

    const assets = Array.isArray(rel.assets) ? rel.assets : [];
    const primary =
      assets.find((a) => /setup.*\.exe$/i.test(a.name) && !/store-setup/i.test(a.name)) ||
      assets.find((a) => /\.exe$/i.test(a.name)) ||
      assets.find((a) => /windows-x64.*\.(tar\.gz|zip)$/i.test(a.name));
    if (!primary || !primary.digest) continue;

    const sha = String(primary.digest).replace(/^sha256:/i, "").trim().toLowerCase();
    if (!/^[a-f0-9]{64}$/.test(sha)) continue;

    const date = String(rel.published_at || "").slice(0, 10) || app.latestDate;
    raw = raw
      .replace(new RegExp(`(id:\\s*"${app.id}"[\\s\\S]*?latestVersion:\\s*)"[^"]+"`), `$1"${tag}"`)
      .replace(new RegExp(`(id:\\s*"${app.id}"[\\s\\S]*?latestDate:\\s*)"[^"]+"`), `$1"${date}"`)
      .replace(new RegExp(`(id:\\s*"${app.id}"[\\s\\S]*?assetName:\\s*)"[^"]+"`), `$1"${primary.name}"`)
      .replace(new RegExp(`(id:\\s*"${app.id}"[\\s\\S]*?assetSize:\\s*)"[^"]+"`), `$1"${formatSizeEs(primary.size)}"`)
      .replace(new RegExp(`(id:\\s*"${app.id}"[\\s\\S]*?shortSize:\\s*)"[^"]+"`), `$1"${formatShortSizeEs(primary.size)}"`)
      .replace(new RegExp(`(id:\\s*"${app.id}"[\\s\\S]*?assetSha256:\\s*)"[^"]+"`), `$1"${sha}"`)
      .replace(new RegExp(`(id:\\s*"${app.id}"[\\s\\S]*?latestReleaseUrl:\\s*)"[^"]+"`), `$1"https://github.com/Kurobanyi/${app.id}/releases/tag/${tag}"`)
      .replace(new RegExp(`(id:\\s*"${app.id}"[\\s\\S]*?latestDownloadUrl:\\s*)"[^"]+"`), `$1"${primary.browser_download_url}"`);

    app.latestVersion = tag;
    app.latestDate = date;
    app.assetName = primary.name;
    app.assetSize = formatSizeEs(primary.size);
    app.shortSize = formatShortSizeEs(primary.size);
    app.assetSha256 = sha;
    app.latestReleaseUrl = `https://github.com/Kurobanyi/${app.id}/releases/tag/${tag}`;
    app.latestDownloadUrl = primary.browser_download_url;
    changed = true;
    console.log(`[sync] ${app.id} actualizado a ${tag}`);
  }
  if (changed) {
    fs.writeFileSync(DATA_JS_PATH, raw, "utf8");
  }
}

function getLatestReleaseDate(apps) {
  const dates = [];
  for (const app of apps) {
    if (app.latestDate) dates.push(app.latestDate);
    for (const rel of app.changelog || []) {
      if (rel.date) dates.push(rel.date);
    }
  }
  dates.sort();
  return dates[dates.length - 1] || "2026-01-01";
}

function buildRss(apps) {
  const entries = [];
  for (const app of apps) {
    for (const rel of app.changelog || []) {
      entries.push({
        app: app.name,
        slug: app.id.toLowerCase(),
        version: rel.version,
        date: rel.date,
        url: rel.url,
        items: rel.items || [],
      });
    }
  }
  entries.sort((a, b) => (b.date || "").localeCompare(a.date || "") || b.version.localeCompare(a.version));
  const latestDate = getLatestReleaseDate(apps);
  const lastBuild = new Date(`${latestDate}T12:00:00Z`).toUTCString();
  const itemsXml = entries
    .map((e) => {
      const pubDate = new Date(`${e.date}T12:00:00Z`).toUTCString();
      const desc = e.items.map((it) => `[${it.type}] ${it.text}`).join(" · ");
      return `    <item>
      <title>${escapeXml(`${e.app} ${e.version}`)}</title>
      <link>${escapeXml(e.url)}</link>
      <guid isPermaLink="true">${escapeXml(e.url)}</guid>
      <pubDate>${escapeXml(pubDate)}</pubDate>
      <category>${escapeXml(e.app)}</category>
      <description>${escapeXml(desc)}</description>
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>OtterSolutions — Lanzamientos oficiales</title>
    <link>${SITE_ORIGIN}/</link>
    <atom:link href="${SITE_ORIGIN}/releases.xml" rel="self" type="application/rss+xml" />
    <description>Historial de lanzamientos verificados (Minisign / SHA-256) de OtterHTML, OtterOffice, OtterSwiss y OtterUnrar.</description>
    <language>es</language>
    <lastBuildDate>${escapeXml(lastBuild)}</lastBuildDate>
${itemsXml}
  </channel>
</rss>
`;
}

function buildAppPage(app) {
  const slug = app.id.toLowerCase();
  const canonical = `${SITE_ORIGIN}/${slug}/`;
  const plainVer = app.latestVersion.replace(/^v/i, "");
  const isUtility = app.id === "OtterSwiss" || app.id === "OtterUnrar";
  const licenseUrl =
    app.id === "OtterUnrar"
      ? "https://github.com/Kurobanyi/OtterUnrar/blob/main/LICENSE"
      : "https://opensource.org/licenses/MIT";
  const isInstallerExe = /\.exe$/i.test(String(app.assetName || ""));
  const downloadLabel = isInstallerExe ? "Descargar instalador" : "Descargar paquete";
  const assetRowLabel = isInstallerExe ? "Instalador" : "Paquete principal";
  const jsonLd = JSON.stringify(
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: app.name,
      applicationCategory: isUtility ? "UtilitiesApplication" : "EducationalApplication",
      operatingSystem: app.platform || "Windows 10, Windows 11 (x64)",
      softwareVersion: plainVer,
      fileSize: app.shortSize.replace(",", "."),
      license: licenseUrl,
      url: canonical,
      downloadUrl: app.latestDownloadUrl,
      releaseNotes: app.latestReleaseUrl,
      codeRepository: app.repoUrl,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@type": "Organization", name: "OtterSolutions", url: `${SITE_ORIGIN}/` },
    },
    null,
    2
  );

  const featuresHtml = (app.highlights || [])
    .map((h) => `                <li>${escapeHtml(h)}</li>`)
    .join("\n");
  const quickstartHtml = (app.quickstart || [])
    .map((q) => `                <li>${escapeHtml(q)}</li>`)
    .join("\n");
  const recentReleasesHtml = (app.changelog || [])
    .slice(0, 5)
    .map((rel) => {
      const changes = (rel.items || [])
        .map((it) => `<li><strong>${escapeHtml(it.type)}:</strong> ${escapeHtml(it.text)}</li>`)
        .join("");
      return `            <article class="timeline-item">
              <div class="timeline-head">
                <div class="timeline-title"><strong>${escapeHtml(app.name)}</strong> <span class="ver-badge">${escapeHtml(rel.version)}</span></div>
                <time class="timeline-date" datetime="${escapeHtml(rel.date)}">${escapeHtml(rel.date)}</time>
              </div>
              <ul class="timeline-changes">${changes}</ul>
              <a class="timeline-link" href="${escapeHtml(rel.url)}" target="_blank" rel="noopener noreferrer">Ver lanzamiento en GitHub →</a>
            </article>`;
    })
    .join("\n");

  const storeBtn =
    app.storeStatus === "available" && app.storeUrl
      ? `                  <a class="btn btn-md btn-store" href="${escapeHtml(app.storeUrl)}" target="_blank" rel="noopener noreferrer">Microsoft Store</a>`
      : "";

  return `<!DOCTYPE html>
<html lang="es" data-theme="crimson">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="dark light" />
    <title>${escapeHtml(app.name)} ${escapeHtml(app.latestVersion)} — Descarga oficial | OtterSolutions</title>
    <meta name="description" content="${escapeHtml(app.name)} ${escapeHtml(app.latestVersion)} (${escapeHtml(app.platform)}, licencia ${escapeHtml(app.license)}): ${escapeHtml(app.summary)}" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${canonical}" />
    <link rel="alternate" type="application/rss+xml" title="OtterSolutions Releases" href="${SITE_ORIGIN}/releases.xml" />
    <meta property="og:title" content="${escapeHtml(app.name)} ${escapeHtml(app.latestVersion)} | OtterSolutions" />
    <meta property="og:description" content="${escapeHtml(app.tagline)} · ${escapeHtml(app.shortSize)} · SHA-256 verificado." />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${SITE_ORIGIN}${escapeHtml(app.logo)}" />
    <link rel="icon" type="image/png" href="/img/ottersolutions-64.png?v=12" />
    <link rel="stylesheet" href="/styles.css?v=17" />
    <script src="/theme-init.js?v=12"></script>
    <script type="application/ld+json">
${jsonLd}
    </script>
  </head>
  <body>
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="/">
          <img class="brand-mark" src="/img/ottersolutions.png?v=12" alt="OtterSolutions" width="38" height="38" />
          <span class="brand-copy">
            <strong>OtterSolutions</strong>
            <span>Portal oficial · ${escapeHtml(app.name)}</span>
          </span>
        </a>
        <nav class="site-nav" aria-label="Navegación principal">
          <a class="nav-link" href="/">Inicio</a>
          <a class="nav-link" href="/otterhtml/">OtterHTML</a>
          <a class="nav-link" href="/otteroffice/">OtterOffice</a>
          <a class="nav-link" href="/otterswiss/">OtterSwiss</a>
          <a class="nav-link" href="/otterunrar/">OtterUnrar</a>
          <a class="nav-link" href="/#verificar">Verificar SHA-256</a>
          <a class="nav-link" href="/releases.xml">RSS</a>
        </nav>
      </div>
    </header>

    <main>
      <section class="section">
        <div class="container">
          <article class="app-dossier">
            <div class="dossier-rail">
              <img class="dossier-logo" src="${escapeHtml(app.logo)}" alt="Logo de ${escapeHtml(app.name)}" width="116" height="116" />
              <div>
                <div class="dossier-ver"><a href="${escapeHtml(app.latestReleaseUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(app.latestVersion)}</a></div>
                <div class="dossier-date">${escapeHtml(app.latestDate)}</div>
                <div class="dossier-license">Licencia ${escapeHtml(app.license)}</div>
              </div>
            </div>
            <div class="dossier-body">
              <div class="dossier-head">
                <h1>${escapeHtml(app.name)}</h1>
                <span class="dossier-tagline">${escapeHtml(app.tagline)}</span>
              </div>
              <p class="dossier-summary">${escapeHtml(app.summary)}</p>
              <table class="spec-table" aria-label="Especificaciones técnicas de ${escapeHtml(app.name)}">
                <tbody>
                  <tr><th>Motor / Plataforma</th><td>${escapeHtml(app.runtime)} · ${escapeHtml(app.platform)}</td></tr>
                  <tr><th>${assetRowLabel}</th><td><code>${escapeHtml(app.assetName)}</code> · ${escapeHtml(app.assetSize)}</td></tr>
                  <tr><th>Integridad</th><td>${escapeHtml(app.verificationMethod)}</td></tr>
                  <tr>
                    <th>SHA-256</th>
                    <td>
                      <div class="hash-cell">
                        <code class="integrity-hash">${escapeHtml(app.assetSha256)}</code>
                        <div class="hash-actions">
                          <button type="button" class="btn-copy-hash" data-copy-hash="${escapeHtml(app.assetSha256)}" aria-live="polite">Copiar SHA-256</button>
                          <button type="button" class="btn-copy-cmd" data-copy-cmd="Get-FileHash .\\${escapeHtml(app.assetName)} -Algorithm SHA256" aria-live="polite">Copiar Get-FileHash</button>
                        </div>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
              <ul class="dossier-features">
${featuresHtml}
              </ul>
              <div class="dossier-actions">
                <a class="btn btn-md btn-primary" href="${escapeHtml(app.latestDownloadUrl)}" target="_blank" rel="noopener noreferrer">${downloadLabel}</a>
${storeBtn}
                <a class="btn btn-md btn-outline" href="${escapeHtml(app.repoUrl)}" target="_blank" rel="noopener noreferrer">Ver código en GitHub</a>
                <a class="btn btn-md btn-outline" href="/#verificar">Verificar archivo</a>
              </div>
              <details class="quickstart-guide" open>
                <summary>Guía corta de primer uso</summary>
                <ol>
${quickstartHtml}
                </ol>
              </details>
            </div>
          </article>
        </div>
      </section>

      <section class="section section-alt">
        <div class="container">
          <div class="section-head">
            <h2>Últimos lanzamientos de ${escapeHtml(app.name)}</h2>
            <p>Historial reciente con enlace directo a GitHub Releases y feed <a href="/releases.xml">RSS</a>.</p>
          </div>
          <div class="timeline">
${recentReleasesHtml}
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="container footer-inner">
        <div class="footer-brand">
          <img src="/img/ottersolutions.png?v=12" alt="" width="26" height="26" class="brand-mark" />
          <div>
            <div class="footer-name">OtterSolutions</div>
            <div class="footer-note">Código abierto · No afiliado con Microsoft</div>
          </div>
        </div>
        <div class="footer-links">
          <a href="/">Portal completo</a>
          <a href="/otterhtml/">OtterHTML</a>
          <a href="/otteroffice/">OtterOffice</a>
          <a href="/otterswiss/">OtterSwiss</a>
          <a href="/otterunrar/">OtterUnrar</a>
          <a href="/releases.xml">RSS</a>
        </div>
      </div>
    </footer>
    <script src="/app-page.js?v=1"></script>
  </body>
</html>
`;
}

function buildSitemap(today) {
  const urls = [
    { loc: `${SITE_ORIGIN}/`, priority: "1.0", freq: "weekly" },
    { loc: `${SITE_ORIGIN}/otterhtml/`, priority: "0.9", freq: "weekly" },
    { loc: `${SITE_ORIGIN}/otteroffice/`, priority: "0.9", freq: "weekly" },
    { loc: `${SITE_ORIGIN}/otterswiss/`, priority: "0.9", freq: "weekly" },
    { loc: `${SITE_ORIGIN}/otterunrar/`, priority: "0.9", freq: "weekly" },
    { loc: `${SITE_ORIGIN}/releases.xml`, priority: "0.6", freq: "daily" },
    { loc: `${SITE_ORIGIN}/llms.txt`, priority: "0.5", freq: "weekly" },
  ];
  const body = urls
    .map(
      (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.freq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}

function normalizeKind(type) {
  return String(type || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9_-]/g, "");
}

const APP_KEY_SUFFIX = {
  OtterHTML: "html",
  OtterOffice: "office",
  OtterSwiss: "swiss",
  OtterUnrar: "unrar",
};

const MS_STORE_SVG =
  '<svg class="store-svg" viewBox="0 0 21 21" aria-hidden="true">' +
  '<rect x="1" y="1" width="9" height="9" fill="#f25022"/>' +
  '<rect x="11" y="1" width="9" height="9" fill="#7fba00"/>' +
  '<rect x="1" y="11" width="9" height="9" fill="#00a4ef"/>' +
  '<rect x="11" y="11" width="9" height="9" fill="#ffb900"/>' +
  "</svg>";

function replaceElementInner(html, openTagPrefix, innerContent) {
  const startIdx = html.indexOf(openTagPrefix);
  if (startIdx === -1) {
    throw new Error(`No se encontró ${openTagPrefix} en public/index.html`);
  }
  const tagNameMatch = openTagPrefix.match(/^<([a-z0-9-]+)/i);
  const tagName = tagNameMatch ? tagNameMatch[1] : "div";
  const openEnd = html.indexOf(">", startIdx);
  if (openEnd === -1) throw new Error(`Etiqueta incompleta: ${openTagPrefix}`);

  let depth = 1;
  let pos = openEnd + 1;
  const tokenRe = new RegExp(`<(/?)${tagName}(?=[\\s>/])[^>]*>`, "gi");
  tokenRe.lastIndex = pos;
  while (depth > 0) {
    const m = tokenRe.exec(html);
    if (!m) throw new Error(`Cierre </${tagName}> no encontrado para ${openTagPrefix}`);
    const fullTag = m[0];
    if (m[1] === "/") {
      depth -= 1;
      if (depth === 0) {
        return html.slice(0, openEnd + 1) + innerContent + html.slice(m.index);
      }
    } else if (!fullTag.endsWith("/>")) {
      depth += 1;
    }
  }
  return html;
}

function syncIndexHtml(apps) {
  const indexPath = path.join(PUBLIC_DIR, "index.html");
  if (!fs.existsSync(indexPath)) return;
  let html = fs.readFileSync(indexPath, "utf8");

  const totalVersions = apps.reduce((acc, a) => acc + ((a.changelog && a.changelog.length) || 0), 0);

  // 1. Update JSON-LD SoftwareApplication entries if #portal-jsonld exists
  const jsonLdMatch = html.match(
    /(<script type="application\/ld\+json" id="portal-jsonld">)\s*([\s\S]*?)\s*(<\/script>)/
  );
  if (jsonLdMatch) {
    const parsed = JSON.parse(jsonLdMatch[2]);
    if (parsed && Array.isArray(parsed["@graph"])) {
      for (const app of apps) {
        const plainVer = String(app.latestVersion || "").replace(/^v/i, "");
        const node = parsed["@graph"].find(
          (n) => n && n["@type"] === "SoftwareApplication" && n.name === app.name
        );
        if (node) {
          node.softwareVersion = plainVer;
          node.fileSize = String(app.shortSize || "").replace(",", ".");
          node.downloadUrl = app.latestDownloadUrl;
          node.releaseNotes = app.latestReleaseUrl;
        }
      }
      const formattedJson = JSON.stringify(parsed, null, 2)
        .split("\n")
        .map((line) => `      ${line}`)
        .join("\n");
      html = html.replace(
        jsonLdMatch[0],
        `${jsonLdMatch[1]}\n${formattedJson}\n    ${jsonLdMatch[3]}`
      );
    }
  }

  // 2. Render #release-index-list
  const indexRows = apps
    .map((app) => {
      const suffix = APP_KEY_SUFFIX[app.id] || app.id.toLowerCase();
      return `
              <a class="index-row" href="#app-${escapeHtml(app.id)}">
                <img src="${escapeHtml(app.logo)}" alt="${escapeHtml(app.name)}" width="36" height="36" />
                <div>
                  <div class="index-name">${escapeHtml(app.name)}</div>
                  <div class="index-sub" data-i18n="index_sub_${escapeHtml(suffix)}">${escapeHtml(app.shortDesc || app.tagline)}</div>
                </div>
                <span class="index-ver">${escapeHtml(app.latestVersion)}</span>
                <span class="index-size">${escapeHtml(app.shortSize || "")}</span>
              </a>`;
    })
    .join("");
  html = replaceElementInner(
    html,
    '<div class="release-index-list" id="release-index-list">',
    `${indexRows}\n            `
  );

  // 3. Render #apps-list
  const dossiersHtml = apps
    .map((app) => {
      const suffix = APP_KEY_SUFFIX[app.id] || app.id.toLowerCase();
      const isExe = /\.exe$/i.test(String(app.assetName || ""));
      const assetLabelKey = isExe ? "spec_installer" : "spec_package";
      const assetLabelText = isExe ? "Instalador" : "Paquete principal";
      const psCmd = `Get-FileHash .\\${app.assetName} -Algorithm SHA256`;
      const licenseHtml =
        app.id === "OtterUnrar"
          ? `<div class="dossier-license">${escapeHtml(app.license || "UnRAR")}</div>`
          : `<div class="dossier-license" data-i18n="spec_license">Licencia MIT · x64</div>`;
      const storeHtml =
        app.storeStatus === "none"
          ? ""
          : app.storeStatus === "available" && app.storeUrl
            ? `\n                  <a class="btn btn-md btn-store" href="${escapeHtml(app.storeUrl)}" target="_blank" rel="noopener noreferrer">${MS_STORE_SVG}<span data-i18n="btn_store">Microsoft Store</span></a>`
            : `\n                  <span class="store-note" role="note" aria-label="${escapeHtml(app.name)} próximamente en Microsoft Store">${MS_STORE_SVG}<span data-i18n="btn_store_soon">Store · Pronto</span></span>`;
      const smartscreenHtml = isExe
        ? `\n                <p class="smartscreen-note"><span data-i18n="smartscreen_prefix">SmartScreen: los instaladores de GitHub no tienen firma EV/OV comercial. Verifica antes de ejecutar con</span> <code class="smartscreen-cmd">${escapeHtml(psCmd)}</code>.</p>`
        : "";
      const features = (app.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join("");
      const quickstart = (app.quickstart || []).map((q) => `<li>${escapeHtml(q)}</li>`).join("");
      return `
            <article class="app-dossier" id="app-${escapeHtml(app.id)}">
              <div class="dossier-rail">
                <img class="dossier-logo" src="${escapeHtml(app.logo)}" alt="Logo de ${escapeHtml(app.name)}" width="116" height="116" />
                <div>
                  <div class="dossier-ver"><a href="${escapeHtml(app.latestReleaseUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(app.latestVersion)}</a></div>
                  <div class="dossier-date">${escapeHtml(app.latestDate)}</div>
                  ${licenseHtml}
                </div>
              </div>
              <div class="dossier-body">
                <div class="dossier-head">
                  <h3>${escapeHtml(app.name)}</h3>
                  <span class="dossier-tagline" data-i18n="tagline_${escapeHtml(suffix)}">${escapeHtml(app.tagline)}</span>
                </div>
                <p class="dossier-summary" data-i18n="summary_${escapeHtml(suffix)}">${escapeHtml(app.summary)}</p>
                <table class="spec-table" aria-label="Especificaciones técnicas de ${escapeHtml(app.name)}">
                  <tbody>
                    <tr><th data-i18n="spec_engine">Motor / Plataforma</th><td>${escapeHtml(app.runtime)} · ${escapeHtml(app.platform)}</td></tr>
                    <tr><th data-i18n="${assetLabelKey}">${assetLabelText}</th><td><code>${escapeHtml(app.assetName)}</code> · ${escapeHtml(app.assetSize)}</td></tr>
                    <tr><th data-i18n="spec_integrity">Integridad</th><td>${escapeHtml(app.verificationMethod)}</td></tr>
                    <tr>
                      <th>SHA-256</th>
                      <td>
                        <div class="hash-cell">
                          <code class="integrity-hash">${escapeHtml(app.assetSha256)}</code>
                          <div class="hash-actions">
                            <button type="button" class="btn-copy-hash" data-copy-hash="${escapeHtml(app.assetSha256)}" aria-live="polite" data-i18n="btn_copy_sha">Copiar SHA-256</button>
                            <button type="button" class="btn-copy-cmd" data-copy-cmd="${escapeHtml(psCmd)}" aria-live="polite" aria-label="Copiar comando PowerShell Get-FileHash" title="Copiar comando PowerShell Get-FileHash" data-i18n="btn_copy_cmd" data-i18n-aria-label="btn_copy_cmd_aria" data-i18n-title="btn_copy_cmd_aria">Copiar Get-FileHash</button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <ul class="dossier-features">${features}</ul>
                <div class="dossier-actions">
                  <a class="btn btn-md btn-primary" href="${escapeHtml(app.latestDownloadUrl)}" target="_blank" rel="noopener noreferrer"><span data-i18n="btn_download">Descargar</span> ${escapeHtml(app.latestVersion)}</a>${storeHtml}
                  <button type="button" class="btn btn-md btn-outline" data-open-log="${escapeHtml(app.id)}"><span data-i18n="btn_history">Historial</span> (${(app.changelog || []).length})</button>
                  <a class="btn btn-md btn-outline" href="${escapeHtml(app.repoUrl)}" target="_blank" rel="noopener noreferrer" data-i18n="btn_source">Ver código</a>
                </div>${smartscreenHtml}
              </div>
              <details class="quickstart-guide"><summary data-i18n="quickstart_summary">Guía corta de primer uso</summary><ol>${quickstart}</ol></details>
            </article>`;
    })
    .join("\n");
  html = replaceElementInner(
    html,
    '<div class="apps-list" id="apps-list">',
    `${dossiersHtml}\n          `
  );

  // 4. Render #changelog-list (all releases sorted by date descending)
  const entries = [];
  for (const app of apps) {
    for (const rel of app.changelog || []) {
      entries.push({ app, rel });
    }
  }
  entries.sort(
    (a, b) =>
      (b.rel.date || "").localeCompare(a.rel.date || "") ||
      String(b.rel.version || "").localeCompare(String(a.rel.version || ""))
  );
  const changelogHtml = entries
    .map(({ app, rel }) => {
      const itemsHtml = (rel.items || [])
        .map(
          (i) =>
            `<li><span class="kind-pill is-${escapeHtml(normalizeKind(i.type))}">${escapeHtml(i.type)}</span><span>${escapeHtml(i.text)}</span></li>`
        )
        .join("");
      return `
            <article class="release-entry" data-app="${escapeHtml(app.id)}">
              <div class="release-top">
                <div class="release-meta">
                  <img src="${escapeHtml(app.logo)}" alt="" width="24" height="24" />
                  <span class="release-app-name">${escapeHtml(app.name)}</span>
                  <span class="release-ver">${escapeHtml(rel.version)}</span>
                  <span class="release-date">${escapeHtml(rel.date)}</span>
                </div>
                <a class="release-link" href="${escapeHtml(rel.url)}" target="_blank" rel="noopener noreferrer">Release en GitHub</a>
              </div>
              <ul class="release-items">${itemsHtml}</ul>
            </article>`;
    })
    .join("\n");
  html = replaceElementInner(
    html,
    '<div class="timeline" id="changelog-list">',
    `${changelogHtml}\n          `
  );

  // 5. Update total release counts in static fallback labels
  html = html
    .replace(
      /(data-i18n="hero_meta">[^<]*?\b\d+\s+aplicaciones\s+·\s+)\d+(\s+versiones<\/p>)/,
      `$1${totalVersions}$2`
    )
    .replace(
      /(data-i18n="index_all_versions">Ver las )\d+( versiones<\/a>)/,
      `$1${totalVersions}$2`
    )
    .replace(
      /(data-i18n="changelog_title">Registro de versiones \()\d+(\)<\/h2>)/,
      `$1${totalVersions}$2`
    );

  fs.writeFileSync(indexPath, html, "utf8");
}

async function main() {
  const apps = loadApps();
  if (DO_FETCH) {
    await fetchLatestFromGitHub(apps);
  }
  const latestDate = getLatestReleaseDate(apps);

  fs.writeFileSync(path.join(PUBLIC_DIR, "releases.xml"), buildRss(apps), "utf8");
  fs.writeFileSync(path.join(PUBLIC_DIR, "sitemap.xml"), buildSitemap(latestDate), "utf8");
  syncIndexHtml(apps);

  for (const app of apps) {
    const dir = path.join(PUBLIC_DIR, app.id.toLowerCase());
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), buildAppPage(app), "utf8");
  }

  console.log(`[sync-releases] Sincronizados index.html, releases.xml, sitemap.xml y ${apps.length} páginas dedicadas.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
