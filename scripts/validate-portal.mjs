#!/usr/bin/env node
/**
 * Valida la integridad estática del portal OtterSolutions:
 * - Paridad entre public/data.js y public/data-en.js
 * - Paridad de claves entre los 10 idiomas de public/i18n.js
 * - Formato SHA-256 válido (64 hex) y existencia de logos en public/
 * - Cumplimiento estricto de CSP en todos los HTML (sin <script> inline ejecutable,
 *   sin atributos style="" ni manejadores on*="", y JSON-LD válido)
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const PUBLIC_DIR = path.join(ROOT, "public");

function fail(msg) {
  console.error(`[validate-portal] ERROR: ${msg}`);
  process.exit(1);
}

const sb = {
  window: {},
  localStorage: { getItem: () => null, setItem: () => {} },
  document: {
    documentElement: { lang: "es" },
    querySelectorAll: () => [],
    getElementById: () => null,
  },
};

vm.runInNewContext(fs.readFileSync(path.join(PUBLIC_DIR, "data.js"), "utf8"), sb);
vm.runInNewContext(fs.readFileSync(path.join(PUBLIC_DIR, "data-en.js"), "utf8"), sb);
vm.runInNewContext(fs.readFileSync(path.join(PUBLIC_DIR, "i18n.js"), "utf8"), sb);

const apps = sb.window.OTTER_APPS;
const enApps = sb.window.OTTER_APPS_EN && sb.window.OTTER_APPS_EN.apps;
const i18n = sb.window.OTTER_I18N;

if (!Array.isArray(apps) || apps.length < 4) {
  fail("window.OTTER_APPS debe contener al menos 4 herramientas.");
}
if (!enApps || typeof enApps !== "object") {
  fail("window.OTTER_APPS_EN.apps no encontrado.");
}

for (const app of apps) {
  if (!/^[a-f0-9]{64}$/.test(app.assetSha256 || "")) {
    fail(`${app.id}: assetSha256 inválido (${app.assetSha256})`);
  }
  for (const extra of app.extraHashes || []) {
    if (!/^[a-f0-9]{64}$/.test(extra.sha256 || "")) {
      fail(`${app.id}: extraHashes SHA-256 inválido (${extra.assetName})`);
    }
  }
  const logoClean = String(app.logo || "").split("?")[0];
  const logoDisk = path.join(PUBLIC_DIR, logoClean);
  if (!logoClean.startsWith("/") || !fs.existsSync(logoDisk)) {
    fail(`${app.id}: logo no existe en disco (${logoClean})`);
  }
  const en = enApps[app.id];
  if (!en) fail(`Falta traducción en data-en.js para ${app.id}`);
  for (const rel of app.changelog || []) {
    const enRel = en.changelog && en.changelog[rel.version];
    if (!Array.isArray(enRel)) {
      fail(`Falta changelog en inglés para ${app.id} ${rel.version}`);
    }
    if (enRel.length !== rel.items.length) {
      fail(
        `Longitud distinta en changelog inglés para ${app.id} ${rel.version} (${enRel.length} vs ${rel.items.length})`
      );
    }
  }
}

// Paridad de claves en los 10 idiomas
const baseKeys = Object.keys(i18n.DICTS.es);
for (const lang of i18n.SUPPORTED) {
  const dict = i18n.DICTS[lang];
  if (!dict) fail(`Falta diccionario i18n para '${lang}'`);
  for (const k of baseKeys) {
    if (typeof dict[k] !== "string" || !dict[k].trim()) {
      fail(`Clave i18n vacía o ausente: ${lang}.${k}`);
    }
  }
}

// Validación CSP y JSON-LD en todos los HTML públicos
const htmlFiles = [
  path.join(PUBLIC_DIR, "index.html"),
  ...apps.map((a) => path.join(PUBLIC_DIR, a.id.toLowerCase(), "index.html")),
];

for (const file of htmlFiles) {
  if (!fs.existsSync(file)) fail(`Archivo HTML faltante: ${file}`);
  const relName = path.relative(ROOT, file);
  const html = fs.readFileSync(file, "utf8");

  if (/\sstyle\s*=\s*["']/i.test(html)) {
    fail(`${relName}: atributo inline style="" prohibido por CSP style-src 'self'`);
  }
  if (/\son[a-z]+\s*=\s*["']/i.test(html)) {
    fail(`${relName}: manejador inline on*="" prohibido por CSP script-src 'self'`);
  }

  const scriptRe = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = scriptRe.exec(html)) !== null) {
    const attrs = m[1] || "";
    const body = (m[2] || "").trim();
    const isJsonLd = /type\s*=\s*["']application\/ld\+json["']/i.test(attrs);
    const hasSrc = /\bsrc\s*=\s*["'][^"']+["']/i.test(attrs);
    if (isJsonLd) {
      try {
        JSON.parse(body);
      } catch (e) {
        fail(`${relName}: JSON-LD inválido (${e.message})`);
      }
    } else if (!hasSrc || body.length > 0) {
      fail(`${relName}: <script> inline ejecutable prohibido por CSP script-src 'self'`);
    }
  }
}

const totalVersions = apps.reduce((s, a) => s + a.changelog.length, 0);
console.log(
  `[validate-portal] OK — ${apps.length} herramientas, ${totalVersions} versiones, ${i18n.SUPPORTED.length} idiomas y ${htmlFiles.length} páginas HTML cumplen CSP.`
);
