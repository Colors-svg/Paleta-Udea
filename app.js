/**
 * SISTEMA CROMÁTICO INSTITUCIONAL — UNIVERSIDAD DE ANTIOQUIA (UdeA)
 * Controlador Interactivo de Interfaz, Copiado y Tokens
 */

const PALETTE_DATA = {
  primary: [
    {
      code: "349 C",
      name: "Verde Bosque Institucional",
      role: "Color Institucional Principal · Sede Central & Oficial",
      hex: "#026937",
      rgb: "2 · 105 · 55",
      cmyk: "90 · 33 · 99 · 26",
      hsb: "150° · 98% · 41%",
      tints: { "100": "#026937", "75": "#418E69", "50": "#80B49B", "25": "#BFD9CD" },
      darkText: false,
      wcag: "AAA 8.4:1 (Blanco)"
    },
    {
      code: "7740 C",
      name: "Verde Follaje Vivo",
      role: "Sostenibilidad · Campañas, Biodiversidad y Naturaleza",
      hex: "#35944B",
      rgb: "53 · 148 · 75",
      cmyk: "80 · 19 · 94 · 4",
      hsb: "133° · 54% · 68%",
      tints: { "100": "#35944B", "75": "#67AE78", "50": "#9AC9A5", "25": "#CCE4D2" },
      darkText: false,
      wcag: "AA 4.6:1 (Blanco)"
    },
    {
      code: "361 C",
      name: "Verde Pradera Radiante",
      role: "Crecimiento · Innovación, Juventud y Proyección",
      hex: "#43B649",
      rgb: "67 · 182 · 73",
      cmyk: "73 · 0 · 100 · 0",
      hsb: "123° · 63% · 71%",
      tints: { "100": "#43B649", "75": "#72C876", "50": "#A1DBA4", "25": "#D0EDD1" },
      darkText: false,
      wcag: "AA 4.2:1 (Texto Grande)"
    },
    {
      code: "375 C",
      name: "Verde Lima Institucional",
      role: "Vitalidad · Acentos de Alto Impacto e Indicadores",
      hex: "#8DC63F",
      rgb: "141 · 198 · 63",
      cmyk: "50 · 0 · 100 · 0",
      hsb: "85° · 68% · 77%",
      tints: { "100": "#8DC63F", "75": "#AAD46F", "50": "#C6E29F", "25": "#E3F1CF" },
      darkText: true,
      wcag: "AAA 9.1:1 (Grafito)"
    },
    {
      code: "7465 C",
      name: "Turquesa Caribe / Menta",
      role: "Frescura · Tecnología, Salud y Recursos Hídricos",
      hex: "#3EBDAC",
      rgb: "62 · 189 · 172",
      cmyk: "68 · 0 · 41 · 0",
      hsb: "171° · 67% · 74%",
      tints: { "100": "#3EBDAC", "75": "#6ECEC0", "50": "#9EDDD5", "25": "#CFEEEA" },
      darkText: true,
      wcag: "AAA 8.3:1 (Grafito)"
    },
    {
      code: "334 C",
      name: "Verde Esmeralda Profundo",
      role: "Solidez · Distinción, Respaldo y Academia",
      hex: "#069A7E",
      rgb: "6 · 154 · 126",
      cmyk: "82 · 16 · 62 · 2",
      hsb: "168° · 96% · 60%",
      tints: { "100": "#069A7E", "75": "#44B39E", "50": "#82CCBE", "25": "#C1E6DF" },
      darkText: false,
      wcag: "AA 5.1:1 (Blanco)"
    },
    {
      code: "7718 C",
      name: "Verde Petróleo / Cerceta",
      role: "Elegancia · Publicaciones, Memorias y Postgrados",
      hex: "#0E7774",
      rgb: "14 · 119 · 116",
      cmyk: "85 · 31 · 51 · 18",
      hsb: "178° · 88% · 46%",
      tints: { "100": "#0E7774", "75": "#4A9997", "50": "#86BBBA", "25": "#C3DDDC" },
      darkText: false,
      wcag: "AA+ 6.8:1 (Blanco)"
    }
  ],
  secondary: [
    {
      code: "7650 C",
      name: "Púrpura Imperial / Ciruela",
      role: "Cultura · Patrimonio, Humanidades y Protocolo",
      hex: "#70205B",
      rgb: "112 · 32 · 91",
      cmyk: "52 · 97 · 29 · 27",
      hsb: "315° · 71% · 43%",
      tints: { "100": "#70205B", "75": "#945884", "50": "#B890AD", "25": "#DCC7D6" },
      darkText: false,
      wcag: "AAA 9.2:1 (Blanco)"
    },
    {
      code: "633 C",
      name: "Azul Cerúleo Institucional",
      role: "Comunicación · Servicios, Plataformas y Portales",
      hex: "#137598",
      rgb: "19 · 117 · 152",
      cmyk: "86 · 42 · 24 · 8",
      hsb: "195° · 87% · 59%",
      tints: { "100": "#137598", "75": "#4E97B2", "50": "#89BACC", "25": "#C4DDE5" },
      darkText: false,
      wcag: "AA 5.6:1 (Blanco)"
    },
    {
      code: "032 C",
      name: "Rojo Señal / Coral Vivo",
      role: "Alertas · Eventos Críticos, Novedades y Urgencia",
      hex: "#EF434D",
      rgb: "239 · 67 · 77",
      cmyk: "0 · 89 · 68 · 0",
      hsb: "356° · 72% · 94%",
      tints: { "100": "#EF434D", "75": "#F37279", "50": "#F7A1A6", "25": "#FBD0D2" },
      darkText: false,
      wcag: "AA 4.5:1 (Blanco)"
    },
    {
      code: "137 C",
      name: "Ámbar Cálido / Mandarina",
      role: "Energía · Convocatorias, Emprendimiento y Juventud",
      hex: "#F9A12C",
      rgb: "249 · 161 · 44",
      cmyk: "0 · 43 · 93 · 0",
      hsb: "34° · 82% · 97%",
      tints: { "100": "#F9A12C", "75": "#FAB860", "50": "#FCD095", "25": "#FEE7CA" },
      darkText: true,
      wcag: "AAA 9.4:1 (Grafito)"
    },
    {
      code: "100-7 C",
      name: "Violeta Real / Índigo",
      role: "Ciencia · Investigación Avanzada, TIC y Vanguardia",
      hex: "#532D87",
      rgb: "83 · 45 · 135",
      cmyk: "84 · 95 · 0 · 0",
      hsb: "264° · 66% · 53%",
      tints: { "100": "#532D87", "75": "#7E61A5", "50": "#A996C3", "25": "#D4CAE1" },
      darkText: false,
      wcag: "AAA 8.8:1 (Blanco)"
    }
  ]
};

// Función de utilidad para escape seguro de XML/SVG
function escapeXml(unsafe) {
  return String(unsafe ?? '').replace(/[<>&'"]/g, c => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  });
}

// Estado reactivo
let currentFilter = 'all';
let currentSearch = '';
let activeFormat = 'hex';
let selectedSandboxColor = PALETTE_DATA.primary[0];

// Inicialización en DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  renderPalettes();
  setupSearch();
  setupFilters();
  setupQuickFormat();
  setupSandbox();
  setupExporter();
  setupTypeLab();
  initLogoStudio();
  initSlideStudio();
});

