// Dessins vectoriels (SVG) : Captain Milo, ses gadgets, le Docteur Panne, les décors et les images de mots.
import { GADGETS } from './content.js';

const INK = '#2b2b2b';
const SKIN = '#f3c9a0';
const BASE_COSTUME = '#1aa6a0';
const DARK = '#2e3b55';

const svg = (vb, body, cls = '') => `<svg class="${cls}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;

// ---------- Captain Milo ----------
// Repères : tête (100,62) r30 ; main droite (160,152) ; main gauche (44,162).

function gadgetById(id) { return GADGETS.find(g => g.id === id); }

const BACK = {
  cape: g => cape(g.color),
  reacteur: () => `<g stroke="${INK}" stroke-width="2.5">
    <path d="M60,165 L66,190 L72,165Z" fill="#ff9f1c"/><path d="M128,165 L134,190 L140,165Z" fill="#ff9f1c"/>
    <path d="M63,165 L66,180 L69,165Z" fill="#ffe066" stroke="none"/><path d="M131,165 L134,180 L137,165Z" fill="#ffe066" stroke="none"/>
    <rect x="56" y="98" width="20" height="68" rx="8" fill="#b8c2cc"/><rect x="124" y="98" width="20" height="68" rx="8" fill="#b8c2cc"/>
    <rect x="56" y="112" width="20" height="6" fill="#e74c3c"/><rect x="124" y="112" width="20" height="6" fill="#e74c3c"/></g>`,
  ailes: () => `<g fill="#ffffff" stroke="${INK}" stroke-width="2.5">
    <path d="M74,112 Q30,70 6,104 Q22,108 14,124 Q34,122 30,140 Q52,132 76,146Z"/>
    <path d="M126,112 Q170,70 194,104 Q178,108 186,124 Q166,122 170,140 Q148,132 124,146Z"/>
    <path d="M60,110 Q40,100 26,110 M56,124 Q44,118 34,124 M140,110 Q160,100 174,110 M144,124 Q156,118 166,124" fill="none" stroke-width="1.8"/></g>`,
  'sac-dos': () => `<rect x="62" y="102" width="76" height="66" rx="12" fill="#8b5a2b" stroke="${INK}" stroke-width="2.5"/>`,
};

function cape(color) {
  return `<path d="M72,100 L128,100 L152,232 Q100,246 48,232Z" fill="${color}" stroke="${INK}" stroke-width="2.5"/>`;
}

const FRONT_BACK = {
  'sac-dos': () => `<g stroke="${INK}" stroke-width="2.5" fill="#6b4220"><path d="M80,100 L84,160 L90,160 L88,100Z"/><path d="M120,100 L116,160 L110,160 L112,100Z"/></g>`,
};

const HEAD = {
  bandana: g => bandana(g.color),
  'chapeau-cowboy': g => `<g stroke="${INK}" stroke-width="2.5" fill="${g.color || '#a0632e'}">
    <path d="M76,40 Q76,10 92,14 Q100,20 108,14 Q124,10 124,40Z"/><rect x="77" y="31" width="46" height="6" fill="${g.color ? '#c8323a' : '#5c3313'}"/>
    <ellipse cx="100" cy="40" rx="48" ry="8"/></g>`,
  'casque-pilote': () => `<g stroke="${INK}" stroke-width="2.5">
    <path d="M68,66 Q66,26 100,26 Q134,26 132,66 L124,66 Q124,38 100,38 Q76,38 76,66Z" fill="#8b5a2b"/>
    <path d="M68,62 L66,80 L76,78 L76,62Z" fill="#8b5a2b"/><path d="M132,62 L134,80 L124,78 L124,62Z" fill="#8b5a2b"/>
    <rect x="74" y="34" width="52" height="5" fill="#5c3313"/>
    <circle cx="88" cy="38" r="9" fill="#9ad7ff"/><circle cx="112" cy="38" r="9" fill="#9ad7ff"/></g>`,
  lunettes: g => `<g stroke="${INK}" stroke-width="2.5">
    <path d="M70,62 L130,62" stroke="#444" stroke-width="5"/>
    <circle cx="89" cy="63" r="10" fill="${g.color || '#7cf0a0'}" fill-opacity="0.85"/><circle cx="111" cy="63" r="10" fill="${g.color || '#7cf0a0'}" fill-opacity="0.85"/>
    <path d="M85,59 L88,57 M107,59 L110,57" stroke="#fff" stroke-width="2"/></g>`,
  'chapeau-pirate': () => `<g stroke="${INK}" stroke-width="2.5">
    <path d="M56,44 Q70,4 100,10 Q130,4 144,44 Q100,32 56,44Z" fill="#222"/>
    <circle cx="100" cy="27" r="5" fill="#fff"/><path d="M93,35 L107,31 M93,31 L107,35" stroke="#fff" stroke-width="2"/></g>`,
  couronne: () => `<g stroke="${INK}" stroke-width="2.5">
    <path d="M74,38 L72,14 L86,26 L100,8 L114,26 L128,14 L126,38Z" fill="#ffcf33"/>
    <circle cx="100" cy="28" r="4" fill="#e63946"/><circle cx="84" cy="32" r="3" fill="#2a9df4"/><circle cx="116" cy="32" r="3" fill="#2a9df4"/></g>`,
  casquette: g => `<g stroke="${INK}" stroke-width="2.5" fill="${g.color || '#e63946'}">
    <path d="M72,48 Q70,24 100,24 Q130,24 128,48Z"/><path d="M118,46 Q140,42 152,48 Q140,54 120,52Z"/>
    <circle cx="100" cy="25" r="3" fill="#fff"/></g>`,
};

function bandana(color) {
  return `<g stroke="${INK}" stroke-width="2.5" fill="${color}">
    <path d="M70,52 Q100,36 130,52 L131,60 Q100,46 69,60Z"/>
    <path d="M128,52 L146,44 L142,56Z"/><path d="M129,56 L144,64 L136,68Z"/>
    <circle cx="86" cy="50" r="1.6" fill="#fff" stroke="none"/><circle cx="100" cy="46" r="1.6" fill="#fff" stroke="none"/><circle cx="114" cy="50" r="1.6" fill="#fff" stroke="none"/></g>`;
}

const HAND = {
  epee: () => `<g stroke="${INK}" stroke-width="2.5">
    <path d="M156,140 L156,74 L160,64 L164,74 L164,140Z" fill="#dfe6ee"/>
    <rect x="146" y="138" width="28" height="7" rx="2" fill="#f4b400"/>
    <rect x="156" y="145" width="8" height="16" fill="#7a4a1e"/></g>`,
  pistolet: () => `<g stroke="${INK}" stroke-width="2.5">
    <path d="M148,136 L184,136 Q190,141 184,146 L166,146 L162,164 L152,164 L154,146 L148,146Z" fill="#f08a24"/>
    <rect x="184" y="138" width="8" height="6" fill="#7cf0ff"/><circle cx="160" cy="141" r="2.5" fill="#fff"/></g>`,
  lasso: () => `<g fill="none" stroke="#b07a3a" stroke-width="3.5">
    <ellipse cx="172" cy="112" rx="22" ry="12"/><path d="M160,152 Q168,134 166,122"/></g>`,
  marteau: () => `<g stroke="${INK}" stroke-width="2.5">
    <rect x="156" y="104" width="8" height="58" fill="#8b5a2b"/>
    <rect x="140" y="92" width="40" height="20" rx="3" fill="#8a95a0"/></g>`,
  lampe: () => `<g stroke="${INK}" stroke-width="2.5">
    <path d="M154,120 L166,120 L196,64 L124,64Z" fill="#fff6a8" fill-opacity="0.7" stroke="none"/>
    <rect x="154" y="120" width="12" height="36" rx="3" fill="#f5c518"/><rect x="151" y="114" width="18" height="8" fill="#555"/></g>`,
  baguette: () => `<g stroke="${INK}" stroke-width="2.5">
    <circle cx="160" cy="84" r="16" fill="#7cf0ff" fill-opacity="0.35" stroke="none"/>
    <rect x="157" y="92" width="6" height="68" fill="#3b4a6b"/><circle cx="160" cy="84" r="8" fill="#7cf0ff"/></g>`,
  trident: () => `<g stroke="${INK}" stroke-width="2.5" fill="#ffcf33">
    <rect x="157" y="78" width="6" height="84"/>
    <path d="M144,62 L144,82 L176,82 L176,62 L170,62 L170,76 L163,76 L163,56 L157,56 L157,76 L150,76 L150,62Z"/></g>`,
};

const ARM = {
  bouclier: g => `<g stroke="${INK}" stroke-width="2.5"><circle cx="40" cy="160" r="24" fill="${g.color || '#d93b3b'}"/>
    <circle cx="40" cy="160" r="16" fill="#fff"/><circle cx="40" cy="160" r="8" fill="${g.color || '#d93b3b'}"/></g>`,
  'bouclier-etoile': () => `<g stroke="${INK}" stroke-width="2.5"><circle cx="40" cy="160" r="24" fill="#2f6fd6"/>
    <path d="${starPath(40, 160, 14, 6)}" fill="#ffd23f"/></g>`,
};

const BELT = {
  'ceinture-outils': () => `<g stroke="${INK}" stroke-width="2">
    <rect x="70" y="158" width="60" height="12" fill="#8b5a2b"/>
    <rect x="74" y="164" width="12" height="16" rx="2" fill="#a0632e"/><rect x="114" y="164" width="12" height="16" rx="2" fill="#a0632e"/>
    <rect x="96" y="157" width="8" height="14" fill="#c0c8d0"/></g>`,
  'ceinture-or': () => `<g stroke="${INK}" stroke-width="2"><rect x="70" y="158" width="60" height="12" fill="#ffcf33"/>
    <circle cx="100" cy="164" r="8" fill="#ffe680"/><path d="M98,159 L94,165 L99,165 L96,170 L104,163 L99,163Z" fill="#e8a400" stroke="none"/></g>`,
};

export function starPath(cx, cy, r, r2, n = 5) {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const rr = i % 2 === 0 ? r : r2;
    const a = -Math.PI / 2 + (i * Math.PI) / n;
    d += `${i === 0 ? 'M' : 'L'}${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)} `;
  }
  return d + 'Z';
}

function draw(map, id) {
  const g = gadgetById(id);
  if (!g) return '';
  const fn = map[id] || map[g.kind];
  return fn ? fn(g) : '';
}

export function miloSVG(equipped = {}, cls = 'milo') {
  const costumeG = equipped.costume && gadgetById(equipped.costume);
  const C = costumeG ? costumeG.color : BASE_COSTUME;
  const body = `
    ${draw(BACK, equipped.dos)}
    <g stroke="${INK}" stroke-width="2.5">
      <rect x="76" y="166" width="21" height="56" fill="${C}"/><rect x="103" y="166" width="21" height="56" fill="${C}"/>
      <rect x="71" y="216" width="28" height="20" rx="8" fill="${DARK}"/><rect x="101" y="216" width="28" height="20" rx="8" fill="${DARK}"/>
      <path d="M70,104 L44,158" stroke="${INK}" stroke-width="19"/><path d="M70,104 L44,158" stroke="${C}" stroke-width="14"/>
      <path d="M130,104 L158,148" stroke="${INK}" stroke-width="19"/><path d="M130,104 L158,148" stroke="${C}" stroke-width="14"/>
      <path d="M66,100 Q100,90 134,100 L128,172 L72,172Z" fill="${C}"/>
      <rect x="92" y="86" width="16" height="10" fill="${SKIN}"/>
      <circle cx="100" cy="122" r="14" fill="#ffd23f"/>
      <path d="M104,110 L93,125 L100,125 L95,136 L108,120 L101,120Z" fill="${C}"/>
      <rect x="72" y="160" width="56" height="9" fill="#3a3a3a"/><rect x="95" y="159" width="10" height="11" fill="#ffd23f"/>
    </g>
    ${draw(FRONT_BACK, equipped.dos)}
    ${draw(BELT, equipped.ceinture)}
    <g stroke="${INK}" stroke-width="2.5">
      <circle cx="100" cy="62" r="30" fill="${SKIN}"/>
      <path d="M70,62 Q68,28 100,28 Q132,28 130,62 Q126,44 112,42 Q104,50 90,44 Q76,46 70,62Z" fill="#5a3418"/>
      <path d="M73,58 Q100,50 127,58 L125,70 Q100,63 75,70Z" fill="${DARK}"/>
      <circle cx="89" cy="63" r="5" fill="#fff" stroke="none"/><circle cx="111" cy="63" r="5" fill="#fff" stroke="none"/>
      <circle cx="90" cy="63" r="2.5" fill="${INK}" stroke="none"/><circle cx="112" cy="63" r="2.5" fill="${INK}" stroke="none"/>
      <path d="M89,78 Q100,87 111,78" fill="none"/>
    </g>
    ${draw(HEAD, equipped.tete)}
    ${draw(HAND, equipped.main)}
    <circle cx="160" cy="152" r="9" fill="${DARK}" stroke="${INK}" stroke-width="2.5"/>
    ${draw(ARM, equipped.bras)}
    <circle cx="44" cy="162" r="9" fill="${DARK}" stroke="${INK}" stroke-width="2.5"/>`;
  return svg('0 0 200 260', body, cls);
}

// Icône d'un gadget seul (armoire).
const ICON_BOX = { tete: '50 0 110 90', main: '115 50 85 120', bras: '10 130 60 60', dos: '0 60 200 190', ceinture: '64 150 72 34' };
export function gadgetIconSVG(id) {
  const g = gadgetById(id);
  if (!g) return '';
  if (g.slot === 'costume') {
    return svg('0 0 100 100', `<path d="M30,20 L44,14 Q50,22 56,14 L70,20 L88,36 L76,48 L70,42 L70,88 L30,88 L30,42 L24,48 L12,36Z" fill="${g.color}" stroke="${INK}" stroke-width="3"/>
      <circle cx="50" cy="44" r="9" fill="#ffd23f" stroke="${INK}" stroke-width="2"/>`, 'icon');
  }
  const maps = { tete: HEAD, main: HAND, bras: ARM, dos: BACK, ceinture: BELT };
  return svg(ICON_BOX[g.slot], draw(maps[g.slot], id), 'icon');
}

// ---------- Docteur Panne ----------
export function villainSVG(cls = 'villain') {
  return svg('0 0 160 220', `<g stroke="${INK}" stroke-width="2.5">
    <path d="M44,96 Q80,84 116,96 L128,206 L32,206Z" fill="#6a3fa0"/>
    <path d="M80,92 L66,206 M80,92 L94,206" fill="none"/>
    <rect x="62" y="200" width="16" height="12" fill="#333"/><rect x="84" y="200" width="16" height="12" fill="#333"/>
    <path d="M46,104 L20,150" stroke="${INK}" stroke-width="17"/><path d="M46,104 L20,150" stroke="#6a3fa0" stroke-width="12"/>
    <path d="M114,104 L140,130" stroke="${INK}" stroke-width="17"/><path d="M114,104 L140,130" stroke="#6a3fa0" stroke-width="12"/>
    <circle cx="80" cy="60" r="30" fill="#d9e8c4"/>
    <path d="M50,52 Q40,30 56,34 Q54,16 72,26 Q80,10 90,26 Q106,16 104,34 Q120,30 110,52" fill="#f2f2f2"/>
    <circle cx="68" cy="58" r="10" fill="#ffe066"/><circle cx="92" cy="58" r="10" fill="#ffe066"/>
    <circle cx="68" cy="58" r="3" fill="${INK}"/><circle cx="92" cy="58" r="3" fill="${INK}"/>
    <path d="M58,58 L50,56 M102,58 L110,56" />
    <path d="M64,78 Q72,72 80,76 Q88,72 96,78 Q88,82 80,80 Q72,82 64,78Z" fill="#444"/>
    <path d="M70,88 Q80,84 90,88" fill="none"/>
    <circle cx="20" cy="152" r="8" fill="#333"/>
    <g transform="translate(140,130) rotate(-20)">
      <rect x="-12" y="-8" width="26" height="22" rx="4" fill="#444"/>
      <rect x="-6" y="-18" width="4" height="12" fill="#c0c8d0"/><rect x="5" y="-18" width="4" height="12" fill="#c0c8d0"/>
      <path d="M1,14 Q4,40 -20,52" fill="none" stroke="#333" stroke-width="4"/>
    </g>
    <circle cx="140" cy="132" r="8" fill="#333"/>
  </g>`, cls);
}

// ---------- Décors ----------
function city(lit) {
  const windowsColor = lit ? '#ffe066' : '#2a2f45';
  const buildings = [
    [10, 150, 60, 150], [75, 110, 55, 190], [135, 170, 50, 130], [190, 90, 60, 210], [255, 140, 55, 160], [315, 120, 75, 180],
  ];
  let s = '';
  for (const [x, y, w, h] of buildings) {
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${lit ? '#3d4a7a' : '#1c2133'}" stroke="${INK}" stroke-width="2"/>`;
    for (let wy = y + 12; wy < 280; wy += 24) {
      for (let wx = x + 8; wx < x + w - 12; wx += 18) {
        s += `<rect x="${wx}" y="${wy}" width="10" height="12" fill="${windowsColor}"/>`;
      }
    }
  }
  return s;
}

