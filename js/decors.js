// Décors de fond des défis (vectoriels, discrets : les objets restent sur les bords et en bas).
// Pour remplacer un décor par une image ChatGPT : déposer img/decors/<clé>.jpg et l'ajouter dans IMAGES.
const IMAGES = {}; // ex. { radar: 'img/decors/radar.jpg' }

const INK = '#2b2f36';
const sky = (top, bottom) => `<defs><linearGradient id="dg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><rect width="1600" height="900" fill="url(#dg)"/>`;

function windows(x, y, w, h, lit = 0) {
  let out = '';
  for (let yy = y + 20; yy < y + h - 30; yy += 46) {
    for (let xx = x + 16; xx < x + w - 26; xx += 36) {
      const on = lit && ((xx * 7 + yy * 3) % 5 === 0);
      out += `<rect x="${xx}" y="${yy}" width="16" height="22" rx="3" fill="${on ? '#ffe066' : '#5c6680'}"/>`;
    }
  }
  return out;
}

function skyline(base, color, lit) {
  const blds = [[0, 160, 330], [150, 120, 250], [260, 170, 390], [420, 110, 220], [520, 150, 300],
    [1050, 150, 320], [1190, 110, 240], [1290, 170, 380], [1450, 160, 280]];
  return blds.map(([x, w, h]) => `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${color}"/>${windows(x, base - h, w, h, lit)}`).join('');
}