// Renderizar tarjetas de color
function renderPalettes() {
  const primaryContainer = document.getElementById('primary-list');
  const secondaryContainer = document.getElementById('secondary-list');
  const primarySection = document.getElementById('section-primary');
  const secondarySection = document.getElementById('section-secondary');

  const filteredPrimary = filterColors(PALETTE_DATA.primary);
  const filteredSecondary = filterColors(PALETTE_DATA.secondary);

  if (primaryContainer) {
    primaryContainer.innerHTML = filteredPrimary.map(col => createCardHTML(col)).join('');
  }
  if (secondaryContainer) {
    secondaryContainer.innerHTML = filteredSecondary.map(col => createCardHTML(col)).join('');
  }

  // Visibilidad de secciones según filtro
  if (primarySection) {
    primarySection.style.display = (currentFilter === 'secondary' || filteredPrimary.length === 0) ? 'none' : 'flex';
  }
  if (secondarySection) {
    secondarySection.style.display = (currentFilter === 'primary' || filteredSecondary.length === 0) ? 'none' : 'flex';
  }

  attachCardEvents();
}

// Filtro por búsqueda y categoría
function filterColors(list) {
  if (currentSearch.trim() === '') return list;
  const q = currentSearch.toLowerCase().trim();
  return list.filter(col => 
    col.code.toLowerCase().includes(q) ||
    col.name.toLowerCase().includes(q) ||
    col.hex.toLowerCase().includes(q) ||
    col.role.toLowerCase().includes(q)
  );
}

// Generar HTML de tarjeta idéntica a FigCraft
function createCardHTML(col) {
  const textColor = col.darkText ? '#0F172A' : '#FFFFFF';
  const badgeBg = col.darkText ? 'rgba(15, 23, 42, 0.12)' : 'rgba(255, 255, 255, 0.22)';

  return `
    <div class="color-card" data-code="${col.code}">
      <div class="card-swatches">
        <!-- 100% Solid -->
        <div class="swatch-solid" style="background-color: ${col.hex}; color: ${textColor};" data-copy="${col.hex}" title="Copiar ${col.hex}">
          <div class="pantone-badge" style="background-color: ${badgeBg}; color: ${textColor};">PANTONE®</div>
          <div class="pantone-code">${col.code}</div>
          <div class="scale-tag">100% SÓLIDO</div>
        </div>

        <!-- Tint 75% -->
        <div class="swatch-tint" style="background-color: ${col.tints['75']};" data-copy="${col.tints['75']}" title="Copiar tinte 75%: ${col.tints['75']}">
          <span class="tint-label" style="color: ${textColor};">75%</span>
        </div>

        <!-- Tint 50% -->
        <div class="swatch-tint" style="background-color: ${col.tints['50']};" data-copy="${col.tints['50']}" title="Copiar tinte 50%: ${col.tints['50']}">
          <span class="tint-label" style="color: #0F172A;">50%</span>
        </div>

        <!-- Tint 25% -->
        <div class="swatch-tint" style="background-color: ${col.tints['25']};" data-copy="${col.tints['25']}" title="Copiar tinte 25%: ${col.tints['25']}">
          <span class="tint-label" style="color: #0F172A;">25%</span>
        </div>
      </div>

      <div class="card-content">
        <div class="card-heading">
          <div class="card-title">PANTONE® ${col.code} — ${col.name}</div>
          <div class="card-role">${col.role}</div>
        </div>

        <div class="metrics-row">
          <div class="metric-pill pill-hex" data-copy="${col.hex}" title="Copiar HEX">
            <span class="metric-label">HEX</span>
            <span class="metric-value">${col.hex}</span>
          </div>

          <div class="metric-pill" data-copy="${col.rgb}" title="Copiar RGB">
            <span class="metric-label">RGB</span>
            <span class="metric-value">${col.rgb}</span>
          </div>

          <div class="metric-pill" data-copy="${col.cmyk}" title="Copiar CMYK">
            <span class="metric-label">CMYK</span>
            <span class="metric-value">${col.cmyk}</span>
          </div>

          <div class="metric-pill" data-copy="${col.hsb}" title="Copiar HSB">
            <span class="metric-label">HSB</span>
            <span class="metric-value">${col.hsb}</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Eventos de clic para copiar
function attachCardEvents() {
  document.querySelectorAll('[data-copy]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const val = el.getAttribute('data-copy');
      copyToClipboard(val);
    });
  });
}

// Copiar al portapapeles con micro-animación y toast
function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`Copiado al portapapeles: ${text}`);
  }).catch(() => {
    // Fallback tradicional
    const tempInput = document.createElement('input');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    showToast(`Copiado: ${text}`);
  });
}

// Toast de notificación
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toast-text');
  if (!toast || !toastText) return;

  toastText.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

// Configurar buscador
function setupSearch() {
  const searchInput = document.getElementById('search-input');
  if (!searchInput) return;

  searchInput.addEventListener('input', (e) => {
    currentSearch = e.target.value;
    renderPalettes();
  });
}

// Configurar pestañas de filtrado
function setupFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.getAttribute('data-filter');
      renderPalettes();
    });
  });
}

// Selector de formato rápido
function setupQuickFormat() {
  const pills = document.querySelectorAll('.format-pill');
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeFormat = pill.getAttribute('data-format');
      showToast(`Formato de copiado predeterminado: ${activeFormat.toUpperCase()}`);
    });
  });
}

// Configuración del Sandbox de Componentes UI
function setupSandbox() {
  const dotsContainer = document.getElementById('sandbox-dots');
  if (!dotsContainer) return;

  const allColors = [...PALETTE_DATA.primary, ...PALETTE_DATA.secondary];
  dotsContainer.innerHTML = allColors.map((col, idx) => `
    <div class="color-dot ${idx === 0 ? 'active' : ''}" 
         style="background-color: ${col.hex};" 
         data-hex="${col.hex}" 
         title="Pantone ${col.code} (${col.name})"></div>
  `).join('');

  dotsContainer.querySelectorAll('.color-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      dotsContainer.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
      const hex = dot.getAttribute('data-hex');
      const found = allColors.find(c => c.hex.toLowerCase() === hex.toLowerCase());
      if (found) {
        selectedSandboxColor = found;
        updateSandboxUI();
      }
    });
  });

  updateSandboxUI();
}

// Actualizar componentes del sandbox
function updateSandboxUI() {
  const col = selectedSandboxColor;
  const textColor = col.darkText ? '#0F172A' : '#FFFFFF';

  const btnPrimary = document.getElementById('demo-btn-primary');
  const btnSecondary = document.getElementById('demo-btn-secondary');
  const alertBox = document.getElementById('demo-alert');
  const badgePill = document.getElementById('demo-badge');
  const kpiValue = document.getElementById('demo-kpi-value');
  const sandboxTitle = document.getElementById('sandbox-selected-name');

  if (btnPrimary) {
    btnPrimary.style.backgroundColor = col.hex;
    btnPrimary.style.color = textColor;
    btnPrimary.textContent = `Botón Oficial · ${col.code}`;
  }

  if (btnSecondary) {
    btnSecondary.style.borderColor = col.hex;
    btnSecondary.style.color = col.hex;
    btnSecondary.textContent = `Acción Secundaria · ${col.code}`;
  }

  if (alertBox) {
    alertBox.style.borderLeftColor = col.hex;
    alertBox.style.backgroundColor = col.tints['25'] + '50';
  }

  if (badgePill) {
    badgePill.style.backgroundColor = col.hex;
    badgePill.style.color = textColor;
    badgePill.textContent = `PANTONE ${col.code}`;
  }

  if (kpiValue) {
    kpiValue.style.color = col.hex;
  }

  if (sandboxTitle) {
    sandboxTitle.textContent = `${col.code} — ${col.name} (${col.hex})`;
  }
}

// Configuración del exportador de código
function setupExporter() {
  const tabs = document.querySelectorAll('.export-tab-btn');
  const codeBox = document.getElementById('export-code');
  const copyBtn = document.getElementById('copy-export-code');
  const fileLabel = document.getElementById('export-filename');
  const statsLabel = document.getElementById('export-stats');
  if (!tabs.length || !codeBox) return;

  const allColors = [...PALETTE_DATA.primary, ...PALETTE_DATA.secondary];

  const fileNames = {
    css: 'udea-tokens.css',
    tailwind: 'tailwind.config.js',
    scss: '_udea-tokens.scss',
    json: 'udea-tokens.json'
  };

  const codeGenerators = {
    css: () => {
      let out = `/* Tokens Oficiales — Universidad de Antioquia (UdeA) */\n:root {\n`;
      allColors.forEach(c => {
        const slug = c.code.toLowerCase().replace(/[^a-z0-9]/g, '');
        out += `  --udea-p${slug}: ${c.hex}; /* ${c.name} */\n`;
      });
      out += `}`;
      return out;
    },
    tailwind: () => {
      let out = `// tailwind.config.js - Paleta Institucional UdeA\nmodule.exports = {\n  theme: {\n    extend: {\n      colors: {\n        udea: {\n`;
      allColors.forEach(c => {
        const slug = c.code.toLowerCase().replace(/[^a-z0-9]/g, '');
        out += `          'p${slug}': {\n            DEFAULT: '${c.hex}',\n            75: '${c.tints['75']}',\n            50: '${c.tints['50']}',\n            25: '${c.tints['25']}',\n          },\n`;
      });
      out += `        }\n      }\n    }\n  }\n};`;
      return out;
    },
    scss: () => {
      let out = `// Variables SCSS - Paleta UdeA\n`;
      allColors.forEach(c => {
        const slug = c.code.toLowerCase().replace(/[^a-z0-9]/g, '');
        out += `$udea-p${slug}: ${c.hex}; // ${c.name}\n`;
      });
      return out;
    },
    json: () => {
      const obj = {
        name: "Paleta Institucional UdeA",
        colors: allColors.map(c => ({
          pantone: c.code,
          name: c.name,
          hex: c.hex,
          rgb: c.rgb,
          cmyk: c.cmyk,
          hsb: c.hsb,
          tints: c.tints
        }))
      };
      return JSON.stringify(obj, null, 2);
    }
  };

  function updateCode(format) {
    if (codeGenerators[format]) {
      const text = codeGenerators[format]();
      codeBox.textContent = text;
      if (fileLabel) fileLabel.textContent = fileNames[format] || text;
      if (statsLabel) {
        const lines = text.split('\n').length;
        statsLabel.textContent = `${lines} líneas · ${text.length} caracteres`;
      }
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const format = tab.getAttribute('data-format');
      updateCode(format);
    });
  });

  if (copyBtn) {
    const label = copyBtn.querySelector('span');
    copyBtn.addEventListener('click', () => {
      copyToClipboard(codeBox.textContent);
      copyBtn.classList.add('copied');
      if (label) label.textContent = '¡Copiado!';
      setTimeout(() => {
        copyBtn.classList.remove('copied');
        if (label) label.textContent = 'Copiar';
      }, 1600);
    });
  }

  // Cargar CSS por defecto
  updateCode('css');
}

