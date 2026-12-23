const REPOS = ["OtterHTML", "OtterOffice", "OtterSwiss"];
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
          }
        );
        if (!res.ok) return;
        const list = await res.json();
        if (!Array.isArray(list)) return;
        result[repo] = list.map((r) => ({
          tag: typeof r.tag_name === "string" ? r.tag_name.slice(0, 40) : "",
          date:
            typeof r.published_at === "string"
              ? r.published_at.slice(0, 10)
              : "",
          url:
            typeof r.html_url === "string" &&
            r.html_url.startsWith(`https://github.com/Kurobanyi/${repo}/`)
              ? r.html_url
              : `https://github.com/Kurobanyi/${repo}/releases`,
        }));
      } catch (_) {}
    })
  );

  const response = new Response(JSON.stringify(result), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": `public, max-age=${CACHE_TTL_SECONDS}`,
      ...SECURITY_HEADERS,
    },
  });

  if (Object.keys(result).length > 0) {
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
