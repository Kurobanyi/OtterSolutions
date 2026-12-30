const REPOS = ["OtterHTML", "OtterOffice", "OtterSwiss", "OtterUnrar"];
const CACHE_TTL_SECONDS = 600;

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy":
    "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "Content-Security-Policy":
    "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests",
};

function withSecurityHeaders(response) {
  const headers = new Headers(response.headers);
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) {
    if (!headers.has(k)) headers.set(k, v);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function formatSizeEs(bytes) {
  if (typeof bytes !== "number" || !Number.isFinite(bytes) || bytes <= 0) return "";
  const mb = (bytes / (1024 * 1024)).toFixed(2).replace(".", ",");
  const formattedBytes = String(Math.round(bytes)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${mb} MB (${formattedBytes} bytes)`;
}

function extractSha256(rawDigest) {
  if (typeof rawDigest !== "string") return "";
  const trimmed = rawDigest.trim();
  const hex = /^sha256:/i.test(trimmed)
    ? trimmed.slice(7).trim().toLowerCase()
    : trimmed.toLowerCase();
  return /^[a-f0-9]{64}$/.test(hex) ? hex : "";
}

function extractAssetDigests(assets, repo) {
  if (!Array.isArray(assets)) return [];
  const out = [];
  for (const a of assets) {
    if (!a || typeof a.name !== "string") continue;
    const sha256 = extractSha256(a.digest);
    if (!sha256) continue;
    const url =
      typeof a.browser_download_url === "string" &&
      a.browser_download_url.startsWith(`https://github.com/Kurobanyi/${repo}/releases/download/`)
        ? a.browser_download_url
        : "";
    out.push({
      name: a.name.slice(0, 80),
      size: typeof a.size === "number" && Number.isFinite(a.size) ? a.size : 0,
      sha256,
      digest: `sha256:${sha256}`,
      downloadUrl: url,
    });
  }
  return out;
}

function pickPrimaryInstaller(assets, repo) {
  if (!Array.isArray(assets)) return null;
  const setup = assets.find(
    (a) =>
      a &&
      typeof a.name === "string" &&
      /setup.*\.exe$/i.test(a.name) &&
      !/store-setup/i.test(a.name)
  );
  const primary =
    setup ||
    assets.find((a) => a && typeof a.name === "string" && /\.exe$/i.test(a.name)) ||
    assets.find(
      (a) => a && typeof a.name === "string" && /windows-x64.*\.(tar\.gz|zip)$/i.test(a.name)
    );
  if (!primary) return null;

  const sha256 = extractSha256(primary.digest);
  const url =
    typeof primary.browser_download_url === "string" &&
    primary.browser_download_url.startsWith(`https://github.com/Kurobanyi/${repo}/releases/download/`)
      ? primary.browser_download_url
      : "";

  return {
    assetName: primary.name.slice(0, 80),
    assetSize: formatSizeEs(primary.size),
    assetSha256: sha256,
    digest: sha256 ? `sha256:${sha256}` : "",
    downloadUrl: url,
  };
}

async function handleReleases(request, ctx) {
  const cacheUrl = new URL(request.url);
  cacheUrl.search = "";
  const cacheKey = new Request(cacheUrl.toString(), { method: "GET" });
  const cache = caches.default;

  const cached = await cache.match(cacheKey);
  if (cached) return withSecurityHeaders(cached);

  const result = {};
  await Promise.all(
    REPOS.map(async (repo) => {
      try {
        const res = await fetch(
          `https://api.github.com/repos/Kurobanyi/${repo}/releases?per_page=10`,
          {
            headers: {
              Accept: "application/vnd.github+json",
              "User-Agent": "OtterSolutions-Portal",
            },
            cf: { cacheTtl: CACHE_TTL_SECONDS, cacheEverything: true },
          }
        );
        if (!res.ok) return;
        const list = await res.json();
        if (!Array.isArray(list)) return;
        const stable = list.filter((r) => r && !r.prerelease && !r.draft);
        result[repo] = stable.map((r) => {
          const installer = pickPrimaryInstaller(r.assets, repo);
          const assetDigests = extractAssetDigests(r.assets, repo);
          return {
            tag: typeof r.tag_name === "string" ? r.tag_name.slice(0, 40) : "",
            name: typeof r.name === "string" ? r.name.slice(0, 120) : "",
            date:
              typeof r.published_at === "string"
                ? r.published_at.slice(0, 10)
                : "",
            url:
              typeof r.html_url === "string" &&
              r.html_url.startsWith(`https://github.com/Kurobanyi/${repo}/`)
                ? r.html_url
                : `https://github.com/Kurobanyi/${repo}/releases`,
            ...(installer || {}),
            assets: assetDigests,
            notes: typeof r.body === "string" ? r.body.trim().slice(0, 1200) : "",
          };
        });
      } catch (_) {}
    })
  );

  const hasData = Object.keys(result).length > 0;
  const response = new Response(JSON.stringify(result), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": hasData ? `public, max-age=${CACHE_TTL_SECONDS}` : "no-store",
      ...SECURITY_HEADERS,
    },
  });

  if (hasData) {
    ctx.waitUntil(cache.put(cacheKey, response.clone()));
  }

  return response;
}

export default {
  async fetch(request, env, ctx) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return withSecurityHeaders(
        new Response("Method Not Allowed", {
          status: 405,
          headers: { Allow: "GET, HEAD" },
        })
      );
    }

    const url = new URL(request.url);
    if (
      url.hostname === "www.ottersolutions.org" ||
      url.hostname === "ottersolutions.kitkatpelusa.workers.dev"
    ) {
      url.hostname = "ottersolutions.org";
      url.protocol = "https:";
      return withSecurityHeaders(Response.redirect(url.toString(), 301));
    }
    if (
      url.pathname.split("/").some((seg) => seg.startsWith(".") && seg.length > 0)
    ) {
      return withSecurityHeaders(new Response("Forbidden", { status: 403 }));
    }

    if (url.pathname === "/api/health") {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store",
          ...SECURITY_HEADERS,
        },
      });
    }

    if (url.pathname === "/api/releases") {
      return handleReleases(request, ctx);
    }

    const assetRes = await env.ASSETS.fetch(request);
    return withSecurityHeaders(assetRes);
  },
};
