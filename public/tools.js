(function () {
  var MAX_BACKUP_BYTES = 10 * 1024 * 1024; // 10 MB
  var i18n = window.OTTER_I18N || {
    t: function (k) { return k; }
  };

  var lastShaState = null;
  var lastBackupState = null;

  function $(id) {
    return document.getElementById(id);
  }

  function t(key, vars) {
    return i18n.t(key, vars);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function clearNode(node) {
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function formatBytes(bytes) {
    if (typeof bytes !== "number" || !isFinite(bytes) || bytes < 0) return "";
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  function bufToHex(buffer) {
    var bytes = new Uint8Array(buffer);
    var hex = new Array(bytes.length);
    for (var i = 0; i < bytes.length; i++) {
      hex[i] = bytes[i].toString(16).padStart(2, "0");
    }
    return hex.join("");
  }

  function safeGithubUrl(raw) {
    if (typeof raw !== "string" || !raw.trim()) return "";
    try {
      var u = new URL(raw.trim(), window.location.origin);
      if (u.protocol === "https:" && u.hostname === "github.com") {
        return u.href;
      }
    } catch (_) {}
    return "";
  }

  function findReleaseUrl(app, version) {
    if (Array.isArray(app.changelog) && version) {
      for (var i = 0; i < app.changelog.length; i++) {
        var rel = app.changelog[i];
        if (rel && rel.version === version && rel.url) {
          var found = safeGithubUrl(rel.url);
          if (found) return found;
        }
      }
    }
    if (version && version === app.latestVersion && app.latestReleaseUrl) {
      var latest = safeGithubUrl(app.latestReleaseUrl);
      if (latest) return latest;
    }
    return safeGithubUrl(app.releasesUrl || app.repoUrl || "");
  }

  function collectOfficialHashes() {
    var entries = [];
    var seen = Object.create(null);
    var apps = Array.isArray(window.OTTER_APPS) ? window.OTTER_APPS : [];

    function pushEntry(hash, appName, version, asset, releaseUrl) {
      if (typeof hash !== "string") return;
      var trimmed = hash.trim();
      var normalized = /^sha256:/i.test(trimmed)
        ? trimmed.slice(7).trim().toLowerCase()
        : trimmed.toLowerCase();
      if (!/^[a-f0-9]{64}$/.test(normalized)) return;
      var safeUrl = safeGithubUrl(releaseUrl);
      var key = normalized + "|" + appName + "|" + version;
      if (seen[key]) {
        if (safeUrl && !seen[key].releaseUrl) seen[key].releaseUrl = safeUrl;
        return;
      }
      var entry = {
        hash: normalized,
        app: String(appName || ""),
        version: String(version || ""),
        asset: String(asset || ""),
        releaseUrl: safeUrl
      };
      seen[key] = entry;
      entries.push(entry);
    }

    apps.forEach(function (app) {
      if (!app || typeof app !== "object") return;
      pushEntry(
        app.assetSha256,
        app.name,
        app.latestVersion,
        app.assetName,
        app.latestReleaseUrl || findReleaseUrl(app, app.latestVersion)
      );

      // Soporte opcional para hashes adicionales si el catálogo o /api/releases los expone
      if (Array.isArray(app.extraHashes)) {
        app.extraHashes.forEach(function (item) {
          if (item && typeof item === "object") {
            var itemVer = item.version || app.latestVersion;
            pushEntry(
              item.sha256 || item.assetSha256 || item.hash || item.digest,
              app.name,
              itemVer,
              item.assetName || item.asset || item.name || app.assetName,
              item.releaseUrl || item.url || findReleaseUrl(app, itemVer)
            );
          }
        });
      }

      if (app.hashes && typeof app.hashes === "object") {
        Object.keys(app.hashes).forEach(function (label) {
          var val = app.hashes[label];
          if (typeof val === "string") {
            pushEntry(val, app.name, app.latestVersion, label, findReleaseUrl(app, app.latestVersion));
          } else if (val && typeof val === "object") {
            var valVer = val.version || app.latestVersion;
            pushEntry(
              val.sha256 || val.assetSha256 || val.hash || val.digest,
              app.name,
              valVer,
              val.assetName || val.asset || label,
              val.releaseUrl || val.url || findReleaseUrl(app, valVer)
            );
          }
        });
      }

      if (Array.isArray(app.changelog)) {
        app.changelog.forEach(function (rel) {
          if (!rel || typeof rel !== "object") return;
          pushEntry(
            rel.assetSha256 || rel.sha256 || rel.digest,
            app.name,
            rel.version,
            rel.assetName || app.assetName,
            rel.url || findReleaseUrl(app, rel.version)
          );
        });
      }
    });

    return entries;
  }

  function renderShaResult(state) {
    var resultEl = $("sha-result");
    if (!resultEl) return;
    clearNode(resultEl);
    resultEl.classList.remove("is-match", "is-mismatch", "is-error", "is-loading");

    if (!state) {
      resultEl.hidden = true;
      return;
    }

    resultEl.hidden = false;

    if (state.status === "loading") {
      resultEl.classList.add("is-loading");
      resultEl.appendChild(el("p", "tool-status-msg", t("verify_sha_calculating")));
      if (state.fileName) {
        resultEl.appendChild(
          el("p", "tool-meta", t("verify_sha_file") + ": " + state.fileName + " (" + formatBytes(state.fileSize) + ")")
        );
      }
      return;
    }

    if (state.status === "error") {
      resultEl.classList.add("is-error");
      resultEl.appendChild(el("p", "tool-status-msg", t(state.errorKey)));
      return;
    }

    var metaRow = el("p", "tool-meta");
    metaRow.appendChild(el("strong", "", t("verify_sha_file") + ": "));
    metaRow.appendChild(document.createTextNode(state.fileName + " (" + formatBytes(state.fileSize) + ")"));
    resultEl.appendChild(metaRow);

    var hashLabel = el("p", "tool-meta", t("verify_sha_hash") + ":");
    resultEl.appendChild(hashLabel);
    var hashCode = el("code", "tool-hash-output", state.hash);
    resultEl.appendChild(hashCode);

    if (state.match) {
      resultEl.classList.add("is-match");
      resultEl.appendChild(
        el(
          "p",
          "tool-status-msg",
          t("verify_sha_match", {
            app: state.match.app,
            version: state.match.version,
            asset: state.match.asset || state.fileName
          })
        )
      );
      if (state.match.releaseUrl) {
        var relLink = el("a", "tool-release-link", t("verify_sha_release_notes"));
        relLink.href = state.match.releaseUrl;
        relLink.target = "_blank";
        relLink.rel = "noopener noreferrer";
        resultEl.appendChild(relLink);
      }
    } else {
      resultEl.classList.add("is-mismatch");
      resultEl.appendChild(el("p", "tool-status-msg", t("verify_sha_mismatch")));
    }
  }

  async function verifyShaFile(file) {
    if (!file) return;

    if (!window.crypto || !window.crypto.subtle || typeof window.crypto.subtle.digest !== "function") {
      lastShaState = { status: "error", errorKey: "verify_sha_no_crypto" };
      renderShaResult(lastShaState);
      return;
    }

    lastShaState = {
      status: "loading",
      fileName: file.name,
      fileSize: file.size
    };
    renderShaResult(lastShaState);

    try {
      var arrayBuffer = await file.arrayBuffer();
      var digest = await window.crypto.subtle.digest("SHA-256", arrayBuffer);
      var hex = bufToHex(digest);
      var official = collectOfficialHashes();
      var match = null;
      for (var i = 0; i < official.length; i++) {
        if (official[i].hash === hex) {
          match = official[i];
          break;
        }
      }

      lastShaState = {
        status: "done",
        fileName: file.name,
        fileSize: file.size,
        hash: hex,
        match: match
      };
      renderShaResult(lastShaState);
    } catch (_) {
      lastShaState = { status: "error", errorKey: "verify_sha_error" };
      renderShaResult(lastShaState);
    }
  }

  function initShaVerifier() {
    var dropzone = $("sha-dropzone");
    var fileInput = $("sha-file-input");
    if (!dropzone || !fileInput) return;

    fileInput.addEventListener("change", function () {
      var file = fileInput.files && fileInput.files[0];
      if (file) verifyShaFile(file);
    });

    dropzone.addEventListener("dragover", function (e) {
      e.preventDefault();
      dropzone.classList.add("is-dragover");
    });

    dropzone.addEventListener("dragleave", function (e) {
      if (!dropzone.contains(e.relatedTarget)) {
        dropzone.classList.remove("is-dragover");
      }
    });

    dropzone.addEventListener("drop", function (e) {
      e.preventDefault();
      dropzone.classList.remove("is-dragover");
      var dt = e.dataTransfer;
      var file = dt && dt.files && dt.files[0];
      if (file) verifyShaFile(file);
    });
  }

  function firstString(values) {
    for (var i = 0; i < values.length; i++) {
      var v = values[i];
      if (typeof v === "string" && v.trim()) return v.trim();
    }
    return "";
  }

  function firstNumber(values) {
    for (var i = 0; i < values.length; i++) {
      var v = values[i];
      if (typeof v === "number" && isFinite(v)) return v;
      if (typeof v === "string" && v.trim() !== "" && isFinite(Number(v))) return Number(v);
    }
    return null;
  }

  function countCompleted(val) {
    if (typeof val === "number" && isFinite(val)) return val;
    if (Array.isArray(val)) return val.length;
    if (val && typeof val === "object") {
      var keys = Object.keys(val);
      var count = 0;
      for (var i = 0; i < keys.length; i++) {
        if (val[keys[i]]) count++;
      }
      return count;
    }
    return 0;
  }

  function extractNotes(source, prefix) {
    var out = [];
    if (!source) return out;
    if (Array.isArray(source)) {
      source.forEach(function (item, idx) {
        if (typeof item === "string" && item.trim()) {
          out.push({ label: (prefix ? prefix + " · " : "") + "#" + (idx + 1), text: item.trim() });
        } else if (item && typeof item === "object") {
          var text = firstString([item.note, item.text, item.content, item.value]);
          var label = firstString([item.questionId, item.id, item.title, item.topic]) || ("#" + (idx + 1));
          if (text) out.push({ label: (prefix ? prefix + " · " : "") + label, text: text });
        }
      });
    } else if (typeof source === "object") {
      Object.keys(source).forEach(function (key) {
        var val = source[key];
        if (typeof val === "string" && val.trim()) {
          out.push({ label: (prefix ? prefix + " · " : "") + key, text: val.trim() });
        } else if (val && typeof val === "object") {
          var text = firstString([val.note, val.text, val.content, val.value]);
          if (text) out.push({ label: (prefix ? prefix + " · " : "") + key, text: text });
        }
      });
    }
    return out;
  }

  function extractBookmarks(source, prefix) {
    var out = [];
    if (!source) return out;
    if (Array.isArray(source)) {
      source.forEach(function (item) {
        if (typeof item === "string" && item.trim()) {
          out.push((prefix ? prefix + " · " : "") + item.trim());
        } else if (typeof item === "number" && isFinite(item)) {
          out.push((prefix ? prefix + " · " : "") + String(item));
        } else if (item && typeof item === "object") {
          var label = firstString([item.title, item.questionId, item.id, item.label]);
          if (label) out.push((prefix ? prefix + " · " : "") + label);
        }
      });
    } else if (typeof source === "object") {
      Object.keys(source).forEach(function (key) {
        if (source[key]) {
          out.push((prefix ? prefix + " · " : "") + key);
        }
      });
    }
    return out;
  }

  function parseBackupSummary(data) {
    var stats = data.stats && typeof data.stats === "object" ? data.stats : {};
    var progress = data.progress && typeof data.progress === "object" ? data.progress : {};
    var profile = data.profile && typeof data.profile === "object" ? data.profile : {};
    var user = data.user && typeof data.user === "object" ? data.user : {};

    var app = firstString([
      data.app,
      data.appName,
      data.product,
      data.source,
      data.application
    ]);

    if (!app) {
      if (data.areas && typeof data.areas === "object") {
        app = "OtterOffice";
      } else if (data.html || data.css || data.js || data.completedModules || data.modules) {
        app = "OtterHTML";
      }
    }

    var dateRaw = firstString([
      data.exportedAt,
      data.exportDate,
      data.date,
      data.updatedAt,
      data.savedAt,
      data.timestamp
    ]);
    var dateFormatted = dateRaw;
    if (dateRaw && !isNaN(Date.parse(dateRaw))) {
      dateFormatted = new Date(dateRaw).toISOString().slice(0, 16).replace("T", " ");
    } else if (typeof data.timestamp === "number" && isFinite(data.timestamp)) {
      dateFormatted = new Date(data.timestamp).toISOString().slice(0, 16).replace("T", " ");
    }

    var name = firstString([
      data.name,
      data.userName,
      data.username,
      data.studentName,
      data.displayName,
      profile.name,
      user.name
    ]);

    var xp = firstNumber([data.xp, data.totalXp, stats.xp, progress.xp]);
    var streak = firstNumber([data.streak, data.racha, stats.streak, progress.streak]);
    var modules = countCompleted(
      data.completedModules !== undefined
        ? data.completedModules
        : data.modulesCompleted !== undefined
          ? data.modulesCompleted
          : data.completed !== undefined
            ? data.completed
            : progress.completedModules !== undefined
              ? progress.completedModules
              : data.modules
    );

    var notes = extractNotes(data.notes, "");
    var bookmarks = extractBookmarks(data.bookmarks || data.marked || data.marcadas, "");

    if (data.areas && typeof data.areas === "object") {
      var xpSum = 0;
      var hasAreaXp = false;
      var maxStreak = 0;
      var hasAreaStreak = false;
      var areaModules = 0;

      Object.keys(data.areas).forEach(function (areaKey) {
        var area = data.areas[areaKey];
        if (!area || typeof area !== "object") return;
        var aStats = area.stats && typeof area.stats === "object" ? area.stats : {};
        var aProg = area.progress && typeof area.progress === "object" ? area.progress : {};

        var aXp = firstNumber([area.xp, area.totalXp, aStats.xp, aProg.xp]);
        if (aXp !== null) {
          xpSum += aXp;
          hasAreaXp = true;
        }
        var aStreak = firstNumber([area.streak, area.racha, aStats.streak, aProg.streak]);
        if (aStreak !== null && aStreak > maxStreak) {
          maxStreak = aStreak;
          hasAreaStreak = true;
        }
        areaModules += countCompleted(
          area.completedModules !== undefined
            ? area.completedModules
            : area.modulesCompleted !== undefined
              ? area.modulesCompleted
              : area.completed !== undefined
                ? area.completed
                : aProg.completedModules !== undefined
                  ? aProg.completedModules
                  : area.modules
        );
        notes = notes.concat(extractNotes(area.notes, areaKey));
        bookmarks = bookmarks.concat(extractBookmarks(area.bookmarks || area.marked || area.marcadas, areaKey));
      });

      if (xp === null && hasAreaXp) xp = xpSum;
      if (streak === null && hasAreaStreak) streak = maxStreak;
      if (modules === 0 && areaModules > 0) modules = areaModules;
    }

    return {
      app: app || t("verify_backup_unknown"),
      date: dateFormatted || t("verify_backup_unknown"),
      name: name || t("verify_backup_unknown"),
      xp: xp !== null ? xp : 0,
      streak: streak !== null ? streak : 0,
      modules: modules,
      notes: notes,
      bookmarks: bookmarks
    };
  }

  function renderBackupResult(state) {
    var resultEl = $("backup-result");
    if (!resultEl) return;
    clearNode(resultEl);
    resultEl.classList.remove("is-error", "is-ready");

    if (!state) {
      resultEl.hidden = true;
      return;
    }

    resultEl.hidden = false;

    if (state.status === "error") {
      resultEl.classList.add("is-error");
      resultEl.appendChild(el("p", "tool-status-msg", t(state.errorKey)));
      return;
    }

    resultEl.classList.add("is-ready");
    var summary = state.summary;

    var grid = el("dl", "backup-stats-grid");
    var fields = [
      { label: t("verify_backup_app"), value: summary.app },
      { label: t("verify_backup_date"), value: summary.date },
      { label: t("verify_backup_name"), value: summary.name },
      { label: t("verify_backup_xp"), value: String(summary.xp) },
      { label: t("verify_backup_streak"), value: String(summary.streak) + " " + t("verify_backup_days") },
      { label: t("verify_backup_modules"), value: String(summary.modules) }
    ];

    fields.forEach(function (field) {
      var card = el("div", "backup-stat");
      card.appendChild(el("dt", "", field.label));
      card.appendChild(el("dd", "", field.value));
      grid.appendChild(card);
    });
    resultEl.appendChild(grid);

    var notesBox = el("div", "backup-notes-box");
    notesBox.appendChild(el("h4", "", t("verify_backup_notes")));

    if (summary.notes.length === 0 && summary.bookmarks.length === 0) {
      notesBox.appendChild(el("p", "tool-meta", t("verify_backup_notes_empty")));
    } else {
      if (summary.notes.length > 0) {
        var noteList = el("ul", "backup-notes-list");
        summary.notes.slice(0, 50).forEach(function (n) {
          var li = el("li", "");
          li.appendChild(el("span", "backup-note-key", n.label + ": "));
          li.appendChild(document.createTextNode(n.text));
          noteList.appendChild(li);
        });
        notesBox.appendChild(noteList);
      }

      if (summary.bookmarks.length > 0) {
        var bmTitle = el("p", "backup-bm-title", t("verify_backup_bookmarks") + " (" + summary.bookmarks.length + ")");
        notesBox.appendChild(bmTitle);
        var bmList = el("div", "backup-bm-list");
        summary.bookmarks.slice(0, 50).forEach(function (bm) {
          bmList.appendChild(el("span", "backup-bm-pill", bm));
        });
        notesBox.appendChild(bmList);
      }
    }
    resultEl.appendChild(notesBox);

    var actions = el("div", "backup-actions no-print");
    var printBtn = el("button", "btn btn-sm btn-primary", t("verify_backup_print"));
    printBtn.type = "button";
    printBtn.addEventListener("click", function () {
      window.print();
    });

    var clearBtn = el("button", "btn btn-sm btn-outline", t("verify_backup_clear"));
    clearBtn.type = "button";
    clearBtn.addEventListener("click", function () {
      var input = $("backup-file-input");
      if (input) input.value = "";
      lastBackupState = null;
      renderBackupResult(null);
    });

    actions.appendChild(printBtn);
    actions.appendChild(clearBtn);
    resultEl.appendChild(actions);
  }

  async function handleBackupFile(file) {
    if (!file) return;

    var lowerName = String(file.name || "").toLowerCase();
    var isJsonType = file.type === "application/json" || file.type === "text/json";
    if (!lowerName.endsWith(".json") && !isJsonType) {
      lastBackupState = { status: "error", errorKey: "verify_backup_err_type" };
      renderBackupResult(lastBackupState);
      return;
    }

    if (file.size > MAX_BACKUP_BYTES) {
      lastBackupState = { status: "error", errorKey: "verify_backup_err_size" };
      renderBackupResult(lastBackupState);
      return;
    }

    try {
      var text = await file.text();
      var parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Invalid root");
      }
      lastBackupState = {
        status: "ready",
        summary: parseBackupSummary(parsed),
        raw: parsed
      };
      renderBackupResult(lastBackupState);
    } catch (_) {
      lastBackupState = { status: "error", errorKey: "verify_backup_err_parse" };
      renderBackupResult(lastBackupState);
    }
  }

  function initBackupViewer() {
    var input = $("backup-file-input");
    if (!input) return;

    input.addEventListener("change", function () {
      var file = input.files && input.files[0];
      if (file) handleBackupFile(file);
    });
  }

  function init() {
    initShaVerifier();
    initBackupViewer();

    var langSelect = $("lang-select");
    if (langSelect) {
      langSelect.addEventListener("change", function () {
        if (lastShaState) renderShaResult(lastShaState);
        if (lastBackupState) {
          if (lastBackupState.status === "ready" && lastBackupState.raw) {
            lastBackupState.summary = parseBackupSummary(lastBackupState.raw);
          }
          renderBackupResult(lastBackupState);
        }
      });
    }

    window.addEventListener("otter:releases-synced", function () {
      if (!lastShaState || lastShaState.status !== "done" || !lastShaState.hash) return;
      var official = collectOfficialHashes();
      var match = null;
      for (var i = 0; i < official.length; i++) {
        if (official[i].hash === lastShaState.hash) {
          match = official[i];
          break;
        }
      }
      if (match) {
        lastShaState.match = match;
        renderShaResult(lastShaState);
      }
    });
  }

  init();
})();
