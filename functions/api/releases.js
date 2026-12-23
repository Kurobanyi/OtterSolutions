const REPOS = ["OtterHTML", "OtterOffice", "OtterSwiss"];
const CACHE_TTL_SECONDS = 600;

export async function onRequestGet(context) {
  const cacheUrl = new URL(context.request.url);
  cacheUrl.search = "";
  const cacheKey = new Request(cacheUrl.toString(), { method: "GET" });
  const cache = caches.default;

  const cached = await cache.match(cacheKey);
  if (cached) {
    return cached;
  }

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
          date: typeof r.published_at === "string" ? r.published_at.slice(0, 10) : "",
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
      "X-Content-Type-Options": "nosniff",
      "Cross-Origin-Resource-Policy": "same-origin",
    },
  });

  if (Object.keys(result).length > 0) {
    context.waitUntil(cache.put(cacheKey, response.clone()));
  }

  return response;
}
