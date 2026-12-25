(function () {
  const $ = (id) => document.getElementById(id);
  const i18n = window.OTTER_I18N || {
    getLang: () => "es",
    setLang: (l) => l,
    apply: () => {},
    t: (k) => k
  };
  const t = (key, vars) => i18n.t(key, vars);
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
      <span class="store-note" role="note" aria-label="${escapeHtml(app.name)} ${escapeHtml(t("btn_store_soon"))}">
        ${MS_STORE_SVG}
        <span>${escapeHtml(t("btn_store_soon"))}</span>
      </span>`;
  }

  function bindCopyButtons(root) {
    root.querySelectorAll("[data-copy-hash]").forEach((btn) => {
      if (btn.dataset.bound === "1") return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", async () => {
        const hash = btn.dataset.copyHash || "";
        if (!hash) return;
        const prev = btn.textContent;
        try {
          if (!navigator.clipboard || !navigator.clipboard.writeText) {
            throw new Error("Clipboard unavailable");
          }
          await navigator.clipboard.writeText(hash);
          btn.textContent = t("btn_copied");
          btn.classList.remove("is-error");
          btn.classList.add("is-copied");
        } catch (_) {
          // Respaldo visible: selecciona el texto del hash para Ctrl+C
          const codeEl = btn.parentElement && btn.parentElement.querySelector(".integrity-hash");
          if (codeEl && window.getSelection) {
            const range = document.createRange();
            range.selectNodeContents(codeEl);
            const sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(range);
          }
          btn.textContent = t("btn_copy_fallback");
          btn.classList.remove("is-copied");
          btn.classList.add("is-error");
        }
        setTimeout(() => {
          btn.textContent = t("btn_copy_sha") || prev;
          btn.classList.remove("is-copied", "is-error");
        }, 2000);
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

  function renderIndex() {
    $("release-index-list").innerHTML = window.OTTER_APPS.map(
      (app) => `
      <a class="index-row" href="#app-${escapeHtml(app.id)}">
        <img src="${escapeHtml(safeUrl(app.logo))}" alt="${escapeHtml(app.name)}" width="36" height="36" />
        <div>
          <div class="index-name">${escapeHtml(app.name)}</div>
          <div class="index-sub">${escapeHtml(app.shortDesc || app.tagline)}</div>
        </div>
        <span class="index-ver">${escapeHtml(app.latestVersion)}</span>
        <span class="index-size">${escapeHtml(app.shortSize || "")}</span>
      </a>`
    ).join("");
  }

  function renderDossiers() {
    const container = $("apps-list");
    container.innerHTML = window.OTTER_APPS.map((app) => {
      const features = app.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("");
      const dlHref = escapeHtml(safeUrl(app.latestDownloadUrl, ["github.com"]));
      const repoHref = escapeHtml(safeUrl(app.repoUrl, ["github.com"]));
      return `
        <article class="app-dossier" id="app-${escapeHtml(app.id)}">
          <div class="dossier-rail">
            <img class="dossier-logo" src="${escapeHtml(safeUrl(app.logo))}" alt="Logo de ${escapeHtml(app.name)}" width="116" height="116" />
            <div>
              <div class="dossier-ver">${escapeHtml(app.latestVersion)}</div>
              <div class="dossier-date">${escapeHtml(app.latestDate)}</div>
              <div class="dossier-license">${escapeHtml(t("spec_license"))}</div>
            </div>
          </div>
          <div class="dossier-body">
            <div class="dossier-head">
              <h3>${escapeHtml(app.name)}</h3>
              <span class="dossier-tagline">${escapeHtml(app.tagline)}</span>
            </div>
            <p class="dossier-summary">${escapeHtml(app.summary)}</p>
            <table class="spec-table" aria-label="Especificaciones técnicas de ${escapeHtml(app.name)}">
              <tbody>
                <tr><th>${escapeHtml(t("spec_engine"))}</th><td>${escapeHtml(app.runtime)} · ${escapeHtml(app.platform)}</td></tr>
                <tr><th>${escapeHtml(t("spec_installer"))}</th><td><code>${escapeHtml(app.assetName)}</code> · ${escapeHtml(app.assetSize)}</td></tr>
                <tr><th>${escapeHtml(t("spec_integrity"))}</th><td>${escapeHtml(app.verificationMethod)}</td></tr>
                <tr>
                  <th>SHA-256</th>
                  <td>
                    <div class="hash-cell">
                      <code class="integrity-hash">${escapeHtml(app.assetSha256)}</code>
                      <button type="button" class="btn-copy-hash" data-copy-hash="${escapeHtml(app.assetSha256)}" aria-live="polite">${escapeHtml(t("btn_copy_sha"))}</button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
            <ul class="dossier-features">${features}</ul>
            <div class="dossier-actions">
              <a class="btn btn-md btn-primary" href="${dlHref}" target="_blank" rel="noopener noreferrer">
                ${escapeHtml(t("btn_download"))} ${escapeHtml(app.latestVersion)}
              </a>
              ${storeControlHtml(app)}
              <button type="button" class="btn btn-md btn-outline" data-open-log="${escapeHtml(app.id)}">
                ${escapeHtml(t("btn_history"))} (${app.changelog.length})
              </button>
              <a class="btn btn-md btn-outline" href="${repoHref}" target="_blank" rel="noopener noreferrer">
                ${escapeHtml(t("btn_source"))}
              </a>
            </div>
            <p class="smartscreen-note">${escapeHtml(t("smartscreen_prefix"))} <code>Get-FileHash .\\${escapeHtml(app.assetName)}</code>.</p>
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
      container.innerHTML = `<div class="empty-state">${escapeHtml(t("empty_search", { q }))}</div>`;
      return;
    }

    container.innerHTML = entries
      .map(
        ({ app, rel }) => `
        <article class="release-entry">
          <div class="release-top">
            <div class="release-meta">
              <img src="${escapeHtml(safeUrl(app.logo))}" alt="" width="24" height="24" />
              <span class="release-app-name">${escapeHtml(app.name)}</span>
              <span class="release-ver">${escapeHtml(rel.version)}</span>
              <span class="release-date">${escapeHtml(rel.date)}</span>
            </div>
            <a class="release-link" href="${escapeHtml(safeUrl(rel.url, ["github.com"]))}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("release_link"))}</a>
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
    $("modal-title").textContent = `${app.name}${t("modal_title_suffix")}`;
    $("modal-meta").textContent = `${app.changelog.length} · ${app.latestVersion}`;
    const itemsHtml = app.changelog
      .map(
        (rel) => `
        <article class="release-entry">
          <div class="release-top">
            <div class="release-meta">
              <span class="release-ver">${escapeHtml(rel.version)}</span>
              <span class="release-date">${escapeHtml(rel.date)}</span>
            </div>
            <a class="release-link" href="${escapeHtml(safeUrl(rel.url, ["github.com"]))}" target="_blank" rel="noopener noreferrer">Release</a>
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
    const syncEl = $("sync-status");
    try {
      const res = await fetch("/api/releases");
      if (!res.ok) return;
      const data = await res.json();
      const map = data && (data.apps || data);
      if (!map || typeof map !== "object" || Object.keys(map).length === 0) {
        if (syncEl) syncEl.textContent = t("sync_build");
        return;
      }

      let updated = false;
      window.OTTER_APPS.forEach((app) => {
        const remote = map[app.id];
        if (!remote || !remote.length) return;
        const latest = remote[0];
        if (latest.tag && latest.tag !== app.latestVersion) {
          app.latestVersion = String(latest.tag).slice(0, 40);
          app.latestDate = String(latest.date || latest.publishedAt || app.latestDate).slice(0, 20);
          if (latest.assetName) app.assetName = String(latest.assetName).slice(0, 80);
          if (latest.assetSize) {
            app.assetSize = String(latest.assetSize).slice(0, 60);
            app.shortSize = app.assetSize.split(" (")[0];
          }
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
        renderIndex();
        renderDossiers();
        renderChangelog();
      }
      if (syncEl) syncEl.textContent = t("sync_live");
    } catch (_) {
      if (syncEl) syncEl.textContent = t("sync_static");
    }
  }

  function init() {
    i18n.apply(i18n.getLang());
    const langSelect = $("lang-select");
    if (langSelect) {
      langSelect.value = i18n.getLang();
      langSelect.addEventListener("change", (e) => {
        i18n.setLang(e.target.value);
        if (($("changelog-search").value || "").trim() || activeAppFilter !== "all") {
          renderChangelog();
        }
      });
    }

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

    bindLogButtons($("apps-list"));
    bindCopyButtons($("apps-list"));
    syncLiveReleases();
  }

  init();
})();