const SCENES = {
  // Ville dans le noir, radar sur un toit.
  radar: () => sky('#e9f4f6', '#b9c3e0') + `<g opacity="0.85">${skyline(900, '#3d4663', 0)}
    <rect x="1300" y="500" width="10" height="40" fill="${INK}"/>
    <path d="M1255 500 a50 50 0 0 0 100 0 z" fill="#ced4da" stroke="${INK}" stroke-width="5"/>
    <g fill="none" stroke="#1fa39a" stroke-width="6" stroke-linecap="round" opacity="0.8">
      <path d="M1370 450 a40 40 0 0 1 0 50"/><path d="M1395 430 a70 70 0 0 1 0 90"/><path d="M1420 410 a100 100 0 0 1 0 130"/></g></g>
    <circle cx="140" cy="330" r="50" fill="#fff3bf" opacity="0.9"/>`,

  // Leçon : fond crème « cahier », ampoule allumée.
  lecon: () => sky('#fff8e6', '#ffeec2') + `<g stroke="#f2d27a" stroke-width="2" opacity="0.7">${Array.from({ length: 16 }, (_, i) => `<line x1="0" y1="${130 + i * 50}" x2="1600" y2="${130 + i * 50}"/>`).join('')}</g>
    <line x1="160" y1="0" x2="160" y2="900" stroke="#f08c8c" stroke-width="4" opacity="0.6"/>
    <g transform="translate(1370 430)"><circle r="70" fill="#ffe066" stroke="${INK}" stroke-width="6"/>
      <rect x="-30" y="62" width="60" height="44" rx="8" fill="#adb5bd" stroke="${INK}" stroke-width="6"/>
      <g stroke="#f59f00" stroke-width="8" stroke-linecap="round"><line x1="0" y1="-100" x2="0" y2="-130"/><line x1="-85" y1="-55" x2="-110" y2="-75"/><line x1="85" y1="-55" x2="110" y2="-75"/><line x1="-100" y1="15" x2="-130" y2="15"/><line x1="100" y1="15" x2="130" y2="15"/></g></g>`,

  // Réserve de batteries sur des étagères.
  batteries: () => sky('#eaf6ef', '#c6e6d2') + `<g opacity="0.8">
    ${[[40, 620], [40, 820], [1300, 620], [1300, 820]].map(([x, y]) => `<rect x="${x}" y="${y}" width="260" height="18" fill="#8d6e4f" stroke="${INK}" stroke-width="4"/>`).join('')}
    ${[[60, 520, '#51cf66'], [150, 520, '#fcc419'], [220, 520, '#51cf66'], [60, 720, '#ff6b6b'], [170, 720, '#51cf66'],
    [1320, 520, '#fcc419'], [1410, 520, '#51cf66'], [1480, 520, '#ff6b6b'], [1330, 720, '#51cf66'], [1450, 720, '#fcc419']]
    .map(([x, y, c]) => `<g transform="translate(${x} ${y})"><rect x="16" y="-14" width="28" height="16" rx="4" fill="${INK}"/><rect width="60" height="100" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="8" y="40" width="44" height="52" rx="5" fill="${c}"/></g>`).join('')}
  </g>`,

  // Pylônes et câbles électriques.
  cables: () => sky('#eef3fb', '#cfdcf2') + `<g opacity="0.8" stroke="${INK}" stroke-width="6" fill="none" stroke-linejoin="round">
    ${[120, 1480].map(x => `<path d="M${x - 70} 900 L${x} 430 L${x + 70} 900 M${x - 50} 760 L${x + 50} 760 M${x - 30} 620 L${x + 30} 620 M${x - 90} 480 L${x + 90} 480"/>`).join('')}
    <path d="M30 480 Q800 720 1390 480" stroke="#e8590c" stroke-width="7"/>
    <path d="M210 480 Q800 760 1570 480" stroke="#1971c2" stroke-width="7"/>
  </g><path d="M0 860 Q400 820 800 860 T1600 850 V900 H0Z" fill="#8ce99a" opacity="0.6"/>`,

  // Centrale : gros générateur et engrenages.
  generateur: () => sky('#f3f0fa', '#dcd3f2') + `<g opacity="0.8">
    <g transform="translate(130 720)">${gear(110, '#adb5bd')}</g>
    <g transform="translate(300 830)">${gear(70, '#ced4da')}</g>
    <g transform="translate(1460 730)">${gear(100, '#adb5bd')}</g>
    <path d="M1380 200 l-50 110 h45 l-35 100 l95 -140 h-50 l40 -70z" fill="#ffd43b" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M200 140 l-35 80 h32 l-25 70 l68 -100 h-36 l28 -50z" fill="#ffd43b" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  </g>`,

  // Tableau de commande : bandeau de boutons et voyants.
  code: () => sky('#eaf4f8', '#c9dde6') + `<g opacity="0.85">
    <rect x="0" y="780" width="1600" height="120" fill="#495057"/>
    <rect x="0" y="770" width="1600" height="14" fill="${INK}"/>
    ${Array.from({ length: 22 }, (_, i) => `<circle cx="${40 + i * 72}" cy="830" r="16" fill="${['#ff6b6b', '#51cf66', '#ffd43b', '#4dabf7'][i % 4]}" stroke="${INK}" stroke-width="4"/>`).join('')}
    ${Array.from({ length: 22 }, (_, i) => `<rect x="${24 + i * 72}" y="862" width="32" height="14" rx="4" fill="#dee2e6"/>`).join('')}
    <rect x="100" y="330" width="200" height="130" rx="14" fill="#1b4332" stroke="${INK}" stroke-width="6"/>
    <path d="M120 410 l30 -30 l30 40 l30 -50 l30 30 l30 -10" fill="none" stroke="#69db7c" stroke-width="5"/>
    <rect x="1300" y="330" width="200" height="130" rx="14" fill="#1b4332" stroke="${INK}" stroke-width="6"/>
    <g fill="#69db7c">${[0, 1, 2, 3].map(i => `<rect x="${1325 + i * 42}" y="${440 - (i + 1) * 22}" width="26" height="${(i + 1) * 22}"/>`).join('')}</g>
  </g>`,
};

function gear(r, color) {
  const teeth = Array.from({ length: 10 }, (_, i) => `<rect x="${-r * 0.16}" y="${-r - r * 0.22}" width="${r * 0.32}" height="${r * 0.4}" rx="4" fill="${color}" stroke="${INK}" stroke-width="5" transform="rotate(${i * 36})"/>`).join('');
  return `${teeth}<circle r="${r}" fill="${color}" stroke="${INK}" stroke-width="6"/><circle r="${r * 0.35}" fill="#fff" stroke="${INK}" stroke-width="6"/>`;
}

export function decorSVG(key) {
  if (!key) return '';
  if (IMAGES[key]) return `<div class="decor" style="background-image:url('${IMAGES[key]}')"></div>`;
  const scene = SCENES[key];
  if (!scene) return '';
  return `<svg class="decor" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${scene()}</svg>`;
}
