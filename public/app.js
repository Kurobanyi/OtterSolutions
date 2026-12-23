(function () {
  const $ = (id) => document.getElementById(id);
  let activeAppFilter = "all";

  const MS_STORE_SVG =
    '<svg class="store-svg" viewBox="0 0 21 21" aria-hidden="true">' +
    '<rect x="1" y="1" width="9" height="9" fill="#f25022"/>' +
    '<rect x="11" y="1" width="9" height="9" fill="#7fba00"/>' +
    '<rect x="1" y="11" width="9" height="9" fill="#00a4ef"/>' +
    '<rect x="11" y="11" width="9" height="9" fill="#ffb900"/>' +
    "</svg>";

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function safeUrl(raw, allowedHosts) {
    try {
      const u = new URL(String(raw), window.location.origin);
      if (u.protocol === "https:" && (!allowedHosts || allowedHosts.includes(u.hostname))) {
        return u.href;
      }
      if (u.origin === window.location.origin && (u.pathname.startsWith("/img/") || u.pathname.startsWith("/"))) {
        return u.pathname + u.search;
      }
    } catch (_) {}
    return "#";
  }

  function applyTheme(theme) {
    const valid = ["crimson", "light", "dark"];
    const t = valid.includes(theme) ? theme : "crimson";
    document.documentElement.dataset.theme = t;
    $("theme-select").value = t;
  }

  function storeButtonHtml(app) {
    if (app.storeStatus === "available" && app.storeUrl) {
      const href = escapeHtml(safeUrl(app.storeUrl, ["apps.microsoft.com"]));
      return `
        <a class="btn btn-md btn-store" href="${href}" target="_blank" rel="noopener noreferrer">
          ${MS_STORE_SVG}
          <span>Disponible en Microsoft Store</span>
        </a>`;
    }
    return `
      <span class="btn btn-md btn-store is-soon" role="note" aria-label="${escapeHtml(app.name)} próximamente en Microsoft Store">
        ${MS_STORE_SVG}
        <span>Microsoft Store · Pronto</span>
      </span>`;
  }

  function renderDock() {
    $("suite-dock").innerHTML = window.OTTER_APPS.map(
      (app) => `
      <a class="dock-item" href="#app-${escapeHtml(app.id)}">
        <img src="${app.logo}" alt="${escapeHtml(app.name)}" width="44" height="44" />
        <div>
          <div class="dock-name">${escapeHtml(app.name)}</div>
          <div class="dock-ver">${escapeHtml(app.latestVersion)}</div>
        </div>
      </a>`
    ).join("");
  }

  function renderShowcase() {
    const container = $("apps-showcase");
    container.innerHTML = window.OTTER_APPS.map((app) => {
      const features = app.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("");
      return `
        <article class="spotlight" id="app-${escapeHtml(app.id)}">
          <div class="spotlight-visual">
            <img class="spotlight-logo" src="${app.logo}" alt="Logo de ${escapeHtml(app.name)}" width="96" height="96" />
            <div>
              <div class="spotlight-version">${escapeHtml(app.latestVersion)}</div>
              <div class="spotlight-date">Actualizado ${escapeHtml(app.latestDate)}</div>
            </div>
          </div>
          <div class="spotlight-content">
            <h3>${escapeHtml(app.name)}</h3>
            <p class="spotlight-tagline">${escapeHtml(app.tagline)}</p>
            <p class="spotlight-summary">${escapeHtml(app.summary)}</p>
            <ul class="spotlight-features">${features}</ul>
            <div class="release-integrity" aria-label="Información e integridad de la descarga">
              <div class="integrity-row"><span class="integrity-label">Archivo:</span><span>${escapeHtml(app.assetName || "")}</span> · <span class="integrity-label">Tamaño:</span><span>${escapeHtml(app.assetSize || "")}</span></div>
              <div class="integrity-row"><span class="integrity-label">Verificación:</span><span>${escapeHtml(app.verificationMethod || "")}</span></div>
              <div class="integrity-row"><span class="integrity-label">SHA-256:</span><code class="integrity-hash">${escapeHtml(app.assetSha256 || "")}</code></div>
            </div>
            <div class="spotlight-actions">
              <a class="btn btn-md btn-primary" href="${app.latestDownloadUrl}" target="_blank" rel="noopener noreferrer">
                Descargar ${escapeHtml(app.latestVersion)}
              </a>
              ${storeButtonHtml(app)}
              <button type="button" class="btn btn-md btn-outline" data-open-log="${escapeHtml(app.id)}">
                Ver changelog
              </button>
              <a class="btn btn-md btn-outline" href="${app.repoUrl}" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </div>
            <p class="smartscreen-note">Aviso de Windows SmartScreen: los instaladores de GitHub no tienen firma EV/OV comercial, por lo que Windows puede mostrar «Editor desconocido». Verifica el SHA-256 (o la firma Minisign en OtterHTML/OtterOffice) antes de ejecutar.</p>
            <div class="screenshot-slot">Espacio reservado para capturas oficiales de ${escapeHtml(app.name)}</div>
          </div>
        </article>`;
    }).join("");

    container.querySelectorAll("[data-open-log]").forEach((btn) => {
      btn.addEventListener("click", () => openAppModal(btn.dataset.openLog));
    });
  }

  function renderChangelog() {
    document.querySelectorAll("#changelog-tabs .seg-btn").forEach((b) => {
      const active = b.dataset.app === activeAppFilter;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });

    const q = ($("changelog-search").value || "").trim().toLowerCase();
    const entries = [];
    window.OTTER_APPS.forEach((app) => {
      if (activeAppFilter !== "all" && app.id !== activeAppFilter) return;
      app.changelog.forEach((rel) => {
        const hay = `${app.name} ${rel.version} ${rel.date} ${rel.items.map((i) => i.type + " " + i.text).join(" ")}`.toLowerCase();
        if (q && !hay.includes(q)) return;
        entries.push({ app, rel });
      });
    });

    entries.sort((a, b) => (b.rel.date || "").localeCompare(a.rel.date || "") || b.rel.version.localeCompare(a.rel.version));

    const container = $("changelog-list");
    if (!entries.length) {
      container.innerHTML = `<div class="empty-state">No hay versiones que coincidan con «${escapeHtml(q)}».</div>`;
      return;
    }

    container.innerHTML = entries
      .map(
        ({ app, rel }) => `
        <article class="release-entry">
          <div class="release-top">
            <div class="release-meta">
              <img src="${app.logo}" alt="" width="24" height="24" />
              <span class="release-app-name">${escapeHtml(app.name)}</span>
              <span class="release-ver">${escapeHtml(rel.version)}</span>
              <span class="release-date">${escapeHtml(rel.date)}</span>
            </div>
            <a class="release-link" href="${rel.url}" target="_blank" rel="noopener noreferrer">Ver en GitHub</a>
          </div>
          <ul class="release-items">
            ${rel.items
              .map(
                (i) => `<li><span class="kind-pill is-${escapeHtml(i.type.toLowerCase())}">${escapeHtml(i.type)}</span><span>${escapeHtml(i.text)}</span></li>`
              )
              .join("")}
          </ul>
        </article>`
      )
      .join("");
  }

  function openAppModal(appId) {
    const app = window.OTTER_APPS.find((a) => a.id === appId);
    if (!app) return;
    $("modal-logo").src = app.logo;
    $("modal-logo").alt = app.name;
    $("modal-title").textContent = `${app.name} — Changelog`;
    $("modal-meta").textContent = `${app.changelog.length} versiones publicadas · Última: ${app.latestVersion}`;
    $("modal-body").innerHTML = app.changelog
      .map(
        (rel) => `
        <article class="release-entry">
          <div class="release-top">
            <div class="release-meta">
              <span class="release-ver">${escapeHtml(rel.version)}</span>
              <span class="release-date">${escapeHtml(rel.date)}</span>
            </div>
            <a class="release-link" href="${rel.url}" target="_blank" rel="noopener noreferrer">Ver release</a>
          </div>
          <ul class="release-items">
            ${rel.items
              .map(
                (i) => `<li><span class="kind-pill is-${escapeHtml(i.type.toLowerCase())}">${escapeHtml(i.type)}</span><span>${escapeHtml(i.text)}</span></li>`
              )
              .join("")}
          </ul>
        </article>`
      )
      .join("");
    $("app-modal").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    $("app-modal").hidden = true;
    document.body.style.overflow = "";
  }

  async function syncLiveReleases() {
    try {
      const res = await fetch("/api/releases");
      if (!res.ok) return;
      const data = await res.json();
      const map = data && (data.apps || data);
      if (!map || typeof map !== "object") return;

      let updated = false;
      window.OTTER_APPS.forEach((app) => {
        const remote = map[app.id];
        if (!remote || !remote.length) return;
        if (remote[0].tag && remote[0].tag !== app.latestVersion) {
          app.latestVersion = String(remote[0].tag).slice(0, 40);
          app.latestDate = String(remote[0].date || remote[0].publishedAt || app.latestDate).slice(0, 20);
          if (remote[0].url) {
            const safe = safeUrl(remote[0].url, ["github.com"]);
            if (safe !== "#") app.latestDownloadUrl = safe;
          }
          updated = true;
        }
      });

      if (updated) {
        renderDock();
        renderShowcase();
        renderChangelog();
      }
      const total = window.OTTER_APPS.reduce((sum, a) => sum + a.changelog.length, 0);
      $("hero-status-text").textContent = `${window.OTTER_APPS.length} apps activas · ${total} versiones publicadas · MIT`;
    } catch (_) {
      // Mantiene datos locales embebidos
    }
  }

  function init() {
    applyTheme(document.documentElement.dataset.theme || "crimson");
    $("theme-select").addEventListener("change", (e) => {
      applyTheme(e.target.value);
      try {
        localStorage.setItem("ottersolutions_theme", e.target.value);
      } catch (_) {}
    });

    document.querySelectorAll("#changelog-tabs .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeAppFilter = btn.dataset.app;
        renderChangelog();
      });
    });

    $("changelog-search").addEventListener("input", renderChangelog);

    $("modal-close").addEventListener("click", closeModal);
    $("app-modal").addEventListener("click", (e) => {
      if (e.target === $("app-modal")) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !$("app-modal").hidden) closeModal();
    });

    renderDock();
    renderShowcase();
    renderChangelog();
    syncLiveReleases();
  }

  init();
})();