export function sceneSVG(name, cls = 'scene') {
  if (name === 'ep1-intro') {
    return svg('0 0 400 300', `<rect width="400" height="300" fill="#0e1226"/>
      ${[[40, 30], [120, 60], [200, 20], [300, 50], [360, 25], [250, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fff"/>`).join('')}
      <circle cx="330" cy="60" r="22" fill="#e9e4c9"/>
      ${city(false)}
      <rect x="0" y="280" width="400" height="20" fill="#14182a"/>
      <g transform="translate(150,96) scale(0.82)">${villainSVG('').replace(/<\/?svg[^>]*>/g, '')}</g>`, cls);
  }
  // ep1 : la ville rallumée (image de victoire / puzzle en attendant l'image ChatGPT)
  return svg('0 0 400 300', `<defs><linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1b2a6b"/><stop offset="1" stop-color="#6a4fb0"/></linearGradient></defs>
    <rect width="400" height="300" fill="url(#sky1)"/>
    ${[[30, 30], [90, 70], [160, 20], [260, 40], [380, 80], [220, 70]].map(([x, y]) => `<path d="${starPath(x, y, 5, 2)}" fill="#ffe680"/>`).join('')}
    <circle cx="340" cy="50" r="24" fill="#fff3b0"/>
    ${city(true)}
    <rect x="0" y="280" width="400" height="20" fill="#2a3358"/>
    <g transform="translate(150,10) rotate(-25 50 65) scale(0.55)">${miloSVG({}, '').replace(/<\/?svg[^>]*>/g, '')}</g>
    <path d="M120,120 Q150,110 165,95" fill="none" stroke="#ffe066" stroke-width="4" stroke-dasharray="6 6"/>`, cls);
}

// ---------- Images des mots (viewBox 100 x 100) ----------
const S = `stroke="${INK}" stroke-width="2.5"`;
const W = {
  arbre: `<rect x="43" y="55" width="14" height="36" fill="#8b5a2b" ${S}/><circle cx="34" cy="48" r="17" fill="#3cb44b" ${S}/><circle cx="66" cy="48" r="17" fill="#3cb44b" ${S}/><circle cx="50" cy="32" r="22" fill="#4cc75a" ${S}/>`,
  avion: `<path d="M14,34 L22,34 L32,48 Z" fill="#e63946" ${S}/><ellipse cx="50" cy="50" rx="40" ry="10" fill="#f1f3f5" ${S}/><path d="M42,52 L28,82 L40,82 L60,52Z" fill="#a8b4c0" ${S}/><path d="M44,48 L34,26 L44,26 L58,48Z" fill="#a8b4c0" ${S}/><circle cx="62" cy="48" r="2.5" fill="#4dabf7"/><circle cx="70" cy="48" r="2.5" fill="#4dabf7"/><circle cx="78" cy="48" r="2.5" fill="#4dabf7"/>`,
  ile: `<rect x="0" y="70" width="100" height="30" fill="#4dabf7"/><ellipse cx="50" cy="74" rx="34" ry="10" fill="#f5d77a" ${S}/><path d="M50,72 Q46,50 54,30" fill="none" stroke="#8b5a2b" stroke-width="5"/><path d="M54,30 Q40,18 26,30 Q40,26 54,30 Q66,14 80,24 Q66,24 54,30 Q60,40 70,48 Q58,36 54,30 Q44,36 38,48 Q46,36 54,30Z" fill="#3cb44b" ${S}/>`,
  igloo: `<path d="M12,82 A38,38 0 0 1 88,82Z" fill="#e7f5ff" ${S}/><path d="M18,66 L82,66 M26,52 L74,52 M38,40 L62,40 M40,52 L40,66 M60,52 L60,66 M50,40 L50,52 M30,66 L30,82 M70,66 L70,82" fill="none" stroke="#9fc6e0" stroke-width="2"/><path d="M40,82 L40,72 A10,10 0 0 1 60,72 L60,82Z" fill="#345" ${S}/>`,
  os: `<g fill="#fffbea" ${S}><circle cx="24" cy="40" r="10"/><circle cx="24" cy="60" r="10"/><circle cx="76" cy="40" r="10"/><circle cx="76" cy="60" r="10"/><rect x="24" y="42" width="52" height="16"/></g><rect x="26" y="44" width="48" height="12" fill="#fffbea"/>`,
  orange: `<circle cx="50" cy="55" r="32" fill="#ff922b" ${S}/><path d="M50,24 Q60,10 72,16 Q62,26 50,24Z" fill="#3cb44b" ${S}/><circle cx="40" cy="50" r="1.5" fill="#e67700"/><circle cx="60" cy="62" r="1.5" fill="#e67700"/><circle cx="52" cy="44" r="1.5" fill="#e67700"/>`,
  usine: `<rect x="66" y="18" width="12" height="40" fill="#adb5bd" ${S}/><circle cx="76" cy="12" r="6" fill="#dee2e6"/><circle cx="86" cy="8" r="5" fill="#dee2e6"/><path d="M10,88 L10,50 L30,38 L30,50 L50,38 L50,50 L70,38 L70,50 L90,50 L90,88Z" fill="#ced4da" ${S}/><rect x="18" y="62" width="12" height="10" fill="#ffe066" ${S}/><rect x="40" y="62" width="12" height="10" fill="#ffe066" ${S}/><rect x="64" y="66" width="14" height="22" fill="#868e96" ${S}/>`,
  etoile: `<path d="${starPath(50, 52, 40, 17)}" fill="#ffd43b" ${S}/>`,
  epee: `<g transform="rotate(35 50 50)"><path d="M46,70 L46,14 L50,6 L54,14 L54,70Z" fill="#dee6ee" ${S}/><rect x="34" y="68" width="32" height="8" rx="2" fill="#f4b400" ${S}/><rect x="45" y="76" width="10" height="16" fill="#7a4a1e" ${S}/></g>`,
  maison: `<rect x="22" y="46" width="56" height="44" fill="#ffe8cc" ${S}/><path d="M14,48 L50,16 L86,48Z" fill="#e03131" ${S}/><rect x="42" y="64" width="16" height="26" fill="#8b5a2b" ${S}/><rect x="28" y="54" width="10" height="10" fill="#74c0fc" ${S}/><rect x="62" y="54" width="10" height="10" fill="#74c0fc" ${S}/>`,
  moto: `<circle cx="24" cy="70" r="14" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="76" cy="70" r="14" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M24,70 L40,50 L66,50 L76,70" fill="none" ${S}/><path d="M34,52 L44,40 L68,40 L72,52Z" fill="#e03131" ${S}/><path d="M66,40 L72,28 L80,28" fill="none" ${S}/><rect x="40" y="35" width="18" height="6" rx="3" fill="#333"/>`,
  main: `<g fill="${SKIN}" ${S}><rect x="30" y="20" width="10" height="38" rx="5"/><rect x="42" y="12" width="10" height="44" rx="5"/><rect x="54" y="14" width="10" height="42" rx="5"/><rect x="66" y="22" width="10" height="36" rx="5"/><path d="M20,52 Q14,44 20,40 Q26,38 32,50Z"/><path d="M28,50 L76,50 L74,78 Q70,92 50,92 Q32,92 28,78Z"/></g>`,
  lune: `<path d="M62,12 A40,40 0 1 0 62,88 A32,32 0 1 1 62,12Z" fill="#ffe066" ${S}/>`,
  lit: `<rect x="12" y="40" width="8" height="48" fill="#8b5a2b" ${S}/><rect x="80" y="54" width="8" height="34" fill="#8b5a2b" ${S}/><rect x="16" y="58" width="68" height="16" fill="#fff" ${S}/><rect x="22" y="48" width="20" height="12" rx="5" fill="#fff" ${S}/><path d="M38,58 L84,58 L84,76 L38,76Z" fill="#4dabf7" ${S}/>`,
  soleil: `<g stroke="#f59f00" stroke-width="5">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<line x1="50" y1="50" x2="${50 + 44 * Math.cos(a * Math.PI / 180)}" y2="${50 + 44 * Math.sin(a * Math.PI / 180)}"/>`).join('')}</g><circle cx="50" cy="50" r="24" fill="#ffd43b" ${S}/>`,
  sapin: `<rect x="44" y="76" width="12" height="16" fill="#8b5a2b" ${S}/><path d="M50,8 L74,40 L26,40Z M50,24 L80,60 L20,60Z M50,40 L86,80 L14,80Z" fill="#2b8a3e" ${S}/>`,
  seau: `<path d="M24,40 Q50,0 76,40" fill="none" ${S}/><path d="M22,40 L78,40 L70,88 L30,88Z" fill="#ff6b6b" ${S}/><rect x="20" y="36" width="60" height="8" rx="3" fill="#ffd43b" ${S}/>`,
  fleur: `<path d="M50,58 L50,94" stroke="#2b8a3e" stroke-width="5"/><path d="M50,80 Q66,66 74,76 Q62,86 50,80Z" fill="#40c057" ${S}/><g fill="#f783ac" ${S}><circle cx="50" cy="22" r="12"/><circle cx="68" cy="36" r="12"/><circle cx="62" cy="56" r="12"/><circle cx="38" cy="56" r="12"/><circle cx="32" cy="36" r="12"/></g><circle cx="50" cy="40" r="10" fill="#ffd43b" ${S}/>`,
  fusee: `<path d="M44,74 L50,94 L56,74Z" fill="#ff922b"/><path d="M50,6 Q70,26 66,70 L34,70 Q30,26 50,6Z" fill="#f1f3f5" ${S}/><path d="M34,56 L22,76 L36,70Z M66,56 L78,76 L64,70Z" fill="#e03131" ${S}/><circle cx="50" cy="38" r="8" fill="#74c0fc" ${S}/>`,
  feu: `<path d="M20,86 L80,74 M20,74 L80,86" stroke="#8b5a2b" stroke-width="8"/><path d="M50,10 Q70,34 66,54 Q76,48 74,38 Q86,60 70,76 L30,76 Q14,58 30,38 Q32,50 38,52 Q30,30 50,10Z" fill="#ff6b00" ${S}/><path d="M50,40 Q62,56 58,74 L42,74 Q38,58 50,40Z" fill="#ffd43b"/>`,
  robot: `<line x1="50" y1="6" x2="50" y2="16" ${S}/><circle cx="50" cy="6" r="4" fill="#e03131" ${S}/><rect x="30" y="16" width="40" height="28" rx="5" fill="#adb5bd" ${S}/><circle cx="41" cy="30" r="5" fill="#74c0fc" ${S}/><circle cx="59" cy="30" r="5" fill="#74c0fc" ${S}/><rect x="26" y="48" width="48" height="36" rx="5" fill="#868e96" ${S}/><rect x="40" y="58" width="20" height="10" fill="#ffd43b" ${S}/><rect x="14" y="52" width="10" height="26" rx="4" fill="#adb5bd" ${S}/><rect x="76" y="52" width="10" height="26" rx="4" fill="#adb5bd" ${S}/><rect x="34" y="84" width="10" height="12" fill="#495057"/><rect x="56" y="84" width="10" height="12" fill="#495057"/>`,
  roue: `<circle cx="50" cy="50" r="40" fill="#343a40" ${S}/><circle cx="50" cy="50" r="26" fill="#ced4da" ${S}/><circle cx="50" cy="50" r="7" fill="#868e96" ${S}/>${[0, 72, 144, 216, 288].map(a => `<line x1="50" y1="50" x2="${50 + 24 * Math.cos(a * Math.PI / 180)}" y2="${50 + 24 * Math.sin(a * Math.PI / 180)}" stroke="#868e96" stroke-width="4"/>`).join('')}`,
  nuage: `<g fill="#f8f9fa" ${S}><circle cx="30" cy="58" r="16"/><circle cx="50" cy="44" r="22"/><circle cx="72" cy="56" r="18"/><rect x="30" y="56" width="42" height="18"/></g><rect x="31" y="54" width="40" height="18" fill="#f8f9fa"/><path d="M14,62 Q14,74 30,74 L72,74 Q90,74 90,58" fill="none" ${S}/>`,
  nid: `<ellipse cx="34" cy="50" rx="10" ry="13" fill="#e7f5ff" ${S}/><ellipse cx="50" cy="46" rx="10" ry="13" fill="#d0ebff" ${S}/><ellipse cx="66" cy="50" rx="10" ry="13" fill="#e7f5ff" ${S}/><path d="M12,54 Q50,48 88,54 Q84,82 50,84 Q16,82 12,54Z" fill="#a0632e" ${S}/><path d="M20,62 Q50,58 80,62 M24,72 Q50,68 76,72" fill="none" stroke="#5c3313" stroke-width="2"/>`,
  nez: `<circle cx="50" cy="50" r="40" fill="${SKIN}" ${S}/><circle cx="36" cy="38" r="4" fill="${INK}"/><circle cx="64" cy="38" r="4" fill="${INK}"/><path d="M50,36 Q38,62 46,64 Q50,66 54,64 Q62,62 50,36Z" fill="#f08c6c" stroke="#c2410c" stroke-width="3"/><path d="M38,76 Q50,82 62,76" fill="none" ${S}/>`,
  velo: `<circle cx="24" cy="66" r="16" fill="none" stroke="${INK}" stroke-width="4"/><circle cx="76" cy="66" r="16" fill="none" stroke="${INK}" stroke-width="4"/><path d="M24,66 L40,42 L66,42 L76,66 M40,42 L50,66 L66,42 M50,66 L24,66" fill="none" stroke="#1c7ed6" stroke-width="4"/><path d="M36,36 L46,36 M66,42 L62,30 L72,30" fill="none" stroke="${INK}" stroke-width="4"/>`,
  voiture: `<path d="M8,70 L8,54 Q10,48 20,46 L30,30 L68,30 L80,46 Q92,48 92,58 L92,70Z" fill="#fa5252" ${S}/><path d="M34,34 L46,34 L46,46 L26,46Z M52,34 L66,34 L74,46 L52,46Z" fill="#a5d8ff" ${S}/><circle cx="28" cy="72" r="10" fill="#343a40" ${S}/><circle cx="72" cy="72" r="10" fill="#343a40" ${S}/><circle cx="28" cy="72" r="4" fill="#ced4da"/><circle cx="72" cy="72" r="4" fill="#ced4da"/>`,
  chapeau: `<ellipse cx="50" cy="72" rx="42" ry="10" fill="#495057" ${S}/><path d="M28,72 L30,22 Q50,16 70,22 L72,72Z" fill="#343a40" ${S}/><rect x="29" y="56" width="42" height="9" fill="#e03131" ${S}/>`,
  chaussette: `<path d="M34,10 L62,10 L62,58 Q62,64 68,66 L80,70 Q92,76 86,88 Q80,94 66,90 L40,82 Q30,78 32,66Z" fill="#fff" ${S}/><path d="M34,10 L62,10 L62,20 L34,20Z" fill="#e03131"/><path d="M33,30 L62,30 L62,38 L33,38Z M32,48 L62,48 L62,56 L32,56Z" fill="#4dabf7"/><path d="M34,10 L62,10 L62,58 Q62,64 68,66 L80,70 Q92,76 86,88 Q80,94 66,90 L40,82 Q30,78 32,66Z" fill="none" ${S}/>`,
  jupe: `<rect x="30" y="18" width="40" height="10" fill="#c2255c" ${S}/><path d="M30,28 L70,28 L88,84 L12,84Z" fill="#f06595" ${S}/><path d="M42,28 L34,84 M50,28 L50,84 M58,28 L66,84" stroke="#c2255c" stroke-width="2.5"/>`,
  jus: `<path d="M58,6 L50,40" stroke="#e03131" stroke-width="5"/><path d="M26,26 L74,26 L68,92 L32,92Z" fill="#fff" ${S}/><path d="M29,44 L71,44 L68,90 L32,90Z" fill="#ffa94d"/><circle cx="74" cy="28" r="10" fill="#ff922b" ${S}/><path d="M26,26 L74,26 L68,92 L32,92Z" fill="none" ${S}/>`,
  zero: `<ellipse cx="50" cy="50" rx="28" ry="40" fill="none" stroke="#7048e8" stroke-width="14"/><ellipse cx="50" cy="50" rx="28" ry="40" fill="none" stroke="${INK}" stroke-width="2"/>`,
  pomme: `<path d="M50,30 Q30,16 18,36 Q8,62 28,84 Q40,94 50,86 Q60,94 72,84 Q92,62 82,36 Q70,16 50,30Z" fill="#e03131" ${S}/><path d="M50,30 Q50,18 56,10" fill="none" stroke="#5c3313" stroke-width="4"/><path d="M54,20 Q66,8 76,14 Q66,26 54,20Z" fill="#40c057" ${S}/><path d="M30,44 Q28,52 32,58" fill="none" stroke="#fff" stroke-width="3"/>`,
  poisson: `<path d="M70,50 L92,30 L92,70Z" fill="#ff922b" ${S}/><ellipse cx="44" cy="50" rx="34" ry="22" fill="#ffa94d" ${S}/><circle cx="26" cy="44" r="4" fill="${INK}"/><path d="M40,36 Q48,50 40,64 M52,34 Q60,50 52,66" fill="none" stroke="#e8590c" stroke-width="2.5"/>`,
  parapluie: `<path d="M10,48 Q50,0 90,48 Q80,40 70,48 Q60,40 50,48 Q40,40 30,48 Q20,40 10,48Z" fill="#7048e8" ${S}/><path d="M50,48 L50,82 Q50,92 40,90 Q34,88 34,82" fill="none" stroke="${INK}" stroke-width="4"/><path d="M50,8 L50,4" stroke="${INK}" stroke-width="4"/>`,
  tasse: `<ellipse cx="46" cy="84" rx="38" ry="7" fill="#e9ecef" ${S}/><path d="M68,44 Q86,44 84,58 Q82,70 66,70" fill="none" stroke="${INK}" stroke-width="5"/><path d="M18,36 L74,36 L70,74 Q66,82 46,82 Q26,82 22,74Z" fill="#4dabf7" ${S}/><path d="M36,28 Q32,20 38,14 M50,28 Q46,20 52,14" fill="none" stroke="#adb5bd" stroke-width="2.5"/>`,
  tomate: `<circle cx="50" cy="56" r="34" fill="#fa5252" ${S}/><path d="${starPath(50, 26, 14, 5, 5)}" fill="#40c057" ${S}/><path d="M32,48 Q30,56 34,62" fill="none" stroke="#fff" stroke-width="3"/>`,
  tente: `<path d="M50,14 L90,86 L10,86Z" fill="#fab005" ${S}/><path d="M50,14 L38,86 L62,86Z" fill="#e67700" ${S}/><path d="M50,14 L50,6" stroke="${INK}" stroke-width="3"/><path d="M50,6 L60,10 L50,14" fill="#e03131"/>`,
  ballon: `<circle cx="50" cy="50" r="38" fill="#fff" ${S}/><path d="M50,12 Q70,50 50,88 Q30,50 50,12Z" fill="#fa5252"/><path d="M12,50 Q50,30 88,50 Q50,70 12,50Z" fill="#4dabf7" fill-opacity="0.9"/><circle cx="50" cy="50" r="7" fill="#ffd43b"/><circle cx="50" cy="50" r="38" fill="none" ${S}/>`,
  banane: `<path d="M16,30 Q18,80 78,80 Q92,78 90,70 Q40,72 30,30 Q28,22 22,22 Q14,24 16,30Z" fill="#ffd43b" ${S}/><path d="M16,30 L14,20 L22,20" fill="#5c3313" ${S}/>`,
  bateau: `<path d="M10,64 L90,64 L78,84 L22,84Z" fill="#8b5a2b" ${S}/><path d="M50,10 L50,64" stroke="${INK}" stroke-width="4"/><path d="M52,14 L84,58 L52,58Z" fill="#fff" ${S}/><path d="M48,22 L22,58 L48,58Z" fill="#ffd43b" ${S}/><path d="M0,90 Q12,84 25,90 Q37,96 50,90 Q62,84 75,90 Q87,96 100,90" fill="none" stroke="#4dabf7" stroke-width="3"/>`,
  de: `<rect x="16" y="16" width="68" height="68" rx="12" fill="#fff" ${S}/><circle cx="34" cy="34" r="6" fill="${INK}"/><circle cx="50" cy="50" r="6" fill="${INK}"/><circle cx="66" cy="66" r="6" fill="${INK}"/><circle cx="66" cy="34" r="6" fill="${INK}"/><circle cx="34" cy="66" r="6" fill="${INK}"/>`,
  domino: `<rect x="30" y="6" width="40" height="88" rx="6" fill="#fff" ${S}/><line x1="32" y1="50" x2="68" y2="50" ${S}/><circle cx="40" cy="18" r="4" fill="${INK}"/><circle cx="60" cy="38" r="4" fill="${INK}"/><circle cx="50" cy="28" r="4" fill="${INK}"/><circle cx="40" cy="62" r="4" fill="${INK}"/><circle cx="60" cy="62" r="4" fill="${INK}"/><circle cx="40" cy="82" r="4" fill="${INK}"/><circle cx="60" cy="82" r="4" fill="${INK}"/>`,
  cadeau: `<rect x="16" y="42" width="68" height="48" fill="#7048e8" ${S}/><rect x="12" y="32" width="76" height="14" fill="#845ef7" ${S}/><rect x="44" y="32" width="12" height="58" fill="#ffd43b" ${S}/><path d="M50,32 Q30,10 26,24 Q24,32 50,32 Q76,32 74,24 Q70,10 50,32Z" fill="#ffd43b" ${S}/>`,
  carotte: `<path d="M38,26 Q50,20 62,26 L52,94 Q50,96 48,94Z" fill="#ff922b" ${S}/><path d="M44,40 L52,40 M46,56 L54,56 M48,72 L52,72" stroke="#d9480f" stroke-width="2.5"/><path d="M50,24 Q40,4 32,10 Q40,16 46,24 M50,24 Q52,2 60,4 Q56,14 52,24 M50,24 Q66,8 72,14 Q62,20 54,26" fill="#40c057" ${S}/>`,
  cle: `<circle cx="28" cy="50" r="18" fill="#ffd43b" ${S}/><circle cx="28" cy="50" r="7" fill="#fff" ${S}/><path d="M46,46 L90,46 L90,54 L84,54 L84,64 L76,64 L76,54 L70,54 L70,62 L62,62 L62,54 L46,54Z" fill="#ffd43b" ${S}/>`,
  gateau: `<rect x="16" y="54" width="68" height="34" rx="4" fill="#f783ac" ${S}/><rect x="22" y="36" width="56" height="20" rx="4" fill="#ffe3e3" ${S}/><path d="M16,62 Q24,70 32,62 Q40,70 50,62 Q60,70 68,62 Q76,70 84,62" fill="none" stroke="#fff" stroke-width="3"/>${[34, 50, 66].map(x => `<rect x="${x - 3}" y="20" width="6" height="16" fill="#74c0fc" ${S}/><path d="M${x},10 Q${x + 5},16 ${x},20 Q${x - 5},16 ${x},10Z" fill="#ffa94d"/>`).join('')}`,
  guitare: `<g transform="rotate(30 50 50)"><rect x="46" y="4" width="8" height="46" fill="#5c3313" ${S}/><rect x="43" y="0" width="14" height="8" rx="2" fill="#343a40"/><path d="M50,44 Q66,40 64,56 Q62,62 68,70 Q72,92 50,94 Q28,92 32,70 Q38,62 36,56 Q34,40 50,44Z" fill="#e8590c" ${S}/><circle cx="50" cy="64" r="7" fill="#343a40"/><rect x="42" y="80" width="16" height="4" fill="#343a40"/></g>`,
  kiwi: `<circle cx="50" cy="50" r="40" fill="#8b6b3e" ${S}/><circle cx="50" cy="50" r="34" fill="#82c91e"/><circle cx="50" cy="50" r="12" fill="#e9fac8"/>${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<ellipse cx="${(50 + 18 * Math.cos(a)).toFixed(1)}" cy="${(50 + 18 * Math.sin(a)).toFixed(1)}" rx="2" ry="3.5" transform="rotate(${i * 30 + 90} ${(50 + 18 * Math.cos(a)).toFixed(1)} ${(50 + 18 * Math.sin(a)).toFixed(1)})" fill="${INK}"/>`; }).join('')}`,
  quille: `<path d="M50,6 Q62,6 62,20 Q62,30 56,36 Q74,56 70,78 Q66,94 50,94 Q34,94 30,78 Q26,56 44,36 Q38,30 38,20 Q38,6 50,6Z" fill="#fff" ${S}/><path d="M44,38 Q50,40 56,38 L58,44 Q50,47 42,44Z" fill="#e03131"/><path d="M41,48 Q50,51 59,48 L60,53 Q50,56 40,53Z" fill="#e03131"/>`,
  wagon: `<rect x="10" y="28" width="80" height="44" rx="4" fill="#2b8a3e" ${S}/><rect x="18" y="36" width="18" height="16" fill="#a5d8ff" ${S}/><rect x="41" y="36" width="18" height="16" fill="#a5d8ff" ${S}/><rect x="64" y="36" width="18" height="16" fill="#a5d8ff" ${S}/><circle cx="28" cy="78" r="9" fill="#343a40" ${S}/><circle cx="72" cy="78" r="9" fill="#343a40" ${S}/><path d="M0,90 L100,90" stroke="#868e96" stroke-width="4"/>`,
  xylophone: `${['#e03131', '#ff922b', '#fab005', '#40c057', '#1c7ed6', '#7048e8'].map((c, i) => `<rect x="${12 + i * 13}" y="${24 + i * 4}" width="11" height="${60 - i * 8}" rx="3" fill="${c}" ${S}/>`).join('')}<path d="M70,14 L92,4 M76,24 L96,18" stroke="#8b5a2b" stroke-width="3"/><circle cx="92" cy="4" r="4" fill="#e03131"/><circle cx="96" cy="18" r="4" fill="#e03131"/>`,
  yoyo: `<path d="M50,0 L50,40" stroke="${INK}" stroke-width="2.5"/><path d="M50,0 Q60,4 56,12" fill="none" stroke="${INK}" stroke-width="2"/><circle cx="50" cy="62" r="30" fill="#e03131" ${S}/><circle cx="50" cy="62" r="18" fill="#ff8787" ${S}/><circle cx="50" cy="62" r="5" fill="#fff" ${S}/>`,
  radio: `<line x1="66" y1="30" x2="86" y2="6" stroke="${INK}" stroke-width="3"/><rect x="10" y="30" width="80" height="54" rx="8" fill="#e8590c" ${S}/><circle cx="34" cy="57" r="16" fill="#343a40" ${S}/><circle cx="34" cy="57" r="6" fill="#868e96"/><rect x="58" y="42" width="24" height="10" fill="#fff3bf" ${S}/><circle cx="64" cy="68" r="5" fill="#343a40"/><circle cx="78" cy="68" r="5" fill="#343a40"/>`,
  pile: `<rect x="34" y="14" width="12" height="8" fill="#adb5bd" ${S}/><rect x="26" y="20" width="28" height="70" rx="5" fill="#343a40" ${S}/><rect x="26" y="20" width="28" height="22" rx="5" fill="#fab005" ${S}/><path d="M66,30 L66,44 M59,37 L73,37" stroke="#e03131" stroke-width="4"/><path d="M60,70 L72,70" stroke="${INK}" stroke-width="4"/>`,
  tulipe: `<path d="M50,52 L50,94" stroke="#2b8a3e" stroke-width="5"/><path d="M50,78 Q30,60 26,72 Q34,84 50,84Z M50,74 Q70,58 74,68 Q66,80 50,80Z" fill="#40c057" ${S}/><path d="M30,20 L40,32 L50,14 L60,32 L70,20 L68,44 Q64,56 50,56 Q36,56 32,44Z" fill="#e64980" ${S}/>`,
  cube: `<path d="M20,34 L50,20 L80,34 L50,48Z" fill="#ffd43b" ${S}/><path d="M20,34 L50,48 L50,84 L20,70Z" fill="#fab005" ${S}/><path d="M80,34 L50,48 L50,84 L80,70Z" fill="#f08c00" ${S}/>`,
  piano: `<rect x="10" y="22" width="80" height="44" rx="4" fill="#343a40" ${S}/><rect x="16" y="46" width="68" height="18" fill="#fff" ${S}/>${[24, 32, 40, 48, 56, 64, 72].map(x => `<line x1="${x}" y1="46" x2="${x}" y2="64" stroke="${INK}" stroke-width="1.5"/>`).join('')}${[22, 30, 46, 54, 62, 78].map(x => `<rect x="${x - 2}" y="46" width="5" height="10" fill="${INK}"/>`).join('')}<rect x="16" y="66" width="6" height="22" fill="#343a40"/><rect x="78" y="66" width="6" height="22" fill="#343a40"/>`,
  sofa: `<rect x="18" y="30" width="64" height="30" rx="8" fill="#e8590c" ${S}/><rect x="8" y="44" width="16" height="32" rx="6" fill="#d9480f" ${S}/><rect x="76" y="44" width="16" height="32" rx="6" fill="#d9480f" ${S}/><rect x="22" y="54" width="56" height="22" rx="4" fill="#ff922b" ${S}/><line x1="50" y1="54" x2="50" y2="76" stroke="${INK}" stroke-width="2"/><rect x="14" y="76" width="6" height="10" fill="#5c3313"/><rect x="80" y="76" width="6" height="10" fill="#5c3313"/>`,
  tutu: `<rect x="34" y="28" width="32" height="12" rx="3" fill="#f783ac" ${S}/><path d="M34,40 Q10,52 8,60 Q20,58 26,62 Q30,56 38,62 Q42,56 50,62 Q58,56 62,62 Q70,56 74,62 Q80,58 92,60 Q90,52 66,40Z" fill="#fcc2d7" ${S}/><path d="M22,54 L30,46 M40,58 L44,46 M60,58 L56,46 M78,54 L70,46" stroke="#f783ac" stroke-width="2"/>`,
  cafe: `<ellipse cx="46" cy="84" rx="38" ry="7" fill="#e9ecef" ${S}/><path d="M68,44 Q86,44 84,58 Q82,70 66,70" fill="none" stroke="${INK}" stroke-width="5"/><path d="M18,36 L74,36 L70,74 Q66,82 46,82 Q26,82 22,74Z" fill="#fff" ${S}/><ellipse cx="46" cy="38" rx="27" ry="4" fill="#6b3e1a"/><path d="M36,28 Q32,20 38,14 M50,28 Q46,20 52,14" fill="none" stroke="#adb5bd" stroke-width="2.5"/>`,
  // --- Mission 01 (banque B1) ---
  mouton: `<g fill="#f8f9fa" ${S}><circle cx="34" cy="44" r="13"/><circle cx="50" cy="38" r="14"/><circle cx="66" cy="44" r="13"/><circle cx="40" cy="58" r="13"/><circle cx="60" cy="58" r="13"/></g><rect x="34" y="42" width="32" height="18" fill="#f8f9fa"/><g fill="#343a40" ${S}><rect x="34" y="68" width="6" height="20"/><rect x="58" y="68" width="6" height="20"/><ellipse cx="80" cy="44" rx="10" ry="13"/></g><path d="M74,34 L68,28 M86,34 L92,28" stroke="${INK}" stroke-width="4"/><circle cx="83" cy="42" r="2" fill="#fff"/>`,
  melons: `<path d="M10,54 A40,40 0 0 0 90,54Z" fill="#40c057" ${S}/><path d="M16,54 A34,34 0 0 0 84,54Z" fill="#ffd8a8"/><path d="M20,54 A30,30 0 0 0 80,54Z" fill="#ff922b"/><ellipse cx="50" cy="60" rx="16" ry="7" fill="#ffc078"/>${[36, 44, 50, 56, 64].map((x, i) => `<ellipse cx="${x}" cy="${60 + (i % 2) * 3}" rx="1.8" ry="3" fill="#a0632e"/>`).join('')}<path d="M10,54 L90,54" ${S}/>`,
  moulin: `<path d="M38,90 L44,44 L56,44 L62,90Z" fill="#f1e3c6" ${S}/><path d="M40,46 L50,34 L60,46Z" fill="#c92a2a" ${S}/><rect x="46" y="74" width="8" height="16" fill="#8b5a2b" ${S}/>${[0, 90, 180, 270].map(a => `<g transform="rotate(${a + 20} 50 40)"><rect x="46" y="4" width="10" height="34" fill="#e9ecef" ${S}/><path d="M46,12 L56,12 M46,20 L56,20 M46,28 L56,28" stroke="#adb5bd" stroke-width="1.5"/></g>`).join('')}<circle cx="50" cy="40" r="4" fill="${INK}"/>`,
  marteau: `<g transform="rotate(-35 50 50)"><rect x="45" y="36" width="10" height="58" rx="3" fill="#c48a4a" ${S}/><path d="M26,18 L70,18 Q80,18 80,26 L80,34 L26,34 Q20,26 26,18Z" fill="#868e96" ${S}/></g>`,
  mouche: `<ellipse cx="34" cy="38" rx="20" ry="12" fill="#d0ebff" fill-opacity="0.8" ${S} transform="rotate(-25 34 38)"/><ellipse cx="66" cy="38" rx="20" ry="12" fill="#d0ebff" fill-opacity="0.8" ${S} transform="rotate(25 66 38)"/><ellipse cx="50" cy="62" rx="14" ry="22" fill="#343a40" ${S}/><circle cx="50" cy="36" r="11" fill="#343a40" ${S}/><circle cx="43" cy="33" r="6" fill="#c92a2a" ${S}/><circle cx="57" cy="33" r="6" fill="#c92a2a" ${S}/><path d="M38,58 L22,64 M38,68 L24,78 M62,58 L78,64 M62,68 L76,78" stroke="${INK}" stroke-width="2.5"/>`,
  mallette: `<path d="M38,32 L38,22 Q38,18 42,18 L58,18 Q62,18 62,22 L62,32" fill="none" stroke="${INK}" stroke-width="5"/><rect x="12" y="32" width="76" height="52" rx="6" fill="#a0632e" ${S}/><path d="M12,50 L88,50" ${S}/><rect x="44" y="44" width="12" height="12" rx="2" fill="#ffd43b" ${S}/>`,
  ananas: `<g fill="#40c057" ${S}><path d="M50,32 L40,6 L50,18 L54,2 L56,20 L66,8 L60,32Z"/></g><ellipse cx="50" cy="62" rx="24" ry="32" fill="#fcc419" ${S}/><g stroke="#e67700" stroke-width="2"><path d="M32,44 L66,84 M28,58 L56,92 M38,34 L72,72 M68,44 L34,84 M72,58 L44,92 M62,34 L28,72"/></g><ellipse cx="50" cy="62" rx="24" ry="32" fill="none" ${S}/>`,
  abricot: `<circle cx="32" cy="58" r="24" fill="#ffa94d" ${S}/><path d="M32,34 Q30,46 32,82" fill="none" stroke="#e8590c" stroke-width="2"/><path d="M30,36 Q36,22 48,24" fill="none" stroke="#5c3313" stroke-width="3"/><circle cx="70" cy="56" r="22" fill="#ff922b" ${S}/><circle cx="70" cy="56" r="17" fill="#ffc078"/><ellipse cx="70" cy="56" rx="7" ry="10" fill="#a0632e" ${S}/>`,
  abeille: `<ellipse cx="40" cy="34" rx="14" ry="20" fill="#e7f5ff" fill-opacity="0.9" ${S} transform="rotate(-20 40 34)"/><ellipse cx="60" cy="32" rx="14" ry="20" fill="#e7f5ff" fill-opacity="0.9" ${S} transform="rotate(20 60 32)"/><ellipse cx="50" cy="60" rx="30" ry="20" fill="#ffd43b" ${S}/><path d="M42,41 Q36,60 42,79 M56,41 Q50,60 56,79" fill="none" stroke="${INK}" stroke-width="7"/><path d="M80,60 L92,60" stroke="${INK}" stroke-width="3"/><circle cx="24" cy="58" r="10" fill="#343a40" ${S}/><circle cx="21" cy="55" r="2.5" fill="#fff"/><path d="M20,50 Q14,40 10,40 M26,49 Q26,38 22,36" fill="none" stroke="${INK}" stroke-width="2"/>`,
  lapin: `<g fill="#e9ecef" ${S}><ellipse cx="40" cy="22" rx="6" ry="20"/><ellipse cx="58" cy="22" rx="6" ry="20"/></g><ellipse cx="40" cy="22" rx="2.5" ry="14" fill="#ffc9c9"/><ellipse cx="58" cy="22" rx="2.5" ry="14" fill="#ffc9c9"/><ellipse cx="54" cy="74" rx="28" ry="20" fill="#e9ecef" ${S}/><circle cx="49" cy="48" r="17" fill="#e9ecef" ${S}/><circle cx="43" cy="45" r="2.5" fill="${INK}"/><circle cx="55" cy="45" r="2.5" fill="${INK}"/><ellipse cx="49" cy="52" rx="3" ry="2" fill="#f783ac"/><circle cx="82" cy="74" r="6" fill="#fff" ${S}/>`,
  chat: `<path d="M70,82 Q92,80 86,58" fill="none" stroke="#f08c00" stroke-width="7"/><path d="M70,82 Q92,80 86,58" fill="none" stroke="${INK}" stroke-width="1.5"/><ellipse cx="50" cy="70" rx="22" ry="20" fill="#ffa94d" ${S}/><path d="M30,24 L36,42 L44,34Z M70,24 L64,42 L56,34Z" fill="#ffa94d" ${S}/><circle cx="50" cy="42" r="17" fill="#ffa94d" ${S}/><circle cx="44" cy="40" r="2.5" fill="${INK}"/><circle cx="56" cy="40" r="2.5" fill="${INK}"/><path d="M48,46 L52,46 L50,49Z" fill="#f783ac"/><path d="M38,47 L26,45 M38,50 L26,52 M62,47 L74,45 M62,50 L74,52" stroke="${INK}" stroke-width="1.5"/>`,
  elephant: `<g fill="#adb5bd" ${S}><rect x="34" y="62" width="11" height="24"/><rect x="64" y="62" width="11" height="24"/><ellipse cx="58" cy="54" rx="30" ry="22"/><path d="M28,48 Q16,62 18,86 Q22,90 26,86 Q26,70 34,60Z"/><circle cx="32" cy="42" r="16"/></g><path d="M38,32 Q56,30 54,56 Q44,60 38,50Z" fill="#ced4da" ${S}/><circle cx="27" cy="40" r="2.5" fill="${INK}"/><path d="M22,52 Q30,54 30,58" fill="none" stroke="#fff" stroke-width="3"/>`,
  riz: `<path d="M12,52 L88,52 Q86,82 50,86 Q14,82 12,52Z" fill="#4dabf7" ${S}/><path d="M16,52 Q20,30 50,30 Q80,30 84,52Z" fill="#fff" ${S}/>${[[30, 44], [40, 38], [52, 36], [64, 40], [72, 46], [46, 46], [58, 47], [36, 48]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="1.6" fill="#dee2e6"/>`).join('')}<path d="M22,64 Q50,70 78,64" fill="none" stroke="#fff" stroke-width="3"/>`,
  lama: `<g fill="#f1e3c6" ${S}><rect x="30" y="66" width="8" height="24"/><rect x="62" y="66" width="8" height="24"/><ellipse cx="50" cy="62" rx="26" ry="14"/><path d="M66,58 L66,24 Q66,16 74,16 Q82,16 82,24 L80,58Z"/><path d="M68,18 L66,4 L72,14Z M78,16 L80,2 L82,14Z"/><path d="M80,22 Q92,24 90,30 Q86,34 80,32Z"/></g><circle cx="76" cy="22" r="2.2" fill="${INK}"/><path d="M28,56 Q34,50 40,56 Q46,50 52,56 Q58,50 64,56" fill="none" stroke="#d9c49b" stroke-width="2.5"/>`,
  lion: `<g fill="#d9480f" ${S}>${Array.from({ length: 12 }, (_, i) => { const a = i * 30 * Math.PI / 180; return `<circle cx="${50 + 30 * Math.cos(a)}" cy="${52 + 30 * Math.sin(a)}" r="13"/>`; }).join('')}</g><circle cx="50" cy="52" r="30" fill="#d9480f"/><circle cx="50" cy="52" r="24" fill="#fcc419" ${S}/><circle cx="41" cy="46" r="3" fill="${INK}"/><circle cx="59" cy="46" r="3" fill="${INK}"/><path d="M45,56 L55,56 L50,62Z" fill="#5c3313"/><path d="M50,62 Q44,68 40,64 M50,62 Q56,68 60,64" fill="none" ${S}/>`,
};

export function wordSVG(word, cls = 'word-img') {
  const body = W[word];
  if (!body) return `<div class="word-missing">${word}</div>`;
  return svg('0 0 100 100', body, cls);
}

export function hasWordArt(word) { return !!W[word]; }
export function puzzleSceneSVG(sceneName) { return sceneSVG(sceneName, 'puzzle-scene'); }
