window.OTTER_APPS = [
  {
    id: "OtterHTML",
    name: "OtterHTML",
    shortDesc: "HTML5, CSS3, JS · 21 módulos + 310 retos",
    tagline: "Aprende HTML5, CSS3 y JavaScript desde cero",
    logo: "/img/otterhtml.png?v=12",
    platform: "Windows 10 / 11 (x64)",
    runtime: "Tauri v2 + Rust (WebView2 del sistema)",
    latestVersion: "v1.4.0",
    latestDate: "2026-12-25",
    assetName: "OtterHTML_1.4.0_x64-setup.exe",
    assetSize: "2,78 MB (2.913.053 bytes)",
    shortSize: "2,78 MB",
    assetSha256: "ac2b03a635757b1ba6c10267f4386e1bf2231978afaf864b21e785d01b208973",
    verificationMethod: "Firma Minisign (.sig) + SHA-256",
    repoUrl: "https://github.com/Kurobanyi/OtterHTML",
    releasesUrl: "https://github.com/Kurobanyi/OtterHTML/releases",
    latestDownloadUrl: "https://github.com/Kurobanyi/OtterHTML/releases/download/v1.4.0/OtterHTML_1.4.0_x64-setup.exe",
    storeStatus: "soon",
    storeUrl: null,
    license: "MIT",
    summary:
      "Aplicación de escritorio local para principiantes. El aprendizaje funciona sin conexión; se conecta únicamente a GitHub Releases para buscar actualizaciones firmadas con Minisign.",
    highlights: [
      "Paso 0 con la lógica detrás de HTML antes de memorizar etiquetas",
      "21 módulos guiados: HTML5 (9), CSS3 (6) y JavaScript (6)",
      "Laboratorio en vivo con vista Escritorio/Móvil y consola JS",
      "310 retos diarios, repaso de errores (0→1→2) y puntos débiles por tema",
      "Respaldo local JSON (exportar/importar), constancia HTML imprimible y validación CI",
      "Botón para reportar errores en preguntas vía GitHub Issues"
    ],
    changelog: [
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
    latestVersion: "v2.1.0",
    latestDate: "2026-12-25",
    assetName: "OtterOffice_2.1.0_x64-setup.exe",
    assetSize: "2,76 MB (2.896.440 bytes)",
    shortSize: "2,76 MB",
    assetSha256: "bdc5e2f729f7c4002bd46cdd96ecf1c8cefbfecc1fd30e815de6391cbe4e32c3",
    verificationMethod: "Firma Minisign (.sig) + SHA-256",
    repoUrl: "https://github.com/Kurobanyi/OtterOffice",
    releasesUrl: "https://github.com/Kurobanyi/OtterOffice/releases",
    latestDownloadUrl: "https://github.com/Kurobanyi/OtterOffice/releases/download/v2.1.0/OtterOffice_2.1.0_x64-setup.exe",
    storeStatus: "soon",
    storeUrl: null,
    license: "MIT",
    summary:
      "Guía de estudio local para Office, Access y Power BI & Fabric con 32 módulos y 930 retos diarios. Funciona sin internet para estudiar; se conecta a GitHub Releases solo para buscar actualizaciones firmadas con Minisign.",
    highlights: [
      "Selector inicial personalizado: «¿Qué quieres aprender hoy, {nombre}?»",
      "32 módulos guiados: Office (8), Access (8) y Power BI/Fabric (16)",
      "930 retos diarios con opciones mezcladas, distractores equilibrados y validación CI",
      "Repaso de errores por área (0→1→2), puntos débiles y reporte vía GitHub Issues",
      "Respaldo local JSON (exportar/importar) y constancia HTML personal imprimible",
      "Enlaces oficiales MOS, PL-900, PL-300, DP-600 y DP-700 (verificado dic. 2026)"
    ],
    changelog: [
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
    shortDesc: "Mantenimiento, S.M.A.R.T., 3D y Player GPU",
    tagline: "Suite de optimización, diagnóstico, 3D y multimedia",
    logo: "/img/otterswiss.png?v=12",
    platform: "Windows 10 / 11 (x64)",
    runtime: "Rust nativo Win32 + Dioxus 0.7 (libmpv + RIFE + FFmpeg)",
    latestVersion: "v7.4.0",
    latestDate: "2026-12-25",
    assetName: "OtterSwiss-Setup-v7.4.0.exe",
    assetSize: "135,53 MB (142.116.963 bytes)",
    shortSize: "135,53 MB",
    assetSha256: "104aca76ebe8c3f96b73b45bbc6114b2bb9575b7dd27bf0ab7ed594895941044",
    verificationMethod: "SHA-256 (GitHub) / Canal oficial MSIX (Microsoft Store)",
    repoUrl: "https://github.com/Kurobanyi/OtterSwiss",
    releasesUrl: "https://github.com/Kurobanyi/OtterSwiss/releases",
    latestDownloadUrl: "https://github.com/Kurobanyi/OtterSwiss/releases/download/v7.4.0/OtterSwiss-Setup-v7.4.0.exe",
    storeStatus: "available",
    storeUrl: "https://apps.microsoft.com/detail/9pnftq64v3kx",
    license: "MIT",
    summary:
      "Herramienta nativa en Win32 con optimización transaccional y rollback, inspector de hardware y S.M.A.R.T./NVMe, monitor térmico, limpiador seguro, visor/editor 3D offline y reproductores satélite.",
    highlights: [
      "Optimización transaccional con respaldo atómico (backup.json) y rollback",
      "Buscador global Ctrl+K entre todas las secciones y herramientas",
      "Inspector de hardware (CPU, RAM SMBIOS, GPU DXGI) y salud S.M.A.R.T./NVMe",
      "Monitor térmico en tiempo real y limpiador anti-TOCTOU de sistema y shaders",
      "Visor y editor 3D offline (.stl, .obj, .glb, .gltf) con WebGL2 y player GPU/RIFE",
      "10 idiomas (ES, EN, PT, FR, DE, IT, JA, ZH, LT, HI) en GitHub y Microsoft Store"
    ],
    changelog: [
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
  }
];