/* ==========================================================================
   MÓDULO: LABORATORIO TIPOGRÁFICO
   ========================================================================== */

function setupTypeLab() {
  const family = document.getElementById('typelab-family');
  const weight = document.getElementById('typelab-weight');
  const size = document.getElementById('typelab-size');
  const leading = document.getElementById('typelab-leading');
  const text = document.getElementById('typelab-text');
  const preview = document.getElementById('typelab-preview');
  const readout = document.getElementById('typelab-readout');
  const sizeVal = document.getElementById('typelab-size-val');
  const leadingVal = document.getElementById('typelab-leading-val');
  if (!family || !preview) return;

  const WEIGHT_NAMES = { '400-normal': 'Regular', '400-italic': 'Italic', '700-normal': 'Bold', '700-italic': 'Bold Italic' };

  function render() {
    const [w, st] = (weight.value || '400-normal').split('-');
    const px = parseInt(size.value, 10) || 48;
    const lh = (parseInt(leading.value, 10) || 120) / 100;
    preview.style.fontFamily = family.value;
    preview.style.fontWeight = w;
    preview.style.fontStyle = st;
    preview.style.fontSize = px + 'px';
    preview.style.lineHeight = String(lh);
    preview.textContent = (text.value || '').trim() || 'Universidad de Antioquia';
    const famShort = family.options[family.selectedIndex].textContent;
    const label = `${px}px · ${WEIGHT_NAMES[weight.value] || ''} · ${lh} · ${famShort}`;
    if (readout) readout.textContent = label;
    if (sizeVal) sizeVal.textContent = px + 'px';
    if (leadingVal) leadingVal.textContent = String(lh);
  }

  [family, weight, size, leading].forEach(el => el && el.addEventListener('input', render));
  if (text) text.addEventListener('input', render);
  render();
}

/* ==========================================================================
   MÓDULO: ESTUDIO VECTORIAL Y PERSONALIZADOR DE MARCA UDEA
   ========================================================================== */

