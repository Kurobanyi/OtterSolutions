window.OTTER_APPS = [
  {
    id: "OtterHTML",
    name: "OtterHTML",
    shortDesc: "HTML5, CSS3, JS · 21 módulos + 310 retos",
    tagline: "Aprende HTML5, CSS3 y JavaScript desde cero",
    logo: "/img/otterhtml.png?v=12",
    platform: "Windows 10 / 11 (x64)",
    runtime: "Tauri v2 + Rust (WebView2 del sistema)",
    latestVersion: "v1.8.0",
    latestDate: "2026-12-27",
    assetName: "OtterHTML_1.8.0_x64-setup.exe",
    assetSize: "2,84 MB (2.974.963 bytes)",
    shortSize: "2,84 MB",
    assetSha256: "473fe036fd742e7079cc2675250ca8d7ad005dd786641a7e759b1ef11d9d6bd3",
    extraHashes: [
      {
        version: "v1.8.0",
        assetName: "OtterHTML.exe",
        sha256: "a7e8748d6e9d76635966f208fc7c812538a15824cf5ce41e62c0ad53c6820b0b"
      }
    ],
    verificationMethod: "Firma Minisign (.sig) + SHA-256",
    repoUrl: "https://github.com/Kurobanyi/OtterHTML",
    releasesUrl: "https://github.com/Kurobanyi/OtterHTML/releases",
    latestReleaseUrl: "https://github.com/Kurobanyi/OtterHTML/releases/tag/v1.8.0",
    latestDownloadUrl: "https://github.com/Kurobanyi/OtterHTML/releases/download/v1.8.0/OtterHTML_1.8.0_x64-setup.exe",
    storeStatus: "soon",
    storeUrl: null,
    license: "MIT",
    summary:
      "Aplicación de escritorio local para principiantes. El aprendizaje funciona sin conexión; se conecta únicamente a GitHub Releases para buscar actualizaciones firmadas con Minisign.",
    highlights: [
      "Paso 0 con la lógica detrás de HTML y 21 módulos guiados (HTML5, CSS3 y JS)",
      "Buscador global Ctrl+K, calendario heatmap local y simulacro cronometrado (20 preguntas · 15 min)",
      "Vista previa responsive real (375/768/1280 px con escalado transform), Inspector CSS, 8 retos DOM/JS y exportación .zip pura",
      "310 retos diarios, repaso de errores (0→1→2) y puntos débiles por tema",
      "Notas y marcadores por pregunta en respaldo local JSON + constancia HTML imprimible",
      "Interfaz en 10 idiomas, pruebas automatizadas en CI y notas de release desde CHANGELOG"
    ],
    quickstart: [
      "Instala el .exe y verifica el SHA-256 si quieres mayor certeza.",
      "Empieza por el Paso 0 y avanza por HTML → CSS → JS (o salta con Ctrl+K).",
      "Usa el Laboratorio (vista previa responsive, retos DOM/JS, Inspector CSS, exportación .zip) y el Simulacro para practicar."
    ],
    changelog: [
      {
        version: "v1.8.0",
        date: "2026-12-27",
        url: "https://github.com/Kurobanyi/OtterHTML/releases/tag/v1.8.0",
        items: [
          { type: "Nuevo", text: "Buscador global Ctrl+K, vista previa responsive (100 %, 1280, 768 y 375 px), exportación .zip pura (HTML/CSS/JS), retos en inglés y calendario heatmap local." },
          { type: "Corrección", text: "splitHtmlCssJs valida etiquetas reales <link>/<script>, respeta comentarios HTML y no extrae JSON-LD ni module; vista previa responsive renderiza anchos reales escalados con transform." },
          { type: "Nuevo", text: "Suite de pruebas automatizadas scripts/test-split-html.mjs integrada en CI." }
        ]
      },
      {
        version: "v1.7.0",
        date: "2026-12-25",
        url: "https://github.com/Kurobanyi/OtterHTML/releases/tag/v1.7.0",
        items: [
          { type: "Nuevo", text: "Historial de simulacros con gráfica de evolución (últimos 20) y atajos de teclado (1–4, Enter, S) en Reto, Repaso y Simulacro." },
          { type: "Nuevo", text: "3 mini-proyectos guiados combinados (Lista de tareas, Calculadora y Filtro en vivo) con checklist automática y descarga .html." },
          { type: "Nuevo", text: "Contenido introductorio en inglés (Paso 0 y 21 módulos) al elegir English en la barra superior." }
        ]
      },
      {
        version: "v1.6.0",
        date: "2026-12-25",
        url: "https://github.com/Kurobanyi/OtterHTML/releases/tag/v1.6.0",
        items: [
          { type: "Nuevo", text: "Interfaz disponible en los 10 idiomas de la suite (ES, EN, PT, FR, DE, IT, JA, ZH, LT, HI) con aviso de contenido educativo en español." },
          { type: "Nuevo", text: "Inspector CSS interactivo (Flexbox, Grid y Box Model) con vista previa en vivo, Copiar CSS e Insertar en el editor." },
          { type: "Nuevo", text: "3 nuevos retos prácticos de JavaScript en el sandbox (5 → 8: .filter, evento input y localStorage) y notas de release automáticas en CI." }
        ]
      },
      {
        version: "v1.5.0",
        date: "2026-12-25",
        url: "https://github.com/Kurobanyi/OtterHTML/releases/tag/v1.5.0",
        items: [
          { type: "Nuevo", text: "Simulacro de examen cronometrado (20 preguntas · 15 min) filtrable por ruta con cierre automático, desglose y repaso de errores." },
          { type: "Nuevo", text: "5 retos prácticos evaluados con DOMParser/iframe sandbox, 4 plantillas exportables (.html) y linter básico de accesibilidad en vivo." },
          { type: "Nuevo", text: "Notas personales y marcadores por pregunta integrados en el respaldo JSON (compatible con respaldos anteriores)." }
        ]
      },
      {
        version: "v1.4.0",
        date: "2026-12-25",
        url: "https://github.com/Kurobanyi/OtterHTML/releases/tag/v1.4.0",
        items: [
          { type: "Nuevo", text: "Respaldo local JSON (exportar/importar progreso y borrador), repaso de errores (0→1→2), puntos débiles por tema y constancia HTML imprimible." },
          { type: "Nuevo", text: "Validación automática de preguntas en CI (scripts/validate-questions.mjs), distractores equilibrados y enlace para reportar errores vía GitHub Issues." },
          { type: "Seguridad", text: "Política CSP en Tauri, importación tolerante a IDs antiguos y aviso de SmartScreen en README." }
        ]
      },
      {
        version: "v1.3.0",
        date: "2026-12-23",
        url: "https://github.com/Kurobanyi/OtterHTML/releases/tag/v1.3.0",
        items: [
          { type: "Nuevo", text: "Área «Paso 0: La lógica detrás de HTML» antes de la cuadrícula de módulos (árbol DOM, significado semántico y separación HTML/CSS/JS)." },
          { type: "Mejora", text: "Actualización de versión y metadatos con firma Minisign y latest.json." }
        ]
      },
      {
        version: "v1.2.1",
        date: "2026-12-23",
        url: "https://github.com/Kurobanyi/OtterHTML/releases/tag/v1.2.1",
        items: [
          { type: "Mejora", text: "Se renombró la sección «Chuleta» a «Comandos» en toda la interfaz y documentación." },
          { type: "Verificado", text: "Primera actualización comprobada de extremo a extremo desde el autoactualizador integrado." }
        ]
      },
      {
        version: "v1.2.0",
        date: "2026-12-23",
        url: "https://github.com/Kurobanyi/OtterHTML/releases/tag/v1.2.0",
        items: [
          { type: "Nuevo", text: "Autoactualizador nativo firmado con Minisign, aviso no intrusivo y botón «Buscar actualizaciones»." },
          { type: "Nuevo", text: "Tema oscuro y tema de descanso visual azul con contraste accesible y sin parpadeo al abrir." },
          { type: "Corrección", text: "Inclusión de serde_json y clave Minisign cifrada en el flujo de compilación automática." }
        ]
      },
      {
        version: "v1.1.1",
        date: "2026-12-23",
        url: "https://github.com/Kurobanyi/OtterHTML/releases/tag/v1.1.1",
        items: [
          { type: "Corrección", text: "Soporte real de Tab (sangría de 2 espacios, multilínea) y Shift+Tab en los editores de práctica y Laboratorio sin perder el foco." }
        ]
      },
      {
        version: "v1.1.0",
        date: "2026-12-23",
        url: "https://github.com/Kurobanyi/OtterHTML/releases/tag/v1.1.0",
        items: [
          { type: "Nuevo", text: "Conversión a aplicación de escritorio nativa para Windows con ventana propia, instalador NSIS y ejecutable portable." }
        ]
      },
      {
        version: "v1.0.0",
        date: "2026-12-23",
        url: "https://github.com/Kurobanyi/OtterHTML/releases/tag/v1.0.0",
        items: [
          { type: "Nuevo", text: "Lanzamiento inicial con 21 módulos, 310 retos diarios, 30 avatares, barra de progreso superior y timbre Web Audio." }
        ]
      }
    ]
  },
  {
    id: "OtterOffice",
    name: "OtterOffice",
    shortDesc: "Office, Access, Power BI · 32 módulos + 930 retos",
    tagline: "Estudia Microsoft Office, Access, Power BI y Fabric",
    logo: "/img/otteroffice.png?v=12",
    platform: "Windows 10 / 11 (x64)",
    runtime: "Tauri v2 + Rust (WebView2 del sistema)",
    latestVersion: "v2.5.1",
    latestDate: "2026-12-29",
    assetName: "OtterOffice_2.5.1_x64-setup.exe",
    assetSize: "2,85 MB (2.986.054 bytes)",
    shortSize: "2,85 MB",
    assetSha256: "2cf8b429cf4bd04c9c268e147b807df29b1db930ffd983c88c4eec60f01dcaae",
    extraHashes: [
      {
        version: "v2.5.1",
        assetName: "OtterOffice.exe",
        sha256: "69ecafdbe94424e7ad170aeef3be843abd0f9e581ebf9b8abcfcb3c1462d5b54"
      }
    ],
    verificationMethod: "Firma Minisign (.sig) + SHA-256",
    repoUrl: "https://github.com/Kurobanyi/OtterOffice",
    releasesUrl: "https://github.com/Kurobanyi/OtterOffice/releases",
    latestReleaseUrl: "https://github.com/Kurobanyi/OtterOffice/releases/tag/v2.5.1",
    latestDownloadUrl: "https://github.com/Kurobanyi/OtterOffice/releases/download/v2.5.1/OtterOffice_2.5.1_x64-setup.exe",
    storeStatus: "soon",
    storeUrl: null,
    license: "MIT",
    summary:
      "Guía de estudio local para Office, Access y Power BI & Fabric con 32 módulos, laboratorio offline de Excel/SQL/DAX con gráficos SVG y 930 retos diarios. Funciona sin internet para estudiar; se conecta a GitHub Releases solo para buscar actualizaciones firmadas con Minisign.",
    highlights: [
      "Buscador global Ctrl+K, calendario heatmap por área y simulacro cronometrado (30 preguntas · 25 min) con modo Estudio guiado",
      "Laboratorio offline: hoja 5×5, SQL (Access), DAX (Power BI), CSV RFC 4180 y gráficos SVG con negativos",
      "Hoja de referencia rápida buscable con 42 atajos/fórmulas y botón Copiar",
      "32 módulos guiados y 930 retos mezclados con distractores equilibrados y pruebas en CI",
      "Diálogos nativos de Windows para exportar/importar progreso JSON + constancia HTML imprimible",
      "Interfaz en 10 idiomas y enlaces oficiales MOS, PL-900, PL-300, DP-600 y DP-700 (dic. 2026)"
    ],
    quickstart: [
      "Instala el .exe y elige tu área inicial (Office, Access o Power BI & Fabric).",
      "Practica en el Laboratorio (hoja 5×5, SQL, DAX, CSV y gráficos SVG) o pulsa Ctrl+K para saltar a cualquier módulo.",
      "Haz un Simulacro de 30 preguntas (con modo Estudio guiado) y guarda tu respaldo JSON periódicamente."
    ],
    changelog: [
      {
        version: "v2.5.1",
        date: "2026-12-29",
        url: "https://github.com/Kurobanyi/OtterOffice/releases/tag/v2.5.1",
        items: [
          { type: "Corrección", text: "Diálogos nativos de Windows (SaveFileDialog / OpenFileDialog) para exportar e importar progreso JSON hasta 10 MB en Tauri v2, conservando fallback en navegador." },
          { type: "Corrección", text: "Apertura nativa segura de enlaces oficiales de certificaciones (learn.microsoft.com) y reportes en GitHub Issues mediante open_external_url." }
        ]
      },
      {
        version: "v2.5.0",
        date: "2026-12-27",
        url: "https://github.com/Kurobanyi/OtterOffice/releases/tag/v2.5.0",
        items: [
          { type: "Nuevo", text: "Buscador global Ctrl+K, pestaña «Gráficos SVG» offline (barras, líneas y torta), exportación CSV RFC 4180, datasets aleatorios y calendario heatmap por área." },
          { type: "Corrección", text: "Parser numérico estricto (parseChartNumber) para comas/puntos decimales, miles y moneda; barras/líneas con negativos bajo línea de cero (torta los excluye con aviso); selección de columna numérica por defecto." },
          { type: "Nuevo", text: "Suite de pruebas automatizadas scripts/test-charts.mjs integrada en CI." }
        ]
      },
      {
        version: "v2.4.0",
        date: "2026-12-25",
        url: "https://github.com/Kurobanyi/OtterOffice/releases/tag/v2.4.0",
        items: [
          { type: "Nuevo", text: "Mini hoja de cálculo interactiva 5×5 (A1:E5) en el Laboratorio con motor de fórmulas seguro sin eval (=SUMA, =PROMEDIO, =SI, =CONTAR.SI, aritmética y detección de ciclos)." },
          { type: "Nuevo", text: "Consultas SQL ejecutables sobre el CSV importado (SELECT, WHERE, ORDER BY, LIMIT) con resultados escapados." },
          { type: "Nuevo", text: "Historial de simulacros por área con gráfica SVG, atajos de teclado (1–4, Enter, S) y traducciones al inglés para áreas y los 32 módulos." }
        ]
      },
      {
        version: "v2.3.0",
        date: "2026-12-25",
        url: "https://github.com/Kurobanyi/OtterOffice/releases/tag/v2.3.0",
        items: [
          { type: "Nuevo", text: "Interfaz disponible en los 10 idiomas de la suite (ES, EN, PT, FR, DE, IT, JA, ZH, LT, HI) con aviso de contenido educativo en español." },
          { type: "Nuevo", text: "Pestaña DAX (Power BI) con 5 ejercicios (CALCULATE, SUMX, RELATED, FILTER, DIVIDE) e importador CSV propio en el Laboratorio." },
          { type: "Nuevo", text: "Modo Estudio guiado en el Simulacro cronometrado y notas de release automáticas desde CHANGELOG.md." }
        ]
      },
      {
        version: "v2.2.0",
        date: "2026-12-25",
        url: "https://github.com/Kurobanyi/OtterOffice/releases/tag/v2.2.0",
        items: [
          { type: "Nuevo", text: "Simulacro de certificación cronometrado por área (30 preguntas · 25 min) con desglose por tema y repaso solo de errores." },
          { type: "Nuevo", text: "Laboratorio offline con 6 ejercicios de fórmulas Excel (ES/EN), 5 consultas SQL (Access) y hoja buscable de 42 atajos/fórmulas con botón Copiar." },
          { type: "Nuevo", text: "Notas personales y marcadores por pregunta guardados por área en respaldo JSON." }
        ]
      },
      {
        version: "v2.1.0",
        date: "2026-12-25",
        url: "https://github.com/Kurobanyi/OtterOffice/releases/tag/v2.1.0",
        items: [
          { type: "Nuevo", text: "Respaldo local JSON (exportar/importar), repaso de errores por área (0→1→2), puntos débiles y constancia HTML personal imprimible (sin logos de Microsoft)." },
          { type: "Mejora", text: "Opciones mezcladas con mulberry32 conservando índice original, 3.021 distractores reescritos a mano por tema y validador CI estricto (largo, corto y finales repetidos)." },
          { type: "Nuevo", text: "Enlace para reportar errores en preguntas vía GitHub Issues, fecha de verificación de certificaciones (dic. 2026), logo PNG transparente y CSP en Tauri." }
        ]
      },
      {
        version: "v2.0.0",
        date: "2026-12-23",
        url: "https://github.com/Kurobanyi/OtterOffice/releases/tag/v2.0.0",
        items: [
          { type: "Nuevo", text: "Evolución de OtterBI a OtterOffice con nuevo logo, iconos nativos y selector de bienvenida personalizado." },
          { type: "Nuevo", text: "Área completa de Microsoft Office (lógica, 8 módulos, 20 comandos y 310 retos diarios únicos)." },
          { type: "Nuevo", text: "Área completa de Microsoft Access (lógica relacional, 8 módulos, 20 comandos SQL/funciones y 310 retos diarios únicos)." },
          { type: "Nuevo", text: "Presentaciones y enlaces oficiales de Microsoft Learn para MO-110, MOS Associate, MOS Expert y MO-500." }
        ]
      },
      {
        version: "v1.0.0",
        date: "2026-12-23",
        url: "https://github.com/Kurobanyi/OtterOffice/releases/tag/v1.0.0",
        items: [
          { type: "Nuevo", text: "Lanzamiento inicial como OtterBI: lógica de Power BI, 16 módulos PL-300 y Fabric (DP-600/DP-700), 310 retos diarios, 40 comandos DAX/M y autoactualizador firmado." }
        ]
      }
    ]
  },
  {
    id: "OtterSwiss",
    name: "OtterSwiss",
    shortDesc: "Mantenimiento, S.M.A.R.T., 3D, RAR cifrado y Player GPU",
    tagline: "Suite de optimización, diagnóstico, archivos, 3D y multimedia",
    logo: "/img/otterswiss.png?v=12",
    platform: "Windows 10 / 11 (x64)",
    runtime: "Rust nativo Win32 + Dioxus 0.7 (OtterUnrar SIMD + libmpv + VapourSynth + RIFE + FFmpeg)",
    latestVersion: "v8.2.0",
    latestDate: "2026-12-30",
    assetName: "OtterSwiss-Setup-v8.2.0.exe",
    assetSize: "153,80 MB (161.268.921 bytes)",
    shortSize: "153,80 MB",
    assetSha256: "0bb06475c7b3bfa1fbbf7d5b8360be881f28d931b99598a04b93ea7ebb29e819",
    extraHashes: [
      {
        version: "v8.2.0",
        assetName: "OtterSwiss-Store-Setup-v8.2.0.exe",
        sha256: "34d17a3420666dadb5afd59c1a2afb5daaee7cb42ad348e038cda404dd23a62b"
      },
      {
        version: "v8.2.0",
        assetName: "OtterSwiss-Store-v8.2.0-x64.zip",
        sha256: "76d1236138552af12b52d43caccf5ae46772e962339a6f37fa1c830e0af729ed"
      }
    ],
    verificationMethod: "SHA-256 (GitHub) / Canal oficial MSIX (Microsoft Store)",
    repoUrl: "https://github.com/Kurobanyi/OtterSwiss",
    releasesUrl: "https://github.com/Kurobanyi/OtterSwiss/releases",
    latestReleaseUrl: "https://github.com/Kurobanyi/OtterSwiss/releases/tag/v8.2.0",
    latestDownloadUrl: "https://github.com/Kurobanyi/OtterSwiss/releases/download/v8.2.0/OtterSwiss-Setup-v8.2.0.exe",
    storeStatus: "available",
    storeUrl: "https://apps.microsoft.com/detail/9pnftq64v3kx",
    license: "MIT",
    summary:
      "Herramienta nativa en Win32 con optimización transaccional y rollback, extracción paralela y cifrada (-p / -hp) de archivos .rar mediante OtterUnrar con aceleración SIMD/AES, perfiles rápidos con historial, inspector de hardware y S.M.A.R.T./NVMe, monitor térmico, limpiador seguro, visor/editor 3D offline y reproductores satélite con RIFE 4.17 Lite + FSR Vulkan en vivo.",
    highlights: [
      "Extracción nativa .rar paralela (hasta 8 hilos, SIMD/AES y soporte de contraseña -p / -hp) vía OtterUnrar",
      "Optimización transaccional con respaldo atómico (backup.json) y rollback",
      "Perfiles rápidos en Herramientas (limpieza, energía, reporte) e historial/deshacer",
      "Buscador global Ctrl+K con Hub de la suite Otter y perfil compartido opcional (OtterSuite\\prefs.json)",
      "Menú contextual del Explorador en Program Files (HKLM) y por usuario (HKCU)",
      "OtterSwiss Player con RIFE 4.17 Lite + FSR Vulkan en vivo (810p → 60 FPS), GPU Oversample y RIFE offline (.mkv)",
      "10 idiomas (ES, EN, PT, FR, DE, IT, JA, ZH, LT, HI) y manifiesto + script WinGet"
    ],
    quickstart: [
      "Instala desde GitHub o Microsoft Store (funciona tanto en Program Files como por usuario).",
      "Usa «Extraer aquí con OtterSwiss» en archivos .zip o .rar (incluidos RAR con contraseña o -hp) para abrir la mini ventana de extracción.",
      "Pulsa Ctrl+K para saltar rápido a cualquier herramienta, perfil rápido o app de la suite Otter."
    ],
    changelog: [
      {
        version: "v8.2.0",
        date: "2026-12-30",
        url: "https://github.com/Kurobanyi/OtterSwiss/releases/tag/v8.2.0",
        items: [
          { type: "Nuevo", text: "Soporte completo de contraseña para archivos RAR (incluidas cabeceras cifradas -hp y detección de CRC en RAR 3/4) con diálogo ES/EN en Archiver y MiniArchive sin guardar claves." },
          { type: "Mejora", text: "Motor OtterUnrar actualizado a v1.0.0 con aceleración SIMD/AES (aes, cbc, crc32fast, sha2, blake2s_simd a opt-level = 3) y eliminación de sync_all() por archivo manteniendo staging atómico (100× más rápido en miles de archivos pequeños)." },
          { type: "Docs", text: "Atribución Apache-2.0 para rars-crypto y avisos completos de las nuevas dependencias criptográficas en THIRD_PARTY_NOTICES.md." }
        ]
      },
      {
        version: "v8.1.1",
        date: "2026-12-29",
        url: "https://github.com/Kurobanyi/OtterSwiss/releases/tag/v8.1.1",
        items: [
          { type: "Mejora", text: "Extracción y verificación RAR en paralelo con hasta 8 trabajadores respetando presupuesto de memoria, cuota global y orden de cadenas sólidas." }
        ]
      },
      {
        version: "v8.1.0",
        date: "2026-12-28",
        url: "https://github.com/Kurobanyi/OtterSwiss/releases/tag/v8.1.0",
        items: [
          { type: "Nuevo", text: "RIFE 4.17 Lite con inferencia adaptativa 810p → 60 FPS para fuentes CFR y opción experimental FSR Vulkan (EASU + RCAS sobre VkMat nativo) en OtterSwiss Player." }
        ]
      },
      {
        version: "v8.0.1",
        date: "2026-12-28",
        url: "https://github.com/Kurobanyi/OtterSwiss/releases/tag/v8.0.1",
        items: [
          { type: "Corrección", text: "Menú contextual para .rar y demás comprimidos (.zip, .rar, .7z, .tar, .tar.gz, .tgz): agregado al instalador Inno Setup (tarea archivemenu activa por defecto) y corregido is_installed_in_hive para detectar menús desactualizados al migrar desde v7.x." }
        ]
      },
      {
        version: "v8.0.0",
        date: "2026-12-28",
        url: "https://github.com/Kurobanyi/OtterSwiss/releases/tag/v8.0.0",
        items: [
          { type: "Nuevo", text: "Integrado OtterUnrar (0.2.0, Rust puro sin dependencias externas) como motor nativo para extraer archivos .rar (RAR 1.4, 1.5–4.x, 5.0/7.0 y SFX) sin compresión RAR." },
          { type: "Nuevo", text: "Reutilizada la misma mini ventana (MiniArchiveView) y flujo del archivador de .zip para .rar, incluyendo entrada en el menú contextual del Explorador y textos ES/EN." }
        ]
      },
      {
        version: "v7.9.0",
        date: "2026-12-27",
        url: "https://github.com/Kurobanyi/OtterSwiss/releases/tag/v7.9.0",
        items: [
          { type: "Nuevo", text: "Selector de pistas de audio/subtítulos (aid/sid), carga de subtítulos externos (+ Sub) e historial local de reanudación (player_history.json) en OtterSwiss Player." },
          { type: "Nuevo", text: "Auto-prueba «Test RIFE» (RifeAutoTest) integrada en el reproductor: evalúa 1080p y 720p con el watchdog real antes de recomendar el mejor modo en vivo." },
          { type: "Nuevo", text: "Perfil compartido opcional de la suite Otter (%LOCALAPPDATA%\\OtterSuite\\prefs.json) en Configuración (10 idiomas), 6 README traducidos actualizados y script scripts/submit-winget.ps1." }
        ]
      },
      {
        version: "v7.8.1",
        date: "2026-12-26",
        url: "https://github.com/Kurobanyi/OtterSwiss/releases/tag/v7.8.1",
        items: [
          { type: "Corrección", text: "Watchdog de «RIFE en vivo» (ERR-32): deja de depender de estimated-vf-fps y vuelve a GPU Oversample si time-pos avanza <85 % del tiempo real × speed o frame-drop-count crece de forma sostenida durante 5 s." }
        ]
      },
      {
        version: "v7.8.0",
        date: "2026-12-26",
        url: "https://github.com/Kurobanyi/OtterSwiss/releases/tag/v7.8.0",
        items: [
          { type: "Nuevo", text: "Modo «RIFE en vivo» dentro de mpv mediante VapourSynth portable (<exe>\\vs\\) con carga verificada LoadLibraryExW, opción 720p y bloqueo automático en HDR." },
          { type: "Mejora", text: "Simplificación de SmoothMotion (fuera OtterMotion FG; GPU Oversample por defecto con display-vdrop), salida RIFE offline en .mkv con subtítulos/adjuntos y estimación real de espacio por muestra." }
        ]
      },
      {
        version: "v7.7.0",
        date: "2026-12-25",
        url: "https://github.com/Kurobanyi/OtterSwiss/releases/tag/v7.7.0",
        items: [
          { type: "Nuevo", text: "Tarjeta «Suite Otter» en Herramientas con detección local en %LOCALAPPDATA%\Programs / Program Files y lanzamiento local directo desde Ctrl+K." },
          { type: "Nuevo", text: "Exportación e importación JSON de preferencias (idioma y tema) desde Configuración en los 10 idiomas." }
        ]
      },
      {
        version: "v7.6.0",
        date: "2026-12-25",
        url: "https://github.com/Kurobanyi/OtterSwiss/releases/tag/v7.6.0",
        items: [
          { type: "Nuevo", text: "Hub de la suite Otter en Ctrl+K (OtterSolutions, OtterHTML y OtterOffice) en los 10 idiomas usando open_external_url seguro." },
          { type: "Mejora", text: "Caché de binarios externos (libmpv, RIFE y FFmpeg) en el workflow de release con actions/cache@v4." }
        ]
      },
      {
        version: "v7.5.0",
        date: "2026-12-25",
        url: "https://github.com/Kurobanyi/OtterSwiss/releases/tag/v7.5.0",
        items: [
          { type: "Nuevo", text: "Perfiles rápidos en Herramientas (limpieza rápida, plan de energía, reporte JSON) con historial de sesión y deshacer en un clic." },
          { type: "Nuevo", text: "Manifiesto singleton WinGet (packaging/winget/Kurobanyi.OtterSwiss.yaml) y guía docs/WINGET.md." },
          { type: "Mejora", text: "Descargas y extracción aceleradas en CI ($ProgressPreference='SilentlyContinue' y ZipFile::ExtractToDirectory)." }
        ]
      },
      {
        version: "v7.4.1",
        date: "2026-12-25",
        url: "https://github.com/Kurobanyi/OtterSwiss/releases/tag/v7.4.1",
        items: [
          { type: "Corrección", text: "Menú contextual del Explorador ahora soporta instalaciones por usuario (%LOCALAPPDATA%\\Programs) registrando en HKCU\\Software\\Classes sin elevación, manteniendo SEC-13 intacto para HKLM/Program Files." }
        ]
      },
      {
        version: "v7.4.0",
        date: "2026-12-25",
        url: "https://github.com/Kurobanyi/OtterSwiss/releases/tag/v7.4.0",
        items: [
          { type: "Nuevo", text: "Buscador global con Ctrl+K (CommandPalette) para navegar entre las 14 secciones, ignorando mayúsculas y tildes." },
          { type: "Nuevo", text: "Soporte ampliado a 10 idiomas añadiendo Lituano (LT) e Hindi (HI) en toda la interfaz." },
          { type: "Mejora", text: "Instalador exige archivos legales y el workflow de release reutiliza ensure-libmpv.ps1." }
        ]
      },
      {
        version: "v7.3.2",
        date: "2026-12-23",
        url: "https://github.com/Kurobanyi/OtterSwiss/releases/tag/v7.3.2",
        items: [
          { type: "Mejora", text: "Versiones fijadas con verificación SHA-256 obligatoria para libmpv, FFmpeg y RIFE, y recorte del paquete RIFE reduciendo el instalador de 473 MB a 135 MB." },
          { type: "Docs", text: "Textos completos de licencias (LGPL/GPL/MIT), PRIVACY.md veraz enlazado desde Configuración y etiquetas «Estilo FSR / Estilo Anime4K» con atribución AMD CAS (MIT)." },
          { type: "Corrección", text: "Actualización de serde y serde_json en Cargo.lock para resolver avisos de RustSec." }
        ]
      },
      {
        version: "v7.3.1",
        date: "2026-12-07",
        url: "https://github.com/Kurobanyi/OtterSwiss/releases/tag/v7.3.1",
        items: [
          { type: "Mejora", text: "Empaquetado automático de RIFE NCNN (rife-v4.6, rife-anime) y FFmpeg LGPL x64 dentro del instalador y paquete Store." },
          { type: "Docs", text: "Fichas de Microsoft Store actualizadas con descripciones, características y novedades." }
        ]
      },
      {
        version: "v7.3.0",
        date: "2026-12-06",
        url: "https://github.com/Kurobanyi/OtterSwiss/releases/tag/v7.3.0",
        items: [
          { type: "Nuevo", text: "Visor y editor 3D offline independiente (--viewer3d) con cámara orbital, modos de sombreado, rotación, escala e inversión de normales." }
        ]
      },
      {
        version: "v7.2.3",
        date: "2026-12-06",
        url: "https://github.com/Kurobanyi/OtterSwiss/releases/tag/v7.2.3",
        items: [
          { type: "Mejora", text: "Limpieza profunda de cachés de shaders (DirectX, NVIDIA, AMD) y componentes WinSxS mediante DISM." },
          { type: "Nuevo", text: "Selector de planes de energía con respaldo para restaurar el plan anterior." }
        ]
      },
      {
        version: "v7.2.1",
        date: "2026-12-06",
        url: "https://github.com/Kurobanyi/OtterSwiss/releases/tag/v7.2.1",
        items: [
          { type: "Corrección", text: "Corregido el pánico por claves duplicadas en la tabla de conexiones de red del Monitor (UI-27)." }
        ]
      },
      {
        version: "v7.2.0",
        date: "2026-12-06",
        url: "https://github.com/Kurobanyi/OtterSwiss/releases/tag/v7.2.0",
        items: [
          { type: "Nuevo", text: "Gráficas SVG en vivo (últimos 60 s) de CPU y RAM con resaltado por proceso seleccionado." },
          { type: "Nuevo", text: "Temas retro y visualizadores clásicos reactivos en OtterSwiss Audio." }
        ]
      },
      {
        version: "v7.1.1",
        date: "2026-12-06",
        url: "https://github.com/Kurobanyi/OtterSwiss/releases/tag/v7.1.1",
        items: [
          { type: "Nuevo", text: "Soporte ampliado a 8 idiomas (ES, EN, PT, FR, DE, IT, JA, ZH) e instaladores personalizados con arte oficial." }
        ]
      },
      {
        version: "v7.1.0",
        date: "2026-12-06",
        url: "https://github.com/Kurobanyi/OtterSwiss/releases/tag/v7.1.0",
        items: [
          { type: "Nuevo", text: "Interpolación neuronal local RIFE NCNN (AI 2x) en OtterSwiss Player con aviso previo de uso de GPU/VRAM." }
        ]
      },
      {
        version: "v7.0.0",
        date: "2026-12-06",
        url: "https://github.com/Kurobanyi/OtterSwiss/releases/tag/v7.0.0",
        items: [
          { type: "Nuevo", text: "Doble edición compilada por separado: GitHub (con autoactualizador) y Microsoft Store (canal oficial MSIX)." }
        ]
      }
    ]
  },
  {
    id: "OtterUnrar",
    name: "OtterUnrar",
    shortDesc: "Descompresor RAR 1.4–7.0 nativo en Rust con SIMD/AES",
    tagline: "Port en Rust puro de UnRAR 7.2.4 (solo lectura y descompresión)",
    logo: "/img/otterunrar.png?v=12",
    platform: "Windows / Linux / macOS (x64 y ARM64)",
    runtime: "Rust nativo con aceleración SIMD/AES (CLI multiplataforma y motor en OtterSwiss v8.0+)",
    latestVersion: "v1.1.0",
    latestDate: "2026-12-30",
    assetName: "OtterUnrar-Windows-X64.tar.gz",
    assetSize: "0,44 MB (466.049 bytes)",
    shortSize: "0,44 MB",
    assetSha256: "ce7ce85b9a5e4724b7348b6bb8126d0eb4a4e93d93b758db18e2a83452ccce34",
    extraHashes: [
      {
        version: "v1.1.0",
        assetName: "OtterUnrar-Linux-X64.tar.gz",
        sha256: "8947060b0c94417637b62fe17b0707ffc2030d3035a97548a0e8250ee4e80089"
      },
      {
        version: "v1.1.0",
        assetName: "OtterUnrar-Linux-ARM64.tar.gz",
        sha256: "e1d51c06b8b2fb68c814ff8ff56aabc7aec9f1926cfb9ed4b968b71723773182"
      },
      {
        version: "v1.1.0",
        assetName: "OtterUnrar-macOS-X64.tar.gz",
        sha256: "2c5d749a53cda6cdcd1b4ab533ca0e3a55de5420ec36a46c0d89b801f4314402"
      },
      {
        version: "v1.1.0",
        assetName: "OtterUnrar-macOS-ARM64.tar.gz",
        sha256: "d688bde2b883b7ff712f34788c93c13fc0f9658a07e49cff9605d9d0b44d7095"
      }
    ],
    verificationMethod: "SHA-256 + SHA256SUMS (GitHub Releases)",
    repoUrl: "https://github.com/Kurobanyi/OtterUnrar",
    releasesUrl: "https://github.com/Kurobanyi/OtterUnrar/releases",
    latestReleaseUrl: "https://github.com/Kurobanyi/OtterUnrar/releases/tag/v1.1.0",
    latestDownloadUrl: "https://github.com/Kurobanyi/OtterUnrar/releases/download/v1.1.0/OtterUnrar-Windows-X64.tar.gz",
    storeStatus: "none",
    storeUrl: null,
    license: "UnRAR (solo lectura/descompresión)",
    summary:
      "Port en Rust del descompresor UnRAR 7.2.4 enfocado únicamente en lectura, verificación y extracción de archivos RAR (sin compresión RAR), con aceleración SIMD/criptográfica opcional (AES-NI/ARMv8, CRC32, SHA-2 y BLAKE2sp). Disponible como CLI multiplataforma y embebido de forma nativa en OtterSwiss v8.0+.",
    highlights: [
      "Compatibilidad con RAR 1.4, 1.5–4.x, 5.0/7.0, archivos sólidos, multivolumen y SFX",
      "Aceleración SIMD y criptográfica (AES, CBC, CRC32, SHA-2 y BLAKE2sp) más modo portable sin dependencias",
      "Descompresores LZ/Huffman, PPMd seguro sin unsafe, filtros VM RAR3 y cifrado (-p / -hp)",
      "Protección contra path traversal, enlaces inseguros y límites estrictos de memoria/disco",
      "Binarios ligeros (~0,5 MB) para Windows x64, Linux x64/ARM64 y macOS x64/ARM64"
    ],
    quickstart: [
      "Descarga el paquete .tar.gz para tu plataforma y verifica su SHA-256 frente a SHA256SUMS.",
      "Ejecuta `OtterUnrar l archivo.rar` para listar, `t -mt4` para verificar en paralelo o `x archivo.rar destino/` para extraer.",
      "En Windows también viene integrado de forma nativa dentro de OtterSwiss v8.2.0+."
    ],
    changelog: [
      {
        version: "v1.1.0",
        date: "2026-12-30",
        url: "https://github.com/Kurobanyi/OtterUnrar/releases/tag/v1.1.0",
        items: [
          { type: "Nuevo", text: "Publicación de los 5 binarios oficiales (Windows x64, Linux x64/ARM64 y macOS x64/ARM64) con archivo SHA256SUMS verificado, logo oficial e historial CHANGELOG.md unificado." },
          { type: "Docs", text: "Añadida atribución explícita Apache-2.0 para rars-crypto en THIRD-PARTY-NOTICES.txt junto con avisos completos de dependencias aceleradas." }
        ]
      },
      {
        version: "v1.0.0",
        date: "2026-12-28",
        url: "https://github.com/Kurobanyi/OtterUnrar/releases/tag/v1.0.0",
        items: [
          { type: "Nuevo", text: "Primera versión estable para Windows x64, Linux x64/ARM64 y macOS x64/ARM64 con soporte de extracción RAR 1.4–7.0, SFX, entradas de tamaño desconocido, nombres UTF-16 RAR3 y volúmenes divididos." },
          { type: "Nuevo", text: "Motor integrado de forma nativa en OtterSwiss v8.0+ para extraer archivos .rar con la misma ventana de .zip." }
        ]
      },
      {
        version: "v0.2.0",
        date: "2026-12-28",
        url: "https://github.com/Kurobanyi/OtterUnrar/releases/tag/v0.2.0",
        items: [
          { type: "Nuevo", text: "Extracción en paralelo, cifrado RAR 3/4 y RAR5 (-p/-hp), filtros VM RAR3, lectura de SFX/enlaces y aceleración opcional SIMD/AES." }
        ]
      }
    ]
  }
];
