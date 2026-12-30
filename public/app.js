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
  let openModalAppId = null;

  const APP_KEY_SUFFIX = {
    OtterHTML: "html",
    OtterOffice: "office",
    OtterSwiss: "swiss",
    OtterUnrar: "unrar"
  };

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

  function normalizeSha256(raw) {
    if (typeof raw !== "string") return "";
    const trimmed = raw.trim();
    const hex = /^sha256:/i.test(trimmed)
      ? trimmed.slice(7).trim().toLowerCase()
      : trimmed.toLowerCase();
    return /^[a-f0-9]{64}$/.test(hex) ? hex : "";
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

  function buildPsHashCmd(assetName) {
    return `Get-FileHash .\\${String(assetName || "")} -Algorithm SHA256`;
  }

  function getLocalizedApp(app) {
    const lang = i18n.getLang();
    if (lang === "es") return app;
    const enBundle = window.OTTER_APPS_EN;
    const enApp = enBundle && enBundle.apps && enBundle.apps[app.id];
    const suffix = APP_KEY_SUFFIX[app.id];
    const dict = lang !== "en" && suffix && i18n.DICTS && i18n.DICTS[lang];
    return {
      ...app,
      shortDesc:
        (dict && dict["index_sub_" + suffix]) ||
        (enApp && enApp.shortDesc) ||
        app.shortDesc,
      tagline:
        (dict && dict["tagline_" + suffix]) ||
        (enApp && enApp.tagline) ||
        app.tagline,
      summary:
        (dict && dict["summary_" + suffix]) ||
        (enApp && enApp.summary) ||
        app.summary,
      runtime: (enApp && enApp.runtime) || app.runtime,
      verificationMethod: (enApp && enApp.verificationMethod) || app.verificationMethod,
      license: (enApp && enApp.license) || app.license,
      highlights: (enApp && Array.isArray(enApp.highlights) && enApp.highlights) || app.highlights,
      quickstart: (enApp && Array.isArray(enApp.quickstart) && enApp.quickstart) || app.quickstart
    };
  }

  function getLocalizedRelease(app, rel) {
    const lang = i18n.getLang();
    if (lang === "es") {
      return {
        ...rel,
        items: rel.items.map((item) => ({
          kind: normalizeKind(item.type),
          label: item.type,
          text: item.liveFallbackTag ? t("release_live_item", { tag: item.liveFallbackTag }) : item.text
        }))
      };
    }
    const enBundle = window.OTTER_APPS_EN;
    const typeMap = (enBundle && enBundle.types) || {};
    const enApp = enBundle && enBundle.apps && enBundle.apps[app.id];
    const enItems = enApp && enApp.changelog && enApp.changelog[rel.version];
    return {
      ...rel,
      items: rel.items.map((item, idx) => ({
        kind: normalizeKind(item.type),
        label: typeMap[item.type] || item.type,
        text:
          (Array.isArray(enItems) && typeof enItems[idx] === "string" && enItems[idx]) ||
          (item.liveFallbackTag ? t("release_live_item", { tag: item.liveFallbackTag }) : item.text)
      }))
    };
  }

  function parseReleaseNotes(notes, tag) {
    const items = [];
    if (typeof notes === "string" && notes.trim()) {
      const lines = notes.split(/\r?\n/);
      for (const raw of lines) {
        const line = raw.trim();
        if (!/^[-*•]\s+/.test(line)) continue;
        const clean = line
          .replace(/^[-*•]\s+/, "")
          .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
          .replace(/[`*_~]/g, "")
          .trim();
        if (clean.length < 4) continue;
        let type = "Nuevo";
        if (/^(fix|fixed|bug|correcci[oó]n)/i.test(clean)) type = "Corrección";
        else if (/^(sec|security|seguridad)/i.test(clean)) type = "Seguridad";
        else if (/^(doc|docs)/i.test(clean)) type = "Docs";
        else if (/^(perf|improv|mejora|refactor|chore)/i.test(clean)) type = "Mejora";
        items.push({ type, text: clean.slice(0, 260) });
        if (items.length >= 4) break;
      }
    }
    if (!items.length) {
      items.push({
        type: "Nuevo",
        text: t("release_live_item", { tag }),
        liveFallbackTag: tag
      });
    }
    return items;
  }

  function applyTheme(theme) {
    const valid = ["crimson", "light", "dark"];
    const next = valid.includes(theme) ? theme : "crimson";
    document.documentElement.dataset.theme = next;
    $("theme-select").value = next;
  }

  function storeControlHtml(app) {
    if (app.storeStatus === "none") return "";
    if (app.storeStatus === "available" && app.storeUrl) {
      const href = escapeHtml(safeUrl(app.storeUrl, ["apps.microsoft.com"]));
      return `
        <a class="btn btn-md btn-store" href="${href}" target="_blank" rel="noopener noreferrer">
          ${MS_STORE_SVG}
          <span>${escapeHtml(t("btn_store"))}</span>
        </a>`;
    }
    return `
      <span class="store-note" role="note" aria-label="${escapeHtml(app.name)} ${escapeHtml(t("btn_store_soon"))}">
        ${MS_STORE_SVG}
        <span>${escapeHtml(t("btn_store_soon"))}</span>
      </span>`;
  }

  function selectFallbackNode(node) {
    if (!node || !window.getSelection) return;
    const range = document.createRange();
    range.selectNodeContents(node);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }

  function attachCopyHandler(btn, textAttr, labelKey, findFallbackEl) {
    if (btn.dataset.bound === "1") return;
    btn.dataset.bound = "1";
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute(textAttr) || "";
      if (!text) return;
      const prev = btn.textContent;
      try {
        if (!navigator.clipboard || !navigator.clipboard.writeText) {
          throw new Error("Clipboard unavailable");
        }
        await navigator.clipboard.writeText(text);
        btn.textContent = t("btn_copied");
        btn.classList.remove("is-error");
        btn.classList.add("is-copied");
      } catch (_) {
        selectFallbackNode(findFallbackEl(btn));
        btn.textContent = t("btn_copy_fallback");
        btn.classList.remove("is-copied");
        btn.classList.add("is-error");
      }
      setTimeout(() => {
        btn.textContent = t(labelKey) || prev;
        btn.classList.remove("is-copied", "is-error");
      }, 2000);
    });
  }

  function bindCopyButtons(root) {
    root.querySelectorAll("[data-copy-hash]").forEach((btn) => {
      attachCopyHandler(btn, "data-copy-hash", "btn_copy_sha", (el) => {
        const cell = el.closest(".hash-cell") || el.parentElement;
        return cell && cell.querySelector(".integrity-hash");
      });
    });

    root.querySelectorAll("[data-copy-cmd]").forEach((btn) => {
      attachCopyHandler(btn, "data-copy-cmd", "btn_copy_cmd", (el) => {
        const dossier = el.closest(".app-dossier");
        return dossier && dossier.querySelector(".smartscreen-cmd");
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
    $("release-index-list").innerHTML = window.OTTER_APPS.map((rawApp) => {
      const app = getLocalizedApp(rawApp);
      return `
      <a class="index-row" href="#app-${escapeHtml(app.id)}">
        <img src="${escapeHtml(safeUrl(app.logo))}" alt="${escapeHtml(app.name)}" width="36" height="36" />
        <div>
          <div class="index-name">${escapeHtml(app.name)}</div>
          <div class="index-sub">${escapeHtml(app.shortDesc || app.tagline)}</div>
        </div>
        <span class="index-ver">${escapeHtml(app.latestVersion)}</span>
        <span class="index-size">${escapeHtml(app.shortSize || "")}</span>
      </a>`;
    }).join("");
  }

  function renderDossiers() {
    const container = $("apps-list");
    container.innerHTML = window.OTTER_APPS.map((rawApp) => {
      const app = getLocalizedApp(rawApp);
      const features = app.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("");
      const dlHref = escapeHtml(safeUrl(app.latestDownloadUrl, ["github.com"]));
      const repoHref = escapeHtml(safeUrl(app.repoUrl, ["github.com"]));
      const releaseHref = escapeHtml(
        safeUrl(
          app.latestReleaseUrl ||
            (app.changelog && app.changelog[0] && app.changelog[0].url) ||
            app.releasesUrl,
          ["github.com"]
        )
      );
      const psCmd = buildPsHashCmd(app.assetName);
      const quickstartHtml =
        Array.isArray(app.quickstart) && app.quickstart.length
          ? `<details class="quickstart-guide"><summary>${escapeHtml(t("quickstart_summary"))}</summary><ol>${app.quickstart
              .map((step) => `<li>${escapeHtml(step)}</li>`)
              .join("")}</ol></details>`
          : "";
      const licenseLabel =
        app.id === "OtterUnrar" ? (app.license || "UnRAR") : t("spec_license");
      const isExeAsset = /\.exe$/i.test(String(app.assetName || ""));
      const assetLabelKey = isExeAsset ? "spec_installer" : "spec_package";
      const smartscreenHtml = isExeAsset
        ? `<p class="smartscreen-note">${escapeHtml(t("smartscreen_prefix"))} <code class="smartscreen-cmd">${escapeHtml(psCmd)}</code>.</p>`
        : "";
      return `
        <article class="app-dossier" id="app-${escapeHtml(app.id)}">
          <div class="dossier-rail">
            <img class="dossier-logo" src="${escapeHtml(safeUrl(app.logo))}" alt="${escapeHtml(app.name)}" width="116" height="116" />
            <div>
              <div class="dossier-ver"><a href="${releaseHref}" target="_blank" rel="noopener noreferrer">${escapeHtml(app.latestVersion)}</a></div>
              <div class="dossier-date">${escapeHtml(app.latestDate)}</div>
              <div class="dossier-license">${escapeHtml(licenseLabel)}</div>
            </div>
          </div>
          <div class="dossier-body">
            <div class="dossier-head">
              <h3>${escapeHtml(app.name)}</h3>
              <span class="dossier-tagline">${escapeHtml(app.tagline)}</span>
            </div>
            <p class="dossier-summary">${escapeHtml(app.summary)}</p>
            <table class="spec-table" aria-label="${escapeHtml(t("dossier_specs_aria", { app: app.name }))}">
              <tbody>
                <tr><th>${escapeHtml(t("spec_engine"))}</th><td>${escapeHtml(app.runtime)} · ${escapeHtml(app.platform)}</td></tr>
                <tr><th>${escapeHtml(t(assetLabelKey))}</th><td><code>${escapeHtml(app.assetName)}</code> · ${escapeHtml(app.assetSize)}</td></tr>
                <tr><th>${escapeHtml(t("spec_integrity"))}</th><td>${escapeHtml(app.verificationMethod)}</td></tr>
                <tr>
                  <th>SHA-256</th>
                  <td>
                    <div class="hash-cell">
                      <code class="integrity-hash">${escapeHtml(app.assetSha256)}</code>
                      <div class="hash-actions">
                        <button type="button" class="btn-copy-hash" data-copy-hash="${escapeHtml(app.assetSha256)}" aria-live="polite">${escapeHtml(t("btn_copy_sha"))}</button>
                        <button type="button" class="btn-copy-cmd" data-copy-cmd="${escapeHtml(psCmd)}" aria-live="polite" aria-label="${escapeHtml(t("btn_copy_cmd_aria"))}" title="${escapeHtml(t("btn_copy_cmd_aria"))}">${escapeHtml(t("btn_copy_cmd"))}</button>
                      </div>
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
            ${smartscreenHtml}
          </div>
          ${quickstartHtml}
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
      app.changelog.forEach((rawRel) => {
        const rel = getLocalizedRelease(app, rawRel);
        const rawHay = rawRel.items.map((i) => i.type + " " + i.text).join(" ");
        const locHay = rel.items.map((i) => i.label + " " + i.text).join(" ");
        const hay = `${app.name} ${rel.version} ${rel.date} ${rawHay} ${locHay}`.toLowerCase();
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
                (i) => `<li><span class="kind-pill is-${escapeHtml(i.kind)}">${escapeHtml(i.label)}</span><span>${escapeHtml(i.text)}</span></li>`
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
    openModalAppId = appId;
    $("modal-logo").src = safeUrl(app.logo);
    $("modal-logo").alt = app.name;
    $("modal-title").textContent = `${app.name}${t("modal_title_suffix")}`;
    $("modal-meta").textContent = `${app.changelog.length} · ${app.latestVersion}`;
    const itemsHtml = app.changelog
      .map((rawRel) => {
        const rel = getLocalizedRelease(app, rawRel);
        return `
        <article class="release-entry">
          <div class="release-top">
            <div class="release-meta">
              <span class="release-ver">${escapeHtml(rel.version)}</span>
              <span class="release-date">${escapeHtml(rel.date)}</span>
            </div>
            <a class="release-link" href="${escapeHtml(safeUrl(rel.url, ["github.com"]))}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("release_link"))}</a>
          </div>
          <ul class="release-items">
            ${rel.items
              .map(
                (i) => `<li><span class="kind-pill is-${escapeHtml(i.kind)}">${escapeHtml(i.label)}</span><span>${escapeHtml(i.text)}</span></li>`
              )
              .join("")}
          </ul>
        </article>`;
      })
      .join("");
    $("modal-body").innerHTML = `<div class="timeline">${itemsHtml}</div>`;
    $("app-modal").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    openModalAppId = null;
    $("app-modal").hidden = true;
    document.body.style.overflow = "";
  }

  function upsertExtraHash(app, version, assetName, rawSha, releaseUrl) {
    const sha256 = normalizeSha256(rawSha);
    if (!sha256) return;
    if (!Array.isArray(app.extraHashes)) app.extraHashes = [];
    const safeRelUrl = safeUrl(releaseUrl || app.releasesUrl, ["github.com"]);
    const finalUrl = safeRelUrl !== "#" ? safeRelUrl : app.releasesUrl;
    const cleanAsset = String(assetName || app.assetName || "").slice(0, 80);
    const cleanVersion = String(version || app.latestVersion || "").slice(0, 40);

    const existing = app.extraHashes.find(
      (item) =>
        item &&
        normalizeSha256(item.sha256 || item.assetSha256 || item.hash) === sha256 &&
        (!cleanAsset || !item.assetName || item.assetName === cleanAsset)
    );
    if (existing) {
      if (!existing.releaseUrl && finalUrl) existing.releaseUrl = finalUrl;
      if (!existing.version && cleanVersion) existing.version = cleanVersion;
      if (!existing.assetName && cleanAsset) existing.assetName = cleanAsset;
      return;
    }

    app.extraHashes.push({
      version: cleanVersion,
      assetName: cleanAsset,
      sha256,
      releaseUrl: finalUrl
    });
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
        if (!Array.isArray(remote) || !remote.length) return;

        remote.forEach((rel) => {
          if (!rel || typeof rel !== "object") return;
          const tag = typeof rel.tag === "string" ? rel.tag.trim().slice(0, 40) : "";
          if (!tag) return;
          const relUrl = safeUrl(rel.url || app.releasesUrl, ["github.com"]);
          const finalRelUrl = relUrl !== "#" ? relUrl : app.releasesUrl;
          const primarySha = normalizeSha256(rel.assetSha256 || rel.digest);

          if (primarySha) {
            upsertExtraHash(app, tag, rel.assetName || app.assetName, primarySha, finalRelUrl);
          }

          if (Array.isArray(rel.assets)) {
            rel.assets.forEach((asset) => {
              if (!asset || typeof asset !== "object") return;
              upsertExtraHash(
                app,
                tag,
                asset.name || rel.assetName || app.assetName,
                asset.sha256 || asset.digest,
                finalRelUrl
              );
            });
          }

          const existingLog = app.changelog.find((c) => c.version === tag);
          if (existingLog) {
            if (primarySha && !existingLog.assetSha256) existingLog.assetSha256 = primarySha;
            if (rel.assetName && !existingLog.assetName) {
              existingLog.assetName = String(rel.assetName).slice(0, 80);
            }
            if (!existingLog.url && finalRelUrl) existingLog.url = finalRelUrl;
          } else {
            app.changelog.unshift({
              version: tag,
              date: String(rel.date || rel.publishedAt || app.latestDate).slice(0, 20),
              url: finalRelUrl,
              assetName: rel.assetName ? String(rel.assetName).slice(0, 80) : "",
              assetSha256: primarySha,
              items: parseReleaseNotes(rel.notes, tag)
            });
            updated = true;
          }
        });

        const latest = remote[0];
        const latestRelUrl = safeUrl(latest.url || app.releasesUrl, ["github.com"]);
        if (latestRelUrl !== "#") {
          app.latestReleaseUrl = latestRelUrl;
        }
        const latestSha = normalizeSha256(latest.assetSha256 || latest.digest);

        if (latest.tag && latest.tag !== app.latestVersion) {
          if (app.assetSha256) {
            upsertExtraHash(
              app,
              app.latestVersion,
              app.assetName,
              app.assetSha256,
              app.latestReleaseUrl || app.releasesUrl
            );
          }
          app.latestVersion = String(latest.tag).slice(0, 40);
          app.latestDate = String(latest.date || latest.publishedAt || app.latestDate).slice(0, 20);
          if (latest.assetName) app.assetName = String(latest.assetName).slice(0, 80);
          if (latest.assetSize) {
            app.assetSize = String(latest.assetSize).slice(0, 60);
            app.shortSize = app.assetSize.split(" (")[0];
          }
          if (latestSha) {
            app.assetSha256 = latestSha;
          }
          const candidateUrl = latest.downloadUrl || latest.url;
          if (candidateUrl) {
            const safe = safeUrl(candidateUrl, ["github.com"]);
            if (safe !== "#") app.latestDownloadUrl = safe;
          }
          updated = true;
        } else if (latestSha && !app.assetSha256) {
          app.assetSha256 = latestSha;
          updated = true;
        }
      });

      if (updated) {
        renderIndex();
        renderDossiers();
        renderChangelog();
        if (openModalAppId && !$("app-modal").hidden) {
          openAppModal(openModalAppId);
        }
      }
      if (syncEl) syncEl.textContent = t("sync_live");
      window.dispatchEvent(new CustomEvent("otter:releases-synced", { detail: { updated } }));
    } catch (_) {
      if (syncEl) syncEl.textContent = t("sync_static");
    }
  }

  function init() {
    const initialLang = i18n.getLang();
    i18n.apply(initialLang);
    renderIndex();
    renderDossiers();
    renderChangelog();

    const langSelect = $("lang-select");
    if (langSelect) {
      langSelect.value = initialLang;
      langSelect.addEventListener("change", (e) => {
        i18n.setLang(e.target.value);
        renderIndex();
        renderDossiers();
        renderChangelog();
        if (openModalAppId && !$("app-modal").hidden) {
          openAppModal(openModalAppId);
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