function initLogoStudio() {
  const container = document.getElementById('studio-svg-container');
  if (!container || !window.UDEA_PATHS) return;

  // Estado del Estudio
  const studioState = {
    layout: 'horizontal', // 'horizontal' | 'vertical' | 'wordmark' | 'simple'
    unitText: 'Facultad de Ingeniería',
    logoColor: '#026937',
    bgColor: 'transparent',
    includeTrademark: false,
    zoom: 1
  };

  // Referencias a elementos UI
  const layoutButtons = document.querySelectorAll('#studio-layout-control .studio-seg-btn');
  const trademarkToggle = document.getElementById('studio-trademark-toggle');
  const unitSelect = document.getElementById('studio-unit-select');
  const customWrapper = document.getElementById('studio-custom-wrapper');
  const customInput = document.getElementById('studio-custom-text');
  const subtextGroup = document.getElementById('studio-subtext-group');
  const paletteChipsContainer = document.getElementById('studio-logo-colors');
  const recoChipsContainer = document.getElementById('studio-reco-colors');
  const customPicker = document.getElementById('studio-custom-picker');
  const customHex = document.getElementById('studio-custom-hex');
  const customApply = document.getElementById('studio-custom-apply');
  const customFlag = document.getElementById('studio-custom-flag');
  const bgChips = document.querySelectorAll('.studio-bg-chip');
  const currentColorHex = document.getElementById('studio-current-color-hex');
  const currentBgHex = document.getElementById('studio-current-bg-hex');
  const artboard = document.getElementById('studio-artboard');
  const dimensionsLabel = document.getElementById('studio-dimensions-label');
  const zoomLevelLabel = document.getElementById('studio-zoom-level');

  // Colores permitidos por el Manual de Identidad §4 (Reglas de Aplicación del Color):
  // el escudo SOLO puede ir en verde institucional, blanco (negativo) o negro (monotinta).
  const studioColors = [
    { name: 'Pantone 349 C (Verde Institucional · uso normal)', hex: '#026937' },
    { name: 'Blanco Puro (negativo sobre fondos oscuros)', hex: '#FFFFFF' },
    { name: 'Negro Grafito (monotinta / escala de grises)', hex: '#0F172A' }
  ];

  // Colores normativos del escudo (Manual §4). Todo lo demás = experimental.
  const NORMATIVE_HEX = ['#026937', '#FFFFFF', '#0F172A'];

  function isNormative(hex) {
    return NORMATIVE_HEX.includes(String(hex || '').toUpperCase());
  }

  function normalizeHex(raw) {
    let h = String(raw || '').trim();
    if (!h.startsWith('#')) h = '#' + h;
    const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(h);
    if (!m) return null;
    if (m[1].length === 3) h = '#' + m[1].split('').map(c => c + c).join('');
    return h.toUpperCase();
  }

  function markActiveChip(container, chip) {
    document.querySelectorAll('.studio-color-chip').forEach(c => c.classList.remove('active'));
    if (chip) chip.classList.add('active');
  }

  // Selección de chip activo por valor HEX
  function setActiveChipByHex(hex) {
    const target = String(hex || '').toUpperCase();
    let found = false;
    document.querySelectorAll('.studio-color-chip').forEach(c => {
      const chipHex = String(c.getAttribute('data-hex') || '').toUpperCase();
      if (chipHex === target && !found) {
        c.classList.add('active');
        found = true;
      } else {
        c.classList.remove('active');
      }
    });
  }

  function applyLogoColor(hex, chip) {
    studioState.logoColor = hex;
    if (currentColorHex) currentColorHex.textContent = hex;
    if (customPicker) customPicker.value = hex;
    if (customHex) customHex.value = hex;
    if (chip) {
      markActiveChip(null, chip);
    } else {
      setActiveChipByHex(hex);
    }
    updateNormFlag(hex);
    renderStudioSVG();
  }

  // Función inteligente para evitar que el logo quede invisible:
  // Ajusta automáticamente el color del logo a la norma institucional (#FFFFFF en oscuros, #026937 en claros)
  function autoAdjustLogoColorForBackground(bg) {
    const darkBg = bg && bg !== 'transparent' && (DARK_BGS.includes(bg) || isDarkHex(bg));
    const currentHex = String(studioState.logoColor || '').toUpperCase();

    if (darkBg) {
      // Sobre fondo oscuro: el logo verde (#026937) o negro (#0F172A) queda invisible.
      // Si el color actual no tiene buen contraste (ej. verde, negro u otro oscuro), pasar a Blanco Puro (#FFFFFF)
      if (currentHex === '#026937' || currentHex === '#0F172A' || isDarkHex(currentHex)) {
        applyLogoColor('#FFFFFF', null);
      }
    } else {
      // Sobre fondo claro o transparente: el logo blanco (#FFFFFF) queda invisible.
      if (currentHex === '#FFFFFF') {
        applyLogoColor('#026937', null);
      }
    }
  }

  function updateNormFlag(hex) {
    if (!customFlag) return;
    const ok = isNormative(hex);
    customFlag.textContent = ok ? 'Normativo' : 'Experimental';
    customFlag.classList.toggle('is-experimental', !ok);
  }

  if (paletteChipsContainer) {
    paletteChipsContainer.innerHTML = '';
    studioColors.forEach((col, idx) => {
      const chip = document.createElement('button');
      chip.className = 'studio-color-chip' + (idx === 0 ? ' active' : '');
      chip.style.backgroundColor = col.hex;
      if (col.hex === '#FFFFFF') chip.style.border = '1px solid #CBD5E1';
      chip.title = `${col.name} (${col.hex})`;
      chip.setAttribute('data-hex', col.hex);

      chip.addEventListener('click', () => {
        applyLogoColor(col.hex, chip);
      });

      paletteChipsContainer.appendChild(chip);
    });
  }

  // Recomendados: los 12 tonos oficiales (solo 349 C es normativo para el escudo)
  if (recoChipsContainer && typeof PALETTE_DATA !== 'undefined') {
    recoChipsContainer.innerHTML = '';
    [...PALETTE_DATA.primary, ...PALETTE_DATA.secondary].forEach(col => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'studio-color-chip';
      chip.style.backgroundColor = col.hex;
      if (col.hex === '#FFFFFF') chip.style.border = '1px solid #CBD5E1';
      chip.title = `${col.name} (${col.code} · ${col.hex})`;
      chip.setAttribute('data-hex', col.hex);
      chip.addEventListener('click', () => applyLogoColor(col.hex, chip));
      recoChipsContainer.appendChild(chip);
    });
  }

  // Color personalizado: picker en vivo + campo HEX con validación
  if (customPicker) {
    customPicker.addEventListener('input', () => {
      applyLogoColor(customPicker.value.toUpperCase(), null);
    });
  }

  if (customApply) {
    customApply.addEventListener('click', () => {
      const hex = normalizeHex(customHex ? customHex.value : '');
      if (!hex) {
        showToast('HEX inválido. Ejemplo válido: #F9A12C');
        return;
      }
      applyLogoColor(hex, null);
    });
  }

  if (customHex) {
    customHex.addEventListener('keydown', e => {
      if (e.key === 'Enter' && customApply) customApply.click();
    });
  }

  updateNormFlag(studioState.logoColor);

  // Cambio de Layout con transición suave entre composiciones
  let switchTimer = null;
  layoutButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-layout');
      if (next === studioState.layout) return;
      layoutButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      studioState.layout = next;

      // La dependencia SOLO acompaña a la versión horizontal (Manual §2.1):
      // en vertical (prohibido §2.2), emblema y simplificado se oculta el grupo.
      if (subtextGroup) {
        subtextGroup.style.display = studioState.layout === 'horizontal' ? 'flex' : 'none';
      }

      if (container) container.classList.add('switching');
      clearTimeout(switchTimer);
      switchTimer = setTimeout(() => {
        renderStudioSVG();
        if (container) container.classList.remove('switching');
      }, 180);
    });
  });

  if (trademarkToggle) {
    trademarkToggle.addEventListener('change', () => {
      studioState.includeTrademark = !!trademarkToggle.checked;
      renderStudioSVG();
    });
  }

  // Selector de Dependencia
  if (unitSelect) {
    unitSelect.addEventListener('change', () => {
      const val = unitSelect.value;
      if (val === 'custom') {
        customWrapper.style.display = 'block';
        studioState.unitText = customInput.value.trim();
        customInput.focus();
      } else if (val === 'none') {
        customWrapper.style.display = 'none';
        studioState.unitText = '';
      } else {
        customWrapper.style.display = 'none';
        studioState.unitText = val;
      }
      renderStudioSVG();
    });
  }

  if (customInput) {
    customInput.addEventListener('input', () => {
      studioState.unitText = customInput.value.trim();
      renderStudioSVG();
    });
  }

  // Chips de Fondo
  bgChips.forEach(chip => {
    chip.addEventListener('click', () => {
      bgChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const bg = chip.getAttribute('data-bg');
      studioState.bgColor = bg;

      if (currentBgHex) {
        currentBgHex.textContent = bg === 'transparent' ? 'Transparente' : bg;
      }

      if (bg === 'transparent') {
        artboard.classList.add('transparent-grid');
        artboard.style.backgroundColor = 'transparent';
      } else {
        artboard.classList.remove('transparent-grid');
        artboard.style.backgroundColor = bg;
      }

      // Función de ajuste automático: evita que el logo quede invisible al cambiar el fondo
      autoAdjustLogoColorForBackground(bg);

      renderStudioSVG();
    });
  });

  // Controles de Zoom
  const btnZoomIn = document.getElementById('btn-zoom-in');
  const btnZoomOut = document.getElementById('btn-zoom-out');
  const btnZoomReset = document.getElementById('btn-zoom-reset');

  function updateZoom(newZoom) {
    studioState.zoom = Math.max(0.5, Math.min(2.5, newZoom));
    if (artboard) {
      artboard.style.transform = `scale(${studioState.zoom})`;
    }
    if (zoomLevelLabel) {
      zoomLevelLabel.textContent = `${Math.round(studioState.zoom * 100)}%`;
    }
  }

  if (btnZoomIn) btnZoomIn.addEventListener('click', () => updateZoom(studioState.zoom + 0.15));
  if (btnZoomOut) btnZoomOut.addEventListener('click', () => updateZoom(studioState.zoom - 0.15));
  if (btnZoomReset) btnZoomReset.addEventListener('click', () => updateZoom(1));

  // Generador central de SVG en string limpio (geometría conforme al Manual §2)
  // Arte nativo en el espacio 202x250 del SVG maestro:
  //   escudo x[36.5,165.3] y[12.7,171.9] · texto x[15.2,186.7] y[179,222.8] · año x[77.6,124.2] y[229.3,237.3]
  const DARK_BGS = ['#026937', '#0F172A', '#70205B', '#000000'];

  function isDarkHex(hex) {
    const m = /^#([0-9a-f]{6})$/i.exec(String(hex || '').trim());
    if (!m) return false;
    const n = parseInt(m[1], 16);
    const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return ((0.2126 * r + 0.7152 * g + 0.0722 * b) / 255) < 0.35;
  }

  // Subtítulo de dependencia: 7740 C sobre fondos claros, blanco sobre oscuros (Manual §4).
  // Con color personalizado (experimental), el subtítulo sigue el tema elegido.
  function unitFill() {
    const bg = studioState.bgColor;
    const darkBg = bg && bg !== 'transparent' && (DARK_BGS.includes(bg) || isDarkHex(bg));
    if (darkBg) return '#FFFFFF';
    if (!isNormative(studioState.logoColor)) return studioState.logoColor;
    return '#35944B';
  }

  // Tamaño del subtítulo en viewBox 1024x330:
  // Centrado en el eje del logosímbolo completo (x=512), tamaño proporcional con límite superior 54px
  function unitFontSize(text) {
    const len = String(text || '').length;
    const fit = 960 / (0.46 * Math.max(len, 1));
    return Math.max(24, Math.min(54, Math.floor(fit)));
  }

  function generateSVGString() {
    const pShield = window.UDEA_PATHS['escudo-emblema-horquillado'];
    const pMainText = window.UDEA_PATHS['texto-universidad-de-antioquia'];
    const pCleanText = window.UDEA_PATHS['logotipo-universidad-de-antioquia'] || pMainText;
    const pYear = window.UDEA_PATHS['texto-ano-1803'];
    const pSimple = window.UDEA_PATHS['marca-udea-simplificada'];
    const color = studioState.logoColor;
    const bg = studioState.bgColor;
    const hasBg = bg && bg !== 'transparent';
    const bgRect = hasBg ? `\n  <rect width="100%" height="100%" fill="${bg}" />` : '';
    const unit = studioState.unitText;
    const layout = studioState.layout;
    const hasTM = !!studioState.includeTrademark;
    const sub = unitFill();
    const safeUnit = escapeXml(unit);

    if (layout === 'horizontal') {
      // Horizontal institucional oficial (Manual §2.1):
      // - Escudo horquillado con año fundacional 1803 a la izquierda.
      // - Bloque UNIVERSIDAD DE ANTIOQUIA limpio (sin cortes ni líneas blancas) a la derecha.
      // - Nombre de la dependencia centrado en la parte inferior de todo el logosímbolo en Times New Roman Bold (#35944B o blanco en oscuros).
      const hasUnit = unit && unit.length > 0;
      const fs = unitFontSize(unit);
      const vbH = hasUnit ? 330 : 260;

      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 ${vbH}" width="1024" height="${vbH}">
  <title>Logosímbolo horizontal UdeA${hasUnit ? ' — ' + safeUnit : ''}</title>
  <desc>Escudo con horquillado de 1922 y año 1803 a la izquierda y leyenda UNIVERSIDAD DE ANTIOQUIA a la derecha${hasUnit ? ', con la dependencia ' + safeUnit + ' centrada en la parte inferior' : ''}.</desc>
  <style>
    .udea-fill { fill: ${color}; }
    .udea-subtext {
      font-family: 'Times New Roman', Times, serif;
      font-size: ${fs}px;
      font-weight: 700;
      text-anchor: middle;
      fill: ${sub};
    }
  </style>${bgRect}
  <g id="marca-udea-horizontal" class="udea-fill" fill="${color}">
    <!-- Escudo UdeA con Horquillado y Año 1803 -->
    <g transform="translate(-45, -12) scale(1.41)">
      <path id="escudo-orla" fill="${color}" fill-rule="evenodd" clip-rule="evenodd" d="${pShield}" />
      <g transform="translate(0, -53.5)">
        <path id="ano-1803" fill="${color}" fill-rule="evenodd" clip-rule="evenodd" d="${pYear}" />
      </g>
    </g>

    <!-- Bloque Tipográfico Principal limpio: UNIVERSIDAD DE ANTIOQUIA -->
    <g transform="translate(224, 15) scale(1.44)">
      <path id="texto-universidad" fill="${color}" fill-rule="evenodd" clip-rule="evenodd" d="${pCleanText}" />
    </g>

    ${hasTM ? `
    <!-- Signo de Marca Registrada ® -->
    <text x="1002" y="54" font-family="Arial, sans-serif" font-size="28" font-weight="700" fill="${color}">®</text>
    ` : ''}

    ${hasUnit ? `
    <!-- Dependencia / Unidad Académica (Times Bold, centrada inferiormente en el logosímbolo) -->
    <text x="512" y="308" class="udea-subtext" fill="${sub}">${safeUnit}</text>
    ` : ''}
  </g>
</svg>`;
    } else if (layout === 'vertical') {
      // Vertical clásica: NUNCA lleva dependencia (Manual §2.2, uso solemne).
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 258" width="260" height="258">
  <title>Logosímbolo vertical UdeA</title>
  <desc>Escudo con horquillado de 1922 arriba, leyenda UNIVERSIDAD DE ANTIOQUIA centrada debajo y año fundacional 1803. Uso solemne, sin dependencias.</desc>
  <style>
    .udea-fill { fill: ${color}; }
  </style>${bgRect}
  <g id="marca-udea-vertical" class="udea-fill" fill="${color}">
    <!-- Escudo, Tipografía Institucional y Año 1803 -->
    <g transform="translate(29, 10)">
      <path id="escudo-orla" fill="${color}" fill-rule="evenodd" clip-rule="evenodd" d="${pShield}" />
      <path id="texto-universidad" fill="${color}" fill-rule="evenodd" clip-rule="evenodd" d="${pMainText}" />
      <path id="ano-1803" fill="${color}" fill-rule="evenodd" clip-rule="evenodd" d="${pYear}" />
    </g>
    ${hasTM ? `<text x="224" y="34" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="${color}">®</text>` : ''}
  </g>
</svg>`;
    } else if (layout === 'wordmark') {
      // Logotipo "Universidad de Antioquia" (oficial: piezas digitales, streaming, reducción extrema y campañas)
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 568 176" width="568" height="176">
  <title>Logotipo Universidad de Antioquia</title>
  <desc>Logotipo tipográfico oficial UNIVERSIDAD DE ANTIOQUIA en Times New Roman trazada. Uso aprobado por la Dirección de Comunicaciones.</desc>
  <style>
    .udea-fill { fill: ${color}; }
  </style>${bgRect}
  <g id="logotipo-universidad-de-antioquia" class="udea-fill" fill="${color}">
    <g transform="translate(10, 5)">
      <path id="logotipo-udea" fill="${color}" fill-rule="evenodd" clip-rule="evenodd" d="${pCleanText}" />
    </g>
    ${hasTM ? `<text x="536" y="36" font-family="Arial, sans-serif" font-size="22" font-weight="700" fill="${color}">®</text>` : ''}
  </g>
</svg>`;
    } else {
      // Marca Simplificada UdeA (Roboto Slab Bold, redes sociales, públicos jóvenes y campañas)
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 28 336 104" width="336" height="104">
  <title>UdeA — logotipo simplificado</title>
  <desc>Logotipo simplificado UdeA en Roboto Slab Bold. Redes sociales y comunicación dirigida a estudiantes y públicos jóvenes.</desc>
  <style>
    .udea-fill { fill: ${color}; }
  </style>${bgRect}
  <g id="marca-udea-simplificada" class="udea-fill" fill="${color}">
    <path id="udea-simple" fill="${color}" fill-rule="evenodd" clip-rule="evenodd" d="${pSimple}" />
    ${hasTM ? `<text x="312" y="54" font-family="Arial, sans-serif" font-size="20" font-weight="700" fill="${color}">®</text>` : ''}
  </g>
</svg>`;
    }
  }

  function escapeXml(unsafe) {
    return String(unsafe ?? '').replace(/[<>&'"]/g, c => {
      switch (c) {
        case '<': return '&lt;';
        case '>': return '&gt;';
        case '&': return '&amp;';
        case '\'': return '&apos;';
        case '"': return '&quot;';
      }
    });
  }

  // Renderizar en el contenedor interactivo
  function renderStudioSVG() {
    const svgCode = generateSVGString();
    container.innerHTML = svgCode;

    // Alerta de contraste: logo y fondo del mismo bando = ilegible (Manual §4)
    const darkLogo = isDarkHex(studioState.logoColor);
    const bg = studioState.bgColor;
    const darkBg = !!bg && bg !== 'transparent' && (DARK_BGS.includes(bg) || isDarkHex(bg));
    const lowContrast = darkLogo === darkBg;
    const statusDot = document.querySelector('#logo-studio .studio-status-dot');
    if (statusDot) statusDot.style.backgroundColor = lowContrast ? '#F59E0B' : '#10B981';

    if (dimensionsLabel) {
      let base;
      if (studioState.layout === 'horizontal') {
        base = `Logosímbolo Horizontal · ${studioState.unitText || 'Universidad de Antioquia'}`;
      } else if (studioState.layout === 'vertical') {
        base = 'Logosímbolo Vertical · uso principal y solemne (sin dependencia)';
      } else if (studioState.layout === 'wordmark') {
        base = 'Logotipo "Universidad de Antioquia" · streaming y reducción';
      } else {
        base = 'Logotipo "UdeA" Simplificado · Roboto Slab Bold';
      }
      if (studioState.includeTrademark) {
        base += ' · Marca ®';
      }
      dimensionsLabel.textContent = lowContrast
        ? `${base} · Contraste bajo: cambia el fondo o el color`
        : base;
      if (!isNormative(studioState.logoColor)) {
        dimensionsLabel.textContent += ' · Experimental (fuera de norma §4)';
      }
    }
  }

  // Inicializar estado de fondo
  artboard.classList.add('transparent-grid');
  renderStudioSVG();

  // Acciones de Exportación
  const btnExportSVG = document.getElementById('btn-export-svg');
  const btnExportPNG = document.getElementById('btn-export-png');
  const btnCopySVG = document.getElementById('btn-copy-svg');

  if (btnExportSVG) {
    btnExportSVG.addEventListener('click', () => {
      const svgData = generateSVGString();
      const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const cleanName = (studioState.unitText || 'UdeA').toLowerCase().replace(/[^a-z0-9]/g, '_');
      link.download = `logo_udea_${studioState.layout}_${cleanName}.svg`;
      link.href = url;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast('SVG descargado exitosamente');
    });
  }

  if (btnCopySVG) {
    btnCopySVG.addEventListener('click', () => {
      const svgData = generateSVGString();
      copyToClipboard(svgData);
      showToast('Código SVG copiado al portapapeles');
    });
  }

  if (btnExportPNG) {
    btnExportPNG.addEventListener('click', () => {
      showToast('Generando PNG en alta resolución...');
      const svgString = generateSVGString();
      const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const blobURL = window.URL.createObjectURL(svgBlob);
      const image = new Image();

      image.onload = () => {
        const scale = 3; // Escala 3x para nitidez HD
        const canvas = document.createElement('canvas');
        canvas.width = image.width * scale;
        canvas.height = image.height * scale;
        const ctx = canvas.getContext('2d');

        // Si hay fondo configurado y no es transparente, rellenarlo
        if (studioState.bgColor && studioState.bgColor !== 'transparent') {
          ctx.fillStyle = studioState.bgColor;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

        canvas.toBlob(blob => {
          if (!blob) { showToast('No se pudo generar el PNG'); return; }
          const pngUrl = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          const cleanName = (studioState.unitText || 'UdeA').toLowerCase().replace(/[^a-z0-9]/g, '_');
          link.download = `logo_udea_${studioState.layout}_${cleanName}_hd.png`;
          link.href = pngUrl;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          setTimeout(() => window.URL.revokeObjectURL(pngUrl), 4000);
          showToast('PNG de alta resolución descargado');
        }, 'image/png');

        window.URL.revokeObjectURL(blobURL);
      };

      image.src = blobURL;
    });
  }
}

