window.OTTER_APPS_EN = {
  types: {
    Nuevo: "New",
    Mejora: "Improved",
    "Corrección": "Fixed",
    Seguridad: "Security",
    Docs: "Docs",
    Verificado: "Verified"
  },
  apps: {
    OtterHTML: {
      shortDesc: "HTML5, CSS3, JS · 21 modules + 310 challenges",
      tagline: "Learn HTML5, CSS3 and JavaScript from scratch",
      runtime: "Tauri v2 + Rust (system WebView2)",
      verificationMethod: "Minisign signature (.sig) + SHA-256",
      summary:
        "Local desktop app for beginners. Learning works offline; it connects only to GitHub Releases to check for Minisign-signed updates.",
      highlights: [
        "Step 0 covering the logic behind HTML plus 21 guided modules (HTML5, CSS3, and JS)",
        "Global Ctrl+K search, local study heatmap, and timed mock exam (20 questions · 15 min)",
        "Real responsive preview (375/768/1280 px with transform scaling), CSS Inspector, 8 DOM/JS challenges, and pure .zip export",
        "310 daily challenges, mistake review (0→1→2), and weak-spot tracking by topic",
        "Per-question notes & bookmarks in local JSON backup + printable HTML completion certificate",
        "10-language UI, automated CI tests, and release notes from CHANGELOG"
      ],
      quickstart: [
        "Install the .exe and verify the SHA-256 hash for extra assurance.",
        "Start with Step 0 and progress through HTML → CSS → JS (or jump with Ctrl+K).",
        "Use the Lab (responsive preview, DOM/JS challenges, CSS Inspector, .zip export) and the Mock Exam to practice."
      ],
      changelog: {
        "v1.8.0": [
          "Global Ctrl+K search, responsive preview (100%, 1280, 768, and 375 px), pure .zip export (HTML/CSS/JS), English challenge copy, and local study heatmap.",
          "splitHtmlCssJs checks real <link>/<script> tags, respects HTML comments, and skips JSON-LD/module scripts; responsive preview renders real widths scaled with transform.",
          "Automated scripts/test-split-html.mjs test suite integrated into CI."
        ],
        "v1.7.0": [
          "Mock-exam history with evolution bar chart (last 20 attempts) and keyboard shortcuts (1–4, Enter, S) across Daily, Review, and Mock Exam.",
          "3 combined guided mini-projects (To-Do List, Calculator, and Live Search Filter) with automatic checklist and .html export.",
          "English introductory content (Step 0 and all 21 module titles/summaries) when English is selected."
        ],
        "v1.6.0": [
          "Interface available in all 10 suite languages (ES, EN, PT, FR, DE, IT, JA, ZH, LT, HI) with a Spanish educational-content notice.",
          "Interactive CSS Inspector (Flexbox, Grid, and Box Model) with live preview, Copy CSS, and Insert into editor.",
          "3 new hands-on JavaScript sandbox challenges (5 → 8: .filter, input event, and localStorage) plus automatic CI release notes."
        ],
        "v1.5.0": [
          "Timed mock exam (20 questions · 15 min) filterable by track with auto-submit, score breakdown, and mistake review.",
          "5 hands-on challenges evaluated with DOMParser/sandboxed iframe, 4 exportable (.html) templates, and a live basic accessibility linter.",
          "Personal notes and per-question bookmarks integrated into JSON backups (compatible with previous backups)."
        ],
        "v1.4.0": [
          "Local JSON backup (export/import progress and draft), mistake review (0→1→2), weak spots by topic, and printable HTML certificate.",
          "Automated CI question validation (scripts/validate-questions.mjs), balanced distractors, and GitHub Issues error reporting link.",
          "Tauri CSP policy, backwards-compatible ID import, and SmartScreen notice in README."
        ],
        "v1.3.0": [
          "Added “Step 0: The logic behind HTML” section before the module grid (DOM tree, semantic meaning, and HTML/CSS/JS separation).",
          "Version and metadata update with Minisign signature and latest.json."
        ],
        "v1.2.1": [
          "Renamed the “Cheat sheet” section to “Commands” across the entire interface and documentation.",
          "First end-to-end verified update delivered via the built-in auto-updater."
        ],
        "v1.2.0": [
          "Native Minisign-signed auto-updater, non-intrusive notice, and “Check for updates” button.",
          "Dark theme and blue eye-comfort theme with accessible contrast and flicker-free startup.",
          "Included serde_json and encrypted Minisign key in the automated build workflow."
        ],
        "v1.1.1": [
          "Real Tab (2-space indent, multiline) and Shift+Tab support in practice and Lab editors without losing focus."
        ],
        "v1.1.0": [
          "Converted into a native Windows desktop app with its own window, NSIS installer, and portable executable."
        ],
        "v1.0.0": [
          "Initial release with 21 modules, 310 daily challenges, 30 avatars, top progress bar, and Web Audio chime."
        ]
      }
    },
    OtterOffice: {
      shortDesc: "Office, Access, Power BI · 32 modules + 930 challenges",
      tagline: "Study Microsoft Office, Access, Power BI and Fabric",
      runtime: "Tauri v2 + Rust (system WebView2)",
      verificationMethod: "Minisign signature (.sig) + SHA-256",
      summary:
        "Local study guide for Office, Access, and Power BI & Fabric with 32 modules, an offline Excel/SQL/DAX lab with SVG charts, and 930 daily challenges. Works offline; connects to GitHub Releases only to check for Minisign-signed updates.",
      highlights: [
        "Global Ctrl+K search, per-area study heatmap, and timed mock exam (30 questions · 25 min) with Guided Study",
        "Offline lab for Excel 5×5 spreadsheet, SQL (Access), DAX (Power BI), RFC 4180 CSV, and SVG charts with negative values",
        "Searchable quick-reference sheet with 42 shortcuts/formulas and Copy button",
        "32 guided modules and 930 shuffled challenges with balanced distractors and CI checks",
        "Per-question notes/bookmarks, JSON backup, and printable HTML completion certificate",
        "10-language UI and official MOS, PL-900, PL-300, DP-600, and DP-700 links (Dec 2026)"
      ],
      quickstart: [
        "Install the .exe and choose your starting track (Office, Access, or Power BI & Fabric).",
        "Practice in the Lab (5×5 spreadsheet, SQL, DAX, CSV/SVG charts) or press Ctrl+K to jump straight to any module.",
        "Take a 30-question Mock Exam (with Guided Study mode) and save your JSON backup regularly."
      ],
      changelog: {
        "v2.5.1": [
          "Native Windows file dialogs (SaveFileDialog / OpenFileDialog) for exporting and importing JSON progress backups up to 10 MB in Tauri v2, keeping browser fallback.",
          "Safe native opening of official certification links (learn.microsoft.com) and GitHub Issues reports via open_external_url."
        ],
        "v2.5.0": [
          "Global Ctrl+K search, offline SVG Charts tab (bar, line, and pie), RFC 4180 CSV export, random practice datasets, and per-area study heatmap.",
          "Strict numeric parser (parseChartNumber) handling decimal commas/dots, thousands separators, and currency; negative values plotted below a zero baseline in bars/lines (excluded with notice in pie); numeric-only default column picker.",
          "Automated scripts/test-charts.mjs test suite integrated into CI."
        ],
        "v2.4.0": [
          "Interactive 5×5 spreadsheet (A1:E5) in the Lab with a safe no-eval formula engine (=SUM, =AVERAGE, =IF, =COUNTIF, arithmetic, and cycle detection).",
          "Executable SQL queries on user-imported CSV tables (SELECT, WHERE, ORDER BY, LIMIT) with safely escaped results.",
          "Per-area mock-exam history with SVG chart, keyboard shortcuts (1–4, Enter, S), and English translations for areas and all 32 modules."
        ],
        "v2.3.0": [
          "Interface available in all 10 suite languages (ES, EN, PT, FR, DE, IT, JA, ZH, LT, HI) with a Spanish educational-content notice.",
          "DAX (Power BI) tab with 5 exercises (CALCULATE, SUMX, RELATED, FILTER, DIVIDE) and custom CSV importer in the Lab.",
          "Guided Study mode in the timed Mock Exam and automatic release notes from CHANGELOG.md."
        ],
        "v2.2.0": [
          "Timed certification mock exam per area (30 questions · 25 min) with topic breakdown and mistakes-only review.",
          "Offline Lab with 6 Excel formula exercises (ES/EN), 5 SQL queries (Access), and a searchable 42 shortcuts/formulas reference with Copy button.",
          "Personal notes and per-question bookmarks saved per area in JSON backups."
        ],
        "v2.1.0": [
          "Local JSON backup (export/import), per-area mistake review (0→1→2), weak spots, and printable personal HTML certificate (no Microsoft logos).",
          "Options shuffled with mulberry32 preserving original indices, 3,021 hand-rewritten distractors by topic, and strict CI validator.",
          "GitHub Issues link for question bug reports, certification verification date (Dec 2026), transparent PNG logo, and Tauri CSP."
        ],
        "v2.0.0": [
          "Evolved from OtterBI to OtterOffice with a new logo, native icons, and personalized welcome picker.",
          "Complete Microsoft Office track (core logic, 8 modules, 20 commands, and 310 unique daily challenges).",
          "Complete Microsoft Access track (relational logic, 8 modules, 20 SQL/function commands, and 310 unique daily challenges).",
          "Official Microsoft Learn overviews and links for MO-110, MOS Associate, MOS Expert, and MO-500."
        ],
        "v1.0.0": [
          "Initial release as OtterBI: Power BI logic, 16 PL-300 & Fabric (DP-600/DP-700) modules, 310 daily challenges, 40 DAX/M commands, and signed auto-updater."
        ]
      }
    },
    OtterSwiss: {
      shortDesc: "Maintenance, S.M.A.R.T., 3D, encrypted RAR & GPU Player",
      tagline: "Optimization, diagnostics, archives, 3D and multimedia suite",
      runtime: "Native Win32 Rust + Dioxus 0.7 (OtterUnrar SIMD + libmpv + VapourSynth + RIFE + FFmpeg)",
      verificationMethod: "SHA-256 (GitHub) / Official MSIX channel (Microsoft Store)",
      summary:
        "Native Win32 tool featuring transactional optimization with rollback, parallel and password-protected (-p / -hp) .rar extraction via SIMD-accelerated OtterUnrar, quick profiles with history, hardware and S.M.A.R.T./NVMe inspector, thermal monitor, safe cleaner, offline 3D viewer/editor, and satellite players with live RIFE 4.17 Lite + FSR Vulkan.",
      highlights: [
        "Parallel native .rar extraction (up to 8 threads, SIMD/AES & -p / -hp password prompts) via OtterUnrar",
        "Transactional optimization with atomic backup (backup.json) and rollback",
        "Quick profiles in Tools (cleanup, power plan, report) with session history and undo",
        "Global Ctrl+K search with Otter Suite Hub and optional shared suite profile (OtterSuite\\prefs.json)",
        "Explorer context menu for both Program Files (HKLM) and per-user (HKCU) installs",
        "OtterSwiss Player with live RIFE 4.17 Lite + FSR Vulkan (810p → 60 FPS), GPU Oversample, and offline RIFE (.mkv)",
        "10 languages (ES, EN, PT, FR, DE, IT, JA, ZH, LT, HI) and WinGet manifest + submission script"
      ],
      quickstart: [
        "Install from GitHub or Microsoft Store (works in both Program Files and per-user installs).",
        "Use “Extract here with OtterSwiss” on .zip or .rar files (including password-protected or -hp RARs) to open the compact extraction window.",
        "Press Ctrl+K to jump straight to any tool, quick profile, or Otter suite app."
      ],
      changelog: {
        "v8.2.0": [
          "Full password support for RAR archives (including -hp encrypted headers and RAR 3/4 CRC detection) with ES/EN password prompts in Archiver and MiniArchive without persisting secrets.",
          "Updated OtterUnrar engine to v1.0.0 with SIMD/AES acceleration (aes, cbc, crc32fast, sha2, blake2s_simd at opt-level = 3) and removed per-file sync_all() while keeping atomic staging (100× faster on thousands of small files).",
          "Added Apache-2.0 attribution for rars-crypto and full third-party notices for accelerated crypto dependencies."
        ],
        "v8.1.1": [
          "Parallel RAR extraction and verification with up to 8 workers within memory budget, enforcing global quota and solid-chain dictionary order."
        ],
        "v8.1.0": [
          "RIFE 4.17 Lite with adaptive 810p → 60 FPS live inference for CFR sources plus experimental native FSR Vulkan (EASU + RCAS on VkMat) in OtterSwiss Player."
        ],
        "v8.0.1": [
          "Explorer context menu for .rar and other archives (.zip, .rar, .7z, .tar, .tar.gz, .tgz): registered by default in the Inno Setup installer (archivemenu task) and fixed is_installed_in_hive to detect outdated menus after upgrading from v7.x."
        ],
        "v8.0.0": [
          "Integrated OtterUnrar (0.2.0, pure Rust with zero external dependencies) natively to extract .rar archives (RAR 1.4, 1.5–4.x, 5.0/7.0, and SFX) without RAR compression.",
          "Reused the existing .zip mini extraction window (MiniArchiveView) and archiver workflow for .rar, including Explorer context menu integration and ES/EN strings."
        ],
        "v7.9.0": [
          "Audio/subtitle track pickers (aid/sid), external + Sub loader (.srt/.ass/.vtt), and local playback resume history (player_history.json) in OtterSwiss Player.",
          "Built-in Test RIFE benchmark (RifeAutoTest) evaluating 1080p then 720p via the real-time watchdog before recommending the best live mode.",
          "Optional shared Otter Suite preferences profile (%LOCALAPPDATA%\\OtterSuite\\prefs.json) in Settings across all 10 languages, updated 6 translated READMEs, and scripts/submit-winget.ps1."
        ],
        "v7.8.1": [
          "Live RIFE watchdog fix (ERR-32): drops estimated-vf-fps and falls back to GPU Oversample if time-pos advances <85% of real time × speed or frame-drop-count rises continuously for 5 s."
        ],
        "v7.8.0": [
          "Live RIFE mode inside mpv via portable VapourSynth (<exe>\\vs\\) with LoadLibraryExW verified loading, 720p cap toggle, and automatic HDR safeguard.",
          "Simplified SmoothMotion (removed OtterMotion FG; GPU Oversample default with display-vdrop), offline RIFE MKV output preserving subtitles/attachments, and sample-based disk-space estimation."
        ],
        "v7.7.0": [
          "“Otter Suite” card in Tools with local install detection in %LOCALAPPDATA%\Programs / Program Files plus direct local launch from Ctrl+K.",
          "JSON preferences export and import (language and theme) in Settings across all 10 languages."
        ],
        "v7.6.0": [
          "Otter Suite Hub in Ctrl+K (OtterSolutions, OtterHTML, and OtterOffice) across all 10 languages using safe open_external_url.",
          "External binary caching (libmpv, RIFE, and FFmpeg) in the release workflow using actions/cache@v4."
        ],
        "v7.5.0": [
          "Quick profiles in Tools (quick cleanup, power plan, JSON report) with session history and one-click undo.",
          "WinGet singleton manifest ready (packaging/winget/Kurobanyi.OtterSwiss.yaml) and docs/WINGET.md guide.",
          "Faster CI downloads and extraction ($ProgressPreference='SilentlyContinue' and ZipFile::ExtractToDirectory)."
        ],
        "v7.4.1": [
          "Explorer context menu now supports per-user installs (%LOCALAPPDATA%\\Programs) by registering under HKCU\\Software\\Classes without elevation, keeping SEC-13 intact for HKLM/Program Files."
        ],
        "v7.4.0": [
          "Global Ctrl+K search (CommandPalette) to navigate across all 14 sections, case- and accent-insensitive.",
          "Expanded to 10 languages by adding Lithuanian (LT) and Hindi (HI) across the entire interface.",
          "Installer enforces legal files and the release workflow reuses ensure-libmpv.ps1."
        ],
        "v7.3.2": [
          "Pinned versions with mandatory SHA-256 verification for libmpv, FFmpeg, and RIFE, trimming the RIFE bundle to shrink the installer from 473 MB to 135 MB.",
          "Full license texts (LGPL/GPL/MIT), truthful PRIVACY.md linked from Settings, and “FSR-style / Anime4K-style” labels with AMD CAS (MIT) attribution.",
          "Updated serde and serde_json in Cargo.lock to resolve RustSec advisories."
        ],
        "v7.3.1": [
          "Automatic bundling of RIFE NCNN (rife-v4.6, rife-anime) and FFmpeg LGPL x64 inside the installer and Store package.",
          "Updated Microsoft Store listings with descriptions, features, and release notes."
        ],
        "v7.3.0": [
          "Standalone offline 3D viewer and editor (--viewer3d) with orbit camera, shading modes, rotation, scaling, and normal inversion."
        ],
        "v7.2.3": [
          "Deep shader cache cleanup (DirectX, NVIDIA, AMD) and WinSxS component cleanup via DISM.",
          "Power plan selector with backup to restore the previous plan."
        ],
        "v7.2.1": [
          "Fixed duplicate-key panic in the Monitor network connections table (UI-27)."
        ],
        "v7.2.0": [
          "Live SVG charts (last 60 s) for CPU and RAM with highlighting for the selected process.",
          "Retro themes and classic reactive visualizers in OtterSwiss Audio."
        ],
        "v7.1.1": [
          "Expanded to 8 languages (ES, EN, PT, FR, DE, IT, JA, ZH) and custom installers with official artwork."
        ],
        "v7.1.0": [
          "Local RIFE NCNN neural frame interpolation (AI 2x) in OtterSwiss Player with upfront GPU/VRAM usage notice."
        ],
        "v7.0.0": [
          "Dual separately built editions: GitHub (with auto-updater) and Microsoft Store (official MSIX channel)."
        ]
      }
    },
    OtterUnrar: {
      shortDesc: "Native RAR 1.4–7.0 extractor in Rust with SIMD/AES",
      tagline: "Pure-Rust port of UnRAR 7.2.4 (read and extract only)",
      runtime: "Native Rust with SIMD/AES acceleration (cross-platform CLI & engine in OtterSwiss v8.0+)",
      verificationMethod: "SHA-256 + SHA256SUMS (GitHub Releases)",
      license: "UnRAR (read/extract only)",
      summary:
        "Rust port of UnRAR 7.2.4 focused strictly on reading, verifying, and extracting RAR archives (no RAR compression), with optional SIMD/crypto acceleration (AES-NI/ARMv8, CRC32, SHA-2, and BLAKE2sp). Available as a cross-platform CLI and embedded natively inside OtterSwiss v8.0+.",
      highlights: [
        "Supports RAR 1.4, 1.5–4.x, 5.0/7.0, solid archives, split volumes, and SFX",
        "SIMD & crypto acceleration (AES, CBC, CRC32, SHA-2, BLAKE2sp) plus zero-dep portable mode",
        "LZ/Huffman decoders, safe PPMd without unsafe code, RAR3 VM filters, and -p / -hp encryption",
        "Path traversal protection, safe link handling, and strict memory/disk resource limits",
        "Lightweight binaries (~0.5 MB) for Windows x64, Linux x64/ARM64, and macOS x64/ARM64"
      ],
      quickstart: [
        "Download the .tar.gz package for your platform and verify its SHA-256 against SHA256SUMS.",
        "Run `OtterUnrar l archive.rar` to list, `t -mt4` to test in parallel, or `x archive.rar dest/` to extract.",
        "On Windows it is also built right into OtterSwiss v8.2.0+."
      ],
      changelog: {
        "v1.1.0": [
          "Published all 5 official platform binaries (Windows x64, Linux x64/ARM64, and macOS x64/ARM64) with verified SHA256SUMS, official artwork, and unified CHANGELOG.md.",
          "Added explicit Apache-2.0 attribution for rars-crypto in THIRD-PARTY-NOTICES.txt alongside full notices for accelerated dependencies."
        ],
        "v1.0.0": [
          "First stable release for Windows x64, Linux x64/ARM64, and macOS x64/ARM64 with full RAR 1.4–7.0, SFX, unknown-size RAR5 entries, RAR3 UTF-16 names, and split-volume extraction support.",
          "Embedded natively inside OtterSwiss v8.0+ to extract .rar files using the same window as .zip."
        ],
        "v0.2.0": [
          "Parallel extraction, RAR 3/4 & RAR5 encryption (-p/-hp), RAR3 VM filters, SFX/link reading, and optional SIMD/AES acceleration."
        ]
      }
    }
  }
};
