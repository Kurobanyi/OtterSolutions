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

  function normalizeKind(type) {
    return String(type || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9_-]/g, "");
  }

  function safeUrl(raw, allowedHosts) {
    try {
      const u = new URL(String(raw), window.location.origin);
      if (u.protocol === "https:" && (!allowedHosts || allowedHosts.includes(u.hostname))) {
        return u.href;
      }
      if (u.origin === window.location.origin && u.pathname.startsWith("/")) {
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

  function storeControlHtml(app) {
    if (app.storeStatus === "available" && app.storeUrl) {
      const href = escapeHtml(safeUrl(app.storeUrl, ["apps.microsoft.com"]));
      return `
        <a class="btn btn-md btn-store" href="${href}" target="_blank" rel="noopener noreferrer">
          ${MS_STORE_SVG}
          <span>Microsoft Store</span>
        </a>`;
    }
    return `
      <span class="store-note" role="note" aria-label="${escapeHtml(app.name)} próximamente en Microsoft Store">
        ${MS_STORE_SVG}
        <span>Store · Pronto</span>
      </span>`;
  }

  function previewHtml(app) {
    const p = app.preview;
    if (!p) return "";
    const pills = (p.pills || []).map((x) => `<span class="preview-pill">${escapeHtml(x)}</span>`).join("");
    return `
      <div class="app-preview" aria-label="Vista esquemática de ${escapeHtml(app.name)}">
        <div class="preview-bar">
          <span>${escapeHtml(p.windowTitle)}</span>
          <span class="preview-dots" aria-hidden="true"><span></span><span></span><span></span></span>
        </div>
        <div class="preview-pills">${pills}</div>
        <div class="preview-panes">
          <div class="preview-pane">
            <div class="preview-pane-label">${escapeHtml(p.leftLabel)}</div>
            <pre class="preview-code">${escapeHtml(p.leftCode)}</pre>
          </div>
          <div class="preview-pane">
            <div class="preview-pane-label">${escapeHtml(p.rightLabel)}</div>
            <div class="preview-status">${escapeHtml(p.rightStatus)}</div>
          </div>
        </div>
      </div>`;
  }

  function bindCopyButtons(root) {
    root.querySelectorAll("[data-copy-hash]").forEach((btn) => {
      if (btn.dataset.bound === "1") return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", async () => {
        const hash = btn.dataset.copyHash || "";
        if (!hash) return;
        try {
          await navigator.clipboard.writeText(hash);
          const prev = btn.textContent;
          btn.textContent = "¡Copiado!";
          btn.classList.add("is-copied");
          setTimeout(() => {
            btn.textContent = prev;
            btn.classList.remove("is-copied");
          }, 1800);
        } catch (_) {}
      });
    });
  }

  function bindLogButtons(root) {
    root.querySelectorAll("[data-open-log]").forEach((btn) => {
      if (btn.dataset.bound === "1") return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => openAppModal(btn.dataset.openLog));
    });
  }

  function renderDock() {
    $("suite-dock").innerHTML = window.OTTER_APPS.map(
      (app) => `
      <a class="dock-item" href="#app-${escapeHtml(app.id)}">
        <img src="${escapeHtml(safeUrl(app.logo))}" alt="${escapeHtml(app.name)}" width="48" height="48" />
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
      const dlHref = escapeHtml(safeUrl(app.latestDownloadUrl, ["github.com"]));
      const repoHref = escapeHtml(safeUrl(app.repoUrl, ["github.com"]));
      return `
        <article class="spotlight" id="app-${escapeHtml(app.id)}">
          <div class="spotlight-visual">
            <img class="spotlight-logo" src="${escapeHtml(safeUrl(app.logo))}" alt="Logo de ${escapeHtml(app.name)}" width="128" height="128" />
            <div>
              <div class="spotlight-version">${escapeHtml(app.latestVersion)}</div>
              <div class="spotlight-date">Actualizado ${escapeHtml(app.latestDate)}</div>
              <div class="spotlight-platform">${escapeHtml(app.platform)}</div>
            </div>
          </div>
          <div class="spotlight-content">
            <h3>${escapeHtml(app.name)}</h3>
            <p class="spotlight-tagline">${escapeHtml(app.tagline)}</p>
            <p class="spotlight-summary">${escapeHtml(app.summary)}</p>
            <ul class="spotlight-features">${features}</ul>
            <div class="release-integrity" aria-label="Información e integridad de la descarga">
              <div class="integrity-meta">
                <span class="integrity-pair"><span class="integrity-label">Archivo:</span><span>${escapeHtml(app.assetName || "")}</span></span>
                <span class="integrity-pair"><span class="integrity-label">Tamaño:</span><span>${escapeHtml(app.assetSize || "")}</span></span>
                <span class="integrity-pair"><span class="integrity-label">Verificación:</span><span>${escapeHtml(app.verificationMethod || "")}</span></span>
              </div>
              <div class="integrity-hash-row">
                <div class="integrity-hash-wrap">
                  <span class="integrity-label">SHA-256:</span>
                  <code class="integrity-hash">${escapeHtml(app.assetSha256 || "")}</code>
                </div>
                <button type="button" class="btn-copy-hash" data-copy-hash="${escapeHtml(app.assetSha256 || "")}" aria-live="polite">Copiar SHA-256</button>
              </div>
            </div>
            <div class="spotlight-actions">
              <a class="btn btn-md btn-primary" href="${dlHref}" target="_blank" rel="noopener noreferrer">
                Descargar ${escapeHtml(app.latestVersion)}
              </a>
              ${storeControlHtml(app)}
              <button type="button" class="btn btn-md btn-outline" data-open-log="${escapeHtml(app.id)}">
                Ver changelog
              </button>
              <a class="btn btn-md btn-outline" href="${repoHref}" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </div>
            <p class="smartscreen-note">Aviso de Windows SmartScreen: los instaladores de GitHub no tienen firma EV/OV comercial, por lo que Windows puede mostrar «Editor desconocido». Comprueba el hash con <code>Get-FileHash .\\${escapeHtml(app.assetName || "instalador.exe")}</code> antes de ejecutar.</p>
            ${previewHtml(app)}
          </div>
        </article>`;
    }).join("");

    bindLogButtons(container);
    bindCopyButtons(container);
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
              <img src="${escapeHtml(safeUrl(app.logo))}" alt="" width="26" height="26" />
              <span class="release-app-name">${escapeHtml(app.name)}</span>
              <span class="release-ver">${escapeHtml(rel.version)}</span>
              <span class="release-date">${escapeHtml(rel.date)}</span>
            </div>
            <a class="release-link" href="${escapeHtml(safeUrl(rel.url, ["github.com"]))}" target="_blank" rel="noopener noreferrer">Ver en GitHub</a>
          </div>
          <ul class="release-items">
            ${rel.items
              .map(
                (i) => `<li><span class="kind-pill is-${normalizeKind(i.type)}">${escapeHtml(i.type)}</span><span>${escapeHtml(i.text)}</span></li>`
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
    $("modal-logo").src = safeUrl(app.logo);
    $("modal-logo").alt = app.name;
    $("modal-title").textContent = `${app.name} — Changelog`;
    $("modal-meta").textContent = `${app.changelog.length} versiones publicadas · Última: ${app.latestVersion}`;
    const itemsHtml = app.changelog
      .map(
        (rel) => `
        <article class="release-entry">
          <div class="release-top">
            <div class="release-meta">
              <span class="release-ver">${escapeHtml(rel.version)}</span>
              <span class="release-date">${escapeHtml(rel.date)}</span>
            </div>
            <a class="release-link" href="${escapeHtml(safeUrl(rel.url, ["github.com"]))}" target="_blank" rel="noopener noreferrer">Ver release</a>
          </div>
          <ul class="release-items">
            ${rel.items
              .map(
                (i) => `<li><span class="kind-pill is-${normalizeKind(i.type)}">${escapeHtml(i.type)}</span><span>${escapeHtml(i.text)}</span></li>`
              )
              .join("")}
          </ul>
        </article>`
      )
      .join("");
    $("modal-body").innerHTML = `<div class="timeline">${itemsHtml}</div>`;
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
        const latest = remote[0];
        if (latest.tag && latest.tag !== app.latestVersion) {
          app.latestVersion = String(latest.tag).slice(0, 40);
          app.latestDate = String(latest.date || latest.publishedAt || app.latestDate).slice(0, 20);
          if (latest.assetName) app.assetName = String(latest.assetName).slice(0, 80);
          if (latest.assetSize) app.assetSize = String(latest.assetSize).slice(0, 60);
          if (latest.assetSha256 && /^[a-f0-9]{64}$/i.test(latest.assetSha256)) {
            app.assetSha256 = latest.assetSha256.toLowerCase();
          }
          const candidateUrl = latest.downloadUrl || latest.url;
          if (candidateUrl) {
            const safe = safeUrl(candidateUrl, ["github.com"]);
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
      $("hero-status-text").textContent = `${window.OTTER_APPS.length} apps activas · ${total} versiones publicadas · Licencia MIT`;
    } catch (_) {
      // Mantiene datos locales estáticos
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

    // El HTML ya viene pre-renderizado estáticamente; enlazamos eventos sin provocar parpadeo
    bindLogButtons($("apps-showcase"));
    bindCopyButtons($("apps-showcase"));
    syncLiveReleases();
  }

  init();
})();