/* ==========================================================================
   MÓDULO: PLANTILLAS PARA PRESENTACIONES INSTITUCIONALES (ANEXO 4)
   ========================================================================== */
function initSlideStudio() {
  const container = document.getElementById('slide-canvas-container');
  if (!container) return;

  const slideState = {
    variant: 'horizontal', // 'horizontal' | 'wordmark' | 'simple'
    type: 'cover',         // 'cover' | 'content' | 'closing'
    theme: 'dark',         // 'dark' | 'light'
    title: 'Rendición de Cuentas e Informe de Gestión',
    unitText: 'Vicerrectoría de Investigación',
    presenter: 'Equipo de Dirección Institucional',
    date: 'Medellín · 2026',
    bodyText: '• Consolidación del Sistema Universitario de Investigación y laboratorios de alta tecnología.\n• Implementación de la política institucional de Ciencia Abierta con impacto social y territorial.\n• Fortalecimiento de semilleros y estímulos para jóvenes investigadores en todas las sedes y seccionales.\n• Eficiencia y sostenibilidad en la gestión y ejecución de recursos institucionales.'
  };

  function wrapSvgLines(text, maxChars, x, dy) {
    const words = String(text || '').trim().split(/\s+/);
    if (!words.length || !words[0]) return '';
    const lines = [];
    let current = words[0];
    for (let i = 1; i < words.length; i++) {
      if ((current + ' ' + words[i]).length <= maxChars) {
        current += ' ' + words[i];
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
    return lines.map((line, idx) => {
      const d = idx === 0 ? '0' : dy;
      return `<tspan x="${x}" dy="${d}">${escapeXml(line)}</tspan>`;
    }).join('');
  }

  function getSlideLogo(variant, color, x, y, targetWidth) {
    if (!window.UDEA_PATHS) return '';
    const pShield = window.UDEA_PATHS['escudo-emblema-horquillado'];
    const pYear = window.UDEA_PATHS['texto-ano-1803'];
    const pCleanText = window.UDEA_PATHS['logotipo-universidad-de-antioquia'] || window.UDEA_PATHS['texto-universidad-de-antioquia'];
    const pSimple = window.UDEA_PATHS['marca-udea-simplificada'];

    if (variant === 'horizontal') {
      const s = targetWidth / 1024;
      return `<g transform="translate(${x}, ${y}) scale(${s})" fill="${color}">
        <g transform="translate(-45, -12) scale(1.41)">
          <path fill-rule="evenodd" clip-rule="evenodd" d="${pShield}" />
          <g transform="translate(0, -53.5)">
            <path fill-rule="evenodd" clip-rule="evenodd" d="${pYear}" />
          </g>
        </g>
        <g transform="translate(224, 15) scale(1.44)">
          <path fill-rule="evenodd" clip-rule="evenodd" d="${pCleanText}" />
        </g>
      </g>`;
    } else if (variant === 'wordmark') {
      const s = targetWidth / 538;
      return `<g transform="translate(${x}, ${y}) scale(${s})" fill="${color}">
        <path fill-rule="evenodd" clip-rule="evenodd" d="${pCleanText}" />
      </g>`;
    } else if (variant === 'simple') {
      const s = targetWidth / 314;
      return `<g transform="translate(${x}, ${y}) scale(${s}) translate(0, -28)" fill="${color}">
        <path fill-rule="evenodd" clip-rule="evenodd" d="${pSimple}" />
      </g>`;
    }
    return '';
  }

  function generateSlideSVG() {
    const isDark = slideState.theme === 'dark';
    const isCover = slideState.type === 'cover';
    const isContent = slideState.type === 'content';
    const isClosing = slideState.type === 'closing';

    const logoColor = isDark ? '#FFFFFF' : '#026937';
    const textPrimary = isDark ? '#FFFFFF' : '#0F172A';
    const textSecondary = isDark ? '#E2E8F0' : '#475569';
    const textAccent = isDark ? '#A7D4B6' : '#35944B';
    const borderAccent = isDark ? '#35944B' : '#026937';
    const goldAccent = '#F9A12C';
    const safeTitle = escapeXml(slideState.title);
    const safeUnit = escapeXml(slideState.unitText);
    const safePresenter = escapeXml(slideState.presenter);
    const safeDate = escapeXml(slideState.date);

    let backgroundMarkup = '';
    if (isDark) {
      backgroundMarkup = `<defs>
    <linearGradient id="slideBgDarkGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#014D28" />
      <stop offset="100%" stop-color="#026937" />
    </linearGradient>
  </defs>
  <rect width="1920" height="1080" fill="url(#slideBgDarkGrad)" />
  <!-- Acentos decorativos de base -->
  <rect x="0" y="1066" width="1280" height="14" fill="${borderAccent}" />
  <rect x="1280" y="1066" width="640" height="14" fill="${goldAccent}" />`;
    } else {
      backgroundMarkup = `<rect width="1920" height="1080" fill="#FFFFFF" />
  <!-- Franja vertical izquierda institucional -->
  <rect x="0" y="0" width="16" height="1080" fill="#026937" />
  <!-- Acentos inferiores -->
  <rect x="16" y="1066" width="1264" height="14" fill="#026937" />
  <rect x="1280" y="1066" width="640" height="14" fill="${goldAccent}" />`;
    }

    let slideContentMarkup = '';

    if (isCover) {
      // 1. LÁMINA DE PORTADA
      const logoW = slideState.variant === 'horizontal' ? 520 : (slideState.variant === 'wordmark' ? 420 : 220);
      const logoSvg = getSlideLogo(slideState.variant, logoColor, 120, 100, logoW);
      const eyebrowText = safeUnit ? `UNIVERSIDAD DE ANTIOQUIA · ${safeUnit.toUpperCase()}` : 'UNIVERSIDAD DE ANTIOQUIA';

      slideContentMarkup = `
  <!-- Logo de Portada -->
  ${logoSvg}

  <!-- Categoría / Dependencia institucional (Arial Regular 16-18 pt) -->
  <text x="120" y="375" font-family="Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="2" fill="${textAccent}">${eyebrowText}</text>

  <!-- Título Principal de la Presentación (Arial Bold 28-36 pt) -->
  <text x="120" y="460" font-family="Arial, sans-serif" font-size="52" font-weight="700" fill="${textPrimary}">
    ${wrapSvgLines(slideState.title, 42, 120, '64px')}
  </text>

  <!-- Línea de Acento Dorado Oficial UdeA -->
  <rect x="120" y="620" width="140" height="5" rx="2.5" fill="${goldAccent}" />

  <!-- Bloque Inferior: Expositor y Fecha -->
  <g transform="translate(120, 880)">
    <!-- Columna Expositor -->
    <text x="0" y="0" font-family="Arial, sans-serif" font-size="14" font-weight="700" letter-spacing="1.5" fill="${textAccent}">EXPOSITOR / RESPONSABLE</text>
    <text x="0" y="32" font-family="Arial, sans-serif" font-size="24" font-weight="700" fill="${textPrimary}">${safePresenter || 'Equipo Institucional'}</text>

    <!-- Columna Fecha / Convocatoria -->
    <text x="700" y="0" font-family="Arial, sans-serif" font-size="14" font-weight="700" letter-spacing="1.5" fill="${textAccent}">FECHA / CONVOCATORIA</text>
    <text x="700" y="32" font-family="Arial, sans-serif" font-size="24" font-weight="700" fill="${textPrimary}">${safeDate || 'Medellín · 2026'}</text>
  </g>

  <!-- Pie Institucional Oficial (MinTIC 1519) -->
  <text x="120" y="1035" font-family="Arial, sans-serif" font-size="14" fill="${isDark ? '#CBD5E1' : '#64748B'}">Universidad de Antioquia · Institución de educación superior sujeta a inspección y vigilancia por el Ministerio de Educación Nacional</text>
  `;
    } else if (isContent) {
      // 2. LÁMINA DE CONTENIDO INTERNO
      const logoW = slideState.variant === 'horizontal' ? 320 : (slideState.variant === 'wordmark' ? 260 : 150);
      const logoSvg = getSlideLogo(slideState.variant, logoColor, 1480, 55, logoW);

      // Procesar viñetas / bullets
      const rawLines = String(slideState.bodyText || '').split('\n').map(l => l.trim()).filter(l => l.length > 0);
      let bulletsMarkup = '';
      let curY = 270;

      rawLines.forEach((lineText) => {
        const cleanText = lineText.replace(/^[•\-\*]\s*/, '');
        bulletsMarkup += `
    <g transform="translate(120, ${curY})">
      <!-- Icono de Viñeta Institucional -->
      <circle cx="14" cy="-8" r="9" fill="${borderAccent}" />
      <circle cx="14" cy="-8" r="4" fill="${goldAccent}" />
      <!-- Texto de la viñeta (Arial Regular 12-16 pt) -->
      <text x="44" y="0" font-family="Arial, sans-serif" font-size="26" fill="${isDark ? '#FFFFFF' : '#1E293B'}">
        ${wrapSvgLines(cleanText, 74, 164, '38px')}
      </text>
    </g>`;
        curY += 120;
      });

      slideContentMarkup = `
  <!-- Encabezado de Diapositiva -->
  <g id="slide-header">
    <text x="120" y="75" font-family="Arial, sans-serif" font-size="16" font-weight="700" letter-spacing="1.5" fill="${textAccent}">${safeUnit ? safeUnit.toUpperCase() : 'UNIVERSIDAD DE ANTIOQUIA'}</text>
    <text x="120" y="135" font-family="Arial, sans-serif" font-size="38" font-weight="700" fill="${textPrimary}">${safeTitle}</text>
    ${logoSvg}
    <!-- Línea separadora de encabezado -->
    <line x1="120" y1="180" x2="1800" y2="180" stroke="${isDark ? borderAccent : '#E2E8F0'}" stroke-width="2" />
    <line x1="120" y1="180" x2="380" y2="180" stroke="${goldAccent}" stroke-width="3" />
  </g>

  <!-- Área de Contenido Principal -->
  <g id="slide-body">
    ${bulletsMarkup}
  </g>

  <!-- Barra de Pie de Diapositiva -->
  <g id="slide-footer">
    <line x1="120" y1="990" x2="1800" y2="990" stroke="${isDark ? '#1B5E39' : '#E2E8F0'}" stroke-width="1.5" />
    <text x="120" y="1035" font-family="Arial, sans-serif" font-size="16" fill="${isDark ? '#CBD5E1' : '#64748B'}">Universidad de Antioquia · ${safeUnit || 'Alma Máter'}</text>
    <text x="960" y="1035" font-family="Arial, sans-serif" font-size="15" text-anchor="middle" fill="${textAccent}">Acreditación Institucional de Alta Calidad · MinEducación</text>
    <text x="1800" y="1035" font-family="Arial, sans-serif" font-size="16" text-anchor="end" fill="${isDark ? '#CBD5E1' : '#64748B'}">${safeDate || '2026'}</text>
  </g>
  `;
    } else if (isClosing) {
      // 3. LÁMINA DE CIERRE
      const logoW = slideState.variant === 'horizontal' ? 540 : (slideState.variant === 'wordmark' ? 440 : 250);
      const logoSvg = getSlideLogo(slideState.variant, logoColor, 120, 100, logoW);

      slideContentMarkup = `
  <!-- Logo de Cierre -->
  ${logoSvg}

  <!-- Lema / Identificador -->
  <text x="120" y="375" font-family="Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="2" fill="${textAccent}">UNIVERSIDAD DE ANTIOQUIA · DESDE 1803</text>

  <!-- Mensaje de Cierre / Titular Principal -->
  <text x="120" y="470" font-family="Arial, sans-serif" font-size="64" font-weight="700" fill="${textPrimary}">¡Muchas Gracias!</text>
  
  <text x="120" y="540" font-family="Arial, sans-serif" font-size="26" font-weight="400" fill="${textSecondary}">Ciencia, Cultura y Transformación Social al Servicio de la Sociedad</text>

  <!-- Línea de Acento Dorado -->
  <rect x="120" y="595" width="140" height="5" rx="2.5" fill="${goldAccent}" />

  <!-- Bloque de Contacto Institucional -->
  <g transform="translate(120, 720)">
    <text x="0" y="0" font-family="Arial, sans-serif" font-size="30" font-weight="700" fill="${textPrimary}">www.udea.edu.co</text>
    <text x="0" y="42" font-family="Arial, sans-serif" font-size="22" fill="${textSecondary}">Calle 67 N° 53 - 108 · Ciudad Universitaria · Medellín, Colombia</text>
    <text x="0" y="80" font-family="Arial, sans-serif" font-size="20" font-weight="700" fill="${textAccent}">${safeUnit || 'Universidad de Antioquia'}${safePresenter ? ' · ' + safePresenter : ''}</text>
  </g>

  <!-- Pie de Página Institucional -->
  <text x="120" y="1035" font-family="Arial, sans-serif" font-size="14" fill="${isDark ? '#CBD5E1' : '#64748B'}">Universidad de Antioquia · Institución de educación superior sujeta a inspección y vigilancia por el Ministerio de Educación Nacional</text>
  `;
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
  <title>Plantilla de Diapositiva UdeA — ${safeTitle}</title>
  <desc>Plantilla oficial según el Anexo 4 del Manual de Identidad Visual de la Universidad de Antioquia (Formato Widescreen 16:9, tipografía Arial).</desc>
  ${backgroundMarkup}
  ${slideContentMarkup}
</svg>`;
  }

  function renderSlideSVG() {
    const svgCode = generateSlideSVG();
    container.innerHTML = svgCode;
    const metaLabel = document.getElementById('slide-stage-meta-label');
    if (metaLabel) {
      const typeNames = { cover: 'Portada', content: 'Contenido', closing: 'Cierre' };
      const themeNames = { dark: 'Verde Institucional', light: 'Blanco Limpio' };
      metaLabel.textContent = `Widescreen 16:9 · Lámina de ${typeNames[slideState.type]} · Tema ${themeNames[slideState.theme]} · Fuente Arial`;
    }
  }

  // Escuchar controles de variante
  const variantBtns = document.querySelectorAll('#slide-variant-control .studio-seg-btn');
  variantBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      variantBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      slideState.variant = btn.dataset.variant;
      renderSlideSVG();
    });
  });

  // Escuchar controles de tipo de lámina
  const typeBtns = document.querySelectorAll('#slide-type-control .studio-seg-btn');
  const bodyGroup = document.getElementById('slide-group-body');
  typeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      typeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      slideState.type = btn.dataset.type;
      if (bodyGroup) {
        bodyGroup.style.display = slideState.type === 'content' ? 'flex' : 'none';
      }
      renderSlideSVG();
    });
  });

  // Escuchar controles de tema
  const themeBtns = document.querySelectorAll('#slide-theme-control .studio-seg-btn');
  themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      themeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      slideState.theme = btn.dataset.theme;
      renderSlideSVG();
    });
  });

  // Inputs dinámicos
  const titleInput = document.getElementById('slide-input-title');
  if (titleInput) {
    titleInput.addEventListener('input', e => {
      slideState.title = e.target.value;
      renderSlideSVG();
    });
  }

  const unitSelect = document.getElementById('slide-unit-select');
  const customUnitWrapper = document.getElementById('slide-custom-unit-wrapper');
  const customUnitInput = document.getElementById('slide-custom-unit-text');

  if (unitSelect) {
    unitSelect.addEventListener('change', e => {
      const val = e.target.value;
      if (val === 'custom') {
        if (customUnitWrapper) customUnitWrapper.style.display = 'block';
        slideState.unitText = customUnitInput ? customUnitInput.value : '';
      } else if (val === 'none') {
        if (customUnitWrapper) customUnitWrapper.style.display = 'none';
        slideState.unitText = '';
      } else {
        if (customUnitWrapper) customUnitWrapper.style.display = 'none';
        slideState.unitText = val;
      }
      renderSlideSVG();
    });
  }

  if (customUnitInput) {
    customUnitInput.addEventListener('input', e => {
      slideState.unitText = e.target.value;
      renderSlideSVG();
    });
  }

  const presenterInput = document.getElementById('slide-input-presenter');
  if (presenterInput) {
    presenterInput.addEventListener('input', e => {
      slideState.presenter = e.target.value;
      renderSlideSVG();
    });
  }

  const dateInput = document.getElementById('slide-input-date');
  if (dateInput) {
    dateInput.addEventListener('input', e => {
      slideState.date = e.target.value;
      renderSlideSVG();
    });
  }

  const bodyInput = document.getElementById('slide-input-body');
  if (bodyInput) {
    bodyInput.addEventListener('input', e => {
      slideState.bodyText = e.target.value;
      renderSlideSVG();
    });
  }

  // Exportaciones
  const btnExportSVG = document.getElementById('btn-slide-export-svg');
  if (btnExportSVG) {
    btnExportSVG.addEventListener('click', () => {
      const svgData = generateSlideSVG();
      const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.download = `diapositiva_udea_${slideState.type}_${slideState.variant}_16x9.svg`;
      link.href = url;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast('Diapositiva SVG 16:9 descargada');
    });
  }

  const btnCopySVG = document.getElementById('btn-slide-copy-svg');
  if (btnCopySVG) {
    btnCopySVG.addEventListener('click', () => {
      const svgData = generateSlideSVG();
      copyToClipboard(svgData);
      showToast('Código SVG de la diapositiva copiado al portapapeles');
    });
  }

  const btnExportPNG = document.getElementById('btn-slide-export-png');
  if (btnExportPNG) {
    btnExportPNG.addEventListener('click', () => {
      showToast('Generando diapositiva FullHD 1920×1080...');
      const svgString = generateSlideSVG();
      const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const blobURL = window.URL.createObjectURL(svgBlob);
      const image = new Image();

      image.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 1920;
        canvas.height = 1080;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(image, 0, 0, 1920, 1080);

        canvas.toBlob(blob => {
          if (!blob) { showToast('No se pudo generar el PNG'); return; }
          const pngUrl = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.download = `diapositiva_udea_${slideState.type}_${slideState.variant}_fullhd.png`;
          link.href = pngUrl;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          setTimeout(() => window.URL.revokeObjectURL(pngUrl), 4000);
          showToast('Fondo de diapositiva PNG FullHD descargado');
        }, 'image/png');

        window.URL.revokeObjectURL(blobURL);
      };

      image.src = blobURL;
    });
  }

  // Render inicial
  renderSlideSVG();
}

