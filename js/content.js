// Contenu pédagogique et narratif.
// Ajouter un mot, une lettre, un épisode ou un gadget = modifier ce fichier,
// sans toucher au moteur.

// Notions suivies, dans l'ordre de la progression.
// sound : ce que le parent prononce (le son, jamais le nom de la lettre).
// upper/lower : formes affichées. words : mots dont le PREMIER SON est la notion.
export const LETTERS = [
  // Voyelles
  { id: 'a', upper: 'A', lower: 'a', sound: '« aaa »', words: ['arbre', 'avion'] },
  { id: 'i', upper: 'I', lower: 'i', sound: '« iii »', words: ['ile', 'igloo'] },
  { id: 'o', upper: 'O', lower: 'o', sound: '« ooo »', words: ['os', 'orange'] },
  { id: 'u', upper: 'U', lower: 'u', sound: '« uuu »', words: ['usine'] },
  { id: 'e', upper: 'E', lower: 'e', sound: '« eu » (comme dans « le »)', words: [] },
  { id: 'é', upper: 'É', lower: 'é', sound: '« é »', words: ['etoile', 'epee'] },
  // Consonnes qu'on peut prolonger
  { id: 'm', upper: 'M', lower: 'm', sound: '« mmm »', words: ['maison', 'moto', 'main'] },
  { id: 'l', upper: 'L', lower: 'l', sound: '« lll »', words: ['lune', 'lit'] },
  { id: 's', upper: 'S', lower: 's', sound: '« sss »', words: ['soleil', 'sapin', 'seau'] },
  { id: 'f', upper: 'F', lower: 'f', sound: '« fff »', words: ['fleur', 'fusee', 'feu'] },
  { id: 'r', upper: 'R', lower: 'r', sound: '« rrr »', words: ['robot', 'roue'] },
  { id: 'n', upper: 'N', lower: 'n', sound: '« nnn »', words: ['nuage', 'nid', 'nez'] },
  { id: 'v', upper: 'V', lower: 'v', sound: '« vvv »', words: ['velo', 'voiture'] },
  { id: 'ch', upper: 'CH', lower: 'ch', sound: '« chhh »', words: ['chapeau', 'chaussette'] },
  { id: 'j', upper: 'J', lower: 'j', sound: '« jjj »', words: ['jupe', 'jus'] },
  { id: 'z', upper: 'Z', lower: 'z', sound: '« zzz »', words: ['zero'] },
  // Consonnes brèves
  { id: 'p', upper: 'P', lower: 'p', sound: '« p » (bref)', words: ['pomme', 'poisson', 'parapluie'] },
  { id: 't', upper: 'T', lower: 't', sound: '« t » (bref)', words: ['tasse', 'tomate', 'tente'] },
  { id: 'b', upper: 'B', lower: 'b', sound: '« b » (bref)', words: ['ballon', 'banane', 'bateau'] },
  { id: 'd', upper: 'D', lower: 'd', sound: '« d » (bref)', words: ['de', 'domino'] },
  { id: 'c', upper: 'C', lower: 'c', sound: '« k » (bref, comme dans « cadeau »)', words: ['cadeau', 'carotte', 'cle'] },
  { id: 'g', upper: 'G', lower: 'g', sound: '« g » (bref, comme dans « gâteau »)', words: ['gateau', 'guitare'] },
  // Lettres rares
  { id: 'h', upper: 'H', lower: 'h', sound: 'aucun son : « le h ne chante pas »', words: [] },
  { id: 'k', upper: 'K', lower: 'k', sound: '« k » (bref)', words: ['kiwi'] },
  { id: 'q', upper: 'Q', lower: 'q', sound: '« k » (bref, comme dans « quille »)', words: ['quille'] },
  { id: 'w', upper: 'W', lower: 'w', sound: '« w » (comme dans « wagon »)', words: ['wagon'] },
  { id: 'x', upper: 'X', lower: 'x', sound: '« ks » (comme dans « taxi »)', words: ['xylophone'] },
  { id: 'y', upper: 'Y', lower: 'y', sound: '« iii » (comme dans « yoyo »)', words: ['yoyo'] },
];

// Lettres qui se ressemblent : servent de pièges en priorité.
export const LOOKALIKES = {
  b: ['d', 'p'], d: ['b', 'p'], p: ['b', 'd'], q: ['p', 'd'],
  m: ['n'], n: ['m', 'u'], u: ['n', 'v'], v: ['u', 'w'], w: ['v', 'm'],
  i: ['l', 'j'], l: ['i'], j: ['i'], e: ['é', 'a'], é: ['e'], a: ['o', 'e'], o: ['a', 'c'],
  c: ['o', 'e'], f: ['t'], t: ['f'], h: ['n'], s: ['z'], z: ['s'], ch: ['c', 'h'],
  g: ['q'], k: ['h'], x: ['y'], y: ['x', 'v'], r: ['n'],
};

// Mots illustrés. label : écrit affiché au parent. syl : syllabes orales.
// countable : utilisable pour « Compte les syllabes » (pas de e muet ambigu).
export const WORDS = {
  arbre: { label: 'arbre', syl: 1, countable: false },
  avion: { label: 'avion', syl: 2, countable: true },
  ile: { label: 'île', syl: 1, countable: false },
  igloo: { label: 'igloo', syl: 2, countable: true },
  os: { label: 'os', syl: 1, countable: true },
  orange: { label: 'orange', syl: 2, countable: false },
  usine: { label: 'usine', syl: 2, countable: false },
  etoile: { label: 'étoile', syl: 2, countable: false },
  epee: { label: 'épée', syl: 2, countable: true },
  maison: { label: 'maison', syl: 2, countable: true },
  moto: { label: 'moto', syl: 2, countable: true },
  main: { label: 'main', syl: 1, countable: true },
  lune: { label: 'lune', syl: 1, countable: false },
  lit: { label: 'lit', syl: 1, countable: true },
  soleil: { label: 'soleil', syl: 2, countable: true },
  sapin: { label: 'sapin', syl: 2, countable: true },
  seau: { label: 'seau', syl: 1, countable: true },
  fleur: { label: 'fleur', syl: 1, countable: true },
  fusee: { label: 'fusée', syl: 2, countable: true },
  feu: { label: 'feu', syl: 1, countable: true },
  robot: { label: 'robot', syl: 2, countable: true },
  roue: { label: 'roue', syl: 1, countable: false },
  nuage: { label: 'nuage', syl: 2, countable: false },
  nid: { label: 'nid', syl: 1, countable: true },
  nez: { label: 'nez', syl: 1, countable: true },
  velo: { label: 'vélo', syl: 2, countable: true },
  voiture: { label: 'voiture', syl: 2, countable: false },
  chapeau: { label: 'chapeau', syl: 2, countable: true },
  chaussette: { label: 'chaussette', syl: 2, countable: false },
  jupe: { label: 'jupe', syl: 1, countable: false },
  jus: { label: 'jus (de fruit)', syl: 1, countable: true },
  zero: { label: 'zéro', syl: 2, countable: true },
  pomme: { label: 'pomme', syl: 1, countable: false },
  poisson: { label: 'poisson', syl: 2, countable: true },
  parapluie: { label: 'parapluie', syl: 3, countable: true },
  tasse: { label: 'tasse', syl: 1, countable: false },
  tomate: { label: 'tomate', syl: 2, countable: false },
  tente: { label: 'tente', syl: 1, countable: false },
  ballon: { label: 'ballon', syl: 2, countable: true },
  banane: { label: 'banane', syl: 2, countable: false },
  bateau: { label: 'bateau', syl: 2, countable: true },
  de: { label: 'dé', syl: 1, countable: true },
  domino: { label: 'domino', syl: 3, countable: true },
  cadeau: { label: 'cadeau', syl: 2, countable: true },
  carotte: { label: 'carotte', syl: 2, countable: false },
  cle: { label: 'clé', syl: 1, countable: true },
  gateau: { label: 'gâteau', syl: 2, countable: true },
  guitare: { label: 'guitare', syl: 2, countable: false },
  kiwi: { label: 'kiwi', syl: 2, countable: true },
  quille: { label: 'quille', syl: 1, countable: false },
  wagon: { label: 'wagon', syl: 2, countable: true },
  xylophone: { label: 'xylophone', syl: 3, countable: false },
  yoyo: { label: 'yoyo', syl: 2, countable: true },
  radio: { label: 'radio', syl: 3, countable: true },
  pile: { label: 'pile', syl: 1, countable: false },
  tulipe: { label: 'tulipe', syl: 2, countable: false },
  cube: { label: 'cube', syl: 1, countable: false },
  piano: { label: 'piano', syl: 3, countable: true },
  sofa: { label: 'sofa', syl: 2, countable: true },
  tutu: { label: 'tutu', syl: 2, countable: true },
  cafe: { label: 'café', syl: 2, countable: true },
};

// Mots à lire : écrits avec des sons simples, découpés en lettres-sons (les lettres muettes comptent).
// Un mot devient lisible quand toutes ses lettres ont été vues.
export const READ_WORDS = {
  moto: ['m', 'o', 't', 'o'], velo: ['v', 'é', 'l', 'o'], lune: ['l', 'u', 'n', 'e'], tomate: ['t', 'o', 'm', 'a', 't', 'e'],
  banane: ['b', 'a', 'n', 'a', 'n', 'e'], domino: ['d', 'o', 'm', 'i', 'n', 'o'], radio: ['r', 'a', 'd', 'i', 'o'],
  kiwi: ['k', 'i', 'w', 'i'], yoyo: ['y', 'o', 'y', 'o'], zero: ['z', 'é', 'r', 'o'], robot: ['r', 'o', 'b', 'o', 't'],
  lit: ['l', 'i', 't'], nid: ['n', 'i', 'd'], de: ['d', 'é'], epee: ['é', 'p', 'é', 'e'], fusee: ['f', 'u', 's', 'é', 'e'],
  pile: ['p', 'i', 'l', 'e'], tulipe: ['t', 'u', 'l', 'i', 'p', 'e'], cube: ['c', 'u', 'b', 'e'], piano: ['p', 'i', 'a', 'n', 'o'],
  sofa: ['s', 'o', 'f', 'a'], tutu: ['t', 'u', 't', 'u'], cafe: ['c', 'a', 'f', 'é'],
};

// Mots à lire sans image (lecture et écriture) : sons simples uniquement, lettres muettes comprises.
const TEXT_WORDS = {
  ami: 'a m i', papa: 'p a p a', lama: 'l a m a', lavabo: 'l a v a b o', malade: 'm a l a d e', salade: 's a l a d e',
  pirate: 'p i r a t e', numéro: 'n u m é r o', judo: 'j u d o', purée: 'p u r é e', idée: 'i d é e', été: 'é t é',
  bébé: 'b é b é', dodo: 'd o d o', midi: 'm i d i', samedi: 's a m e d i', animal: 'a n i m a l', canapé: 'c a n a p é',
  cabane: 'c a b a n e', tapis: 't a p i s', rire: 'r i r e', lire: 'l i r e', mur: 'm u r', sac: 's a c',
  rame: 'r a m e', chat: 'ch a t', chocolat: 'ch o c o l a t', cheval: 'ch e v a l', niche: 'n i ch e', vache: 'v a ch e',
  biche: 'b i ch e', ruche: 'r u ch e', cheminée: 'ch e m i n é e', salami: 's a l a m i', joli: 'j o l i', polo: 'p o l o',
  farine: 'f a r i n e', fumée: 'f u m é e', parole: 'p a r o l e', tortue: 't o r t u e', porte: 'p o r t e', carte: 'c a r t e',
  sirop: 's i r o p', robe: 'r o b e', bol: 'b o l', vol: 'v o l', sol: 's o l', mardi: 'm a r d i', lundi: 'l u n d i',
  tirelire: 't i r e l i r e', limonade: 'l i m o n a d e', domino: 'd o m i n o', mule: 'm u l e', pilote: 'p i l o t e',
  tomate: 't o m a t e', moto: 'm o t o', vélo: 'v é l o', radio: 'r a d i o', lune: 'l u n e', café: 'c a f é', sofa: 's o f a',
};
// Toutes les lectures possibles : { key, label, g (lettres), pic (clé de dessin ou null) }
export const ALL_READ = (() => {
  const out = {};
  for (const [w, g] of Object.entries(READ_WORDS)) out[w] = { key: w, label: WORDS[w].label, g, pic: w };
  for (const [label, g] of Object.entries(TEXT_WORDS)) {
    const pic = Object.keys(WORDS).find(k => WORDS[k].label === label) || null;
    const key = pic || label;
    if (!out[key]) out[key] = { key, label, g: g.split(' '), pic };
  }
  return out;
})();

// Repérage du son : on cherche dans quelle SYLLABE orale on entend le son (un wagon par syllabe).
// Mots illustrés de 2 ou 3 syllabes, le son ne s'entend que dans une seule syllabe.
// Les mots d'une syllabe (lune, pile…) et ceux au découpage discutable (piano) sont exclus.
const ORAL_SYL = {
  moto: ['mo', 'to'], velo: ['vé', 'lo'], tomate: ['to', 'mate'], banane: ['ba', 'nane'], domino: ['do', 'mi', 'no'],
  radio: ['ra', 'di', 'o'], kiwi: ['ki', 'wi'], yoyo: ['yo', 'yo'], zero: ['zé', 'ro'], robot: ['ro', 'bot'],
  epee: ['é', 'pée'], fusee: ['fu', 'sée'], tulipe: ['tu', 'lipe'], sofa: ['so', 'fa'], tutu: ['tu', 'tu'], cafe: ['ca', 'fé'],
};
// Lettres de chaque syllabe (les lettres muettes de fin ne comptent pas).
const ORAL_SYL_G = {
  moto: [['m', 'o'], ['t', 'o']], velo: [['v', 'é'], ['l', 'o']], tomate: [['t', 'o'], ['m', 'a', 't']], banane: [['b', 'a'], ['n', 'a', 'n']],
  domino: [['d', 'o'], ['m', 'i'], ['n', 'o']], radio: [['r', 'a'], ['d', 'i'], ['o']], kiwi: [['k', 'i'], ['w', 'i']], yoyo: [['y', 'o'], ['y', 'o']],
  zero: [['z', 'é'], ['r', 'o']], robot: [['r', 'o'], ['b', 'o']], epee: [['é'], ['p', 'é']], fusee: [['f', 'u'], ['s', 'é']],
  tulipe: [['t', 'u'], ['l', 'i', 'p']], sofa: [['s', 'o'], ['f', 'a']], tutu: [['t', 'u'], ['t', 'u']], cafe: [['c', 'a'], ['f', 'é']],
};
export function positionsFor(letterId) {
  const out = [];
  for (const [w, sy] of Object.entries(ORAL_SYL_G)) {
    const idx = sy.map((g, i) => (g.includes(letterId) ? i : -1)).filter(i => i >= 0);
    if (idx.length !== 1) continue;
    const i = idx[0];
    out.push({ word: w, n: sy.length, idx: i, syl: ORAL_SYL[w], pos: i === 0 ? 'debut' : i === sy.length - 1 ? 'fin' : 'milieu' });
  }
  return out;
}

// Syllabes : une notion par consonne (ma, mi, mo...). Débloquée quand la consonne a été vue.
const SYL_CONS = ['m', 'l', 's', 'f', 'r', 'n', 'v', 'ch', 'j', 'z', 'p', 't', 'b', 'd', 'c', 'g'];
const SYL_VOWELS = ['a', 'i', 'o', 'u', 'é', 'e'];
export const SYLLABLES = SYL_CONS.map(c => ({
  id: `syl-${c}`,
  cons: c,
  // c et g : seulement avec a, o, u (sinon le son change)
  items: SYL_VOWELS.filter(v => !((c === 'c' || c === 'g') && ['i', 'é', 'e'].includes(v))).map(v => ({ text: c + v, cons: c, vowel: v })),
}));

// Compétences suivies comme des notions.
export const SKILLS = [
  { id: 'syllabes', label: 'Compter les syllabes' },
  { id: 'lecture', label: 'Lire des mots' },
  { id: 'ecriture', label: 'Écrire des mots' },
];

// Les 6 ateliers de la V1.
export const ATELIERS = {
  trouve: { label: 'Trouve la lettre', needsWords: false },
  majmin: { label: 'Majuscule et minuscule', needsWords: false },
  son: { label: 'Quel son ?', needsWords: false },
  imageLettre: { label: 'Image → lettre', needsWords: true },
  lettreImage: { label: 'Lettre → image', needsWords: true },
  syllabes: { label: 'Compte les syllabes', needsWords: false },
  entendsSyl: { label: 'Entends la syllabe', needsWords: false },
  fabrique: { label: 'Fabrique la syllabe', needsWords: false },
  lisMot: { label: 'Lis le mot', needsWords: false },
  position: { label: 'Où est le son ?', needsWords: true },
  ecris: { label: 'Écris le mot', needsWords: false },
}; // « trouve » reste listé pour l'historique, il n'est plus proposé.

// Épisodes. puzzleImage : chemin d'une image (ChatGPT) ; si absente, le dessin vectoriel est utilisé.
export const EPISODES = [
  {
    id: 'ep1',
    title: 'La ville dans le noir',
    mission: 'mission.01.blackout', // fiche docs/mission-01-la-ville-dans-le-noir.md
    intro: [
      'Oh non ! Le Docteur Panne a coupé l\u2019électricité de toute la ville.',
      'Les maisons sont dans le noir et le générateur ne fonctionne plus.',
      'Captain Milo a besoin de toi pour retrouver les bonnes lettres, réparer les machines et rallumer la ville !',
    ],
    victory: 'Bravo ! Captain Milo a rallumé la ville. Le Docteur Panne s\u2019est enfui\u2026 pour l\u2019instant !',
    puzzleImage: 'img/puzzle-ep1.jpg', // image ChatGPT, format 3:2
    scene: 'ep1',
  },
];

// Gadgets, distribués dans cet ordre, un par notion acquise.
// slot : tete, main, bras (main gauche), costume, dos, ceinture.
export const GADGETS = [
  { id: 'epee', label: 'Épée', slot: 'main' },
  { id: 'cos-orange', label: 'Costume orange', slot: 'costume', color: '#f08a24' },
  { id: 'bandana-rouge', label: 'Bandana rouge', slot: 'tete', kind: 'bandana', color: '#d93b3b' },
  { id: 'pistolet', label: 'Pistolet laser', slot: 'main' },
  { id: 'chapeau-cowboy', label: 'Chapeau de cowboy', slot: 'tete' },
  { id: 'cape-jaune', label: 'Cape jaune', slot: 'dos', kind: 'cape', color: '#f5c518' },
  { id: 'bouclier', label: 'Bouclier', slot: 'bras' },
  { id: 'cos-violet', label: 'Costume violet', slot: 'costume', color: '#7b4fc9' },
  { id: 'casque-pilote', label: 'Casque de pilote', slot: 'tete' },
  { id: 'reacteur', label: 'Réacteur dorsal', slot: 'dos' },
  { id: 'lasso', label: 'Lasso', slot: 'main' },
  { id: 'ceinture-outils', label: 'Ceinture à outils', slot: 'ceinture' },
  { id: 'lunettes', label: 'Lunettes de vision', slot: 'tete' },
  { id: 'cos-noir', label: 'Costume noir', slot: 'costume', color: '#2b2d3a' },
  { id: 'marteau', label: 'Marteau', slot: 'main' },
  { id: 'ailes', label: 'Ailes', slot: 'dos' },
  { id: 'chapeau-pirate', label: 'Chapeau de pirate', slot: 'tete' },
  { id: 'bouclier-etoile', label: 'Bouclier étoile', slot: 'bras' },
  { id: 'cos-argent', label: 'Costume argent', slot: 'costume', color: '#9aa7b5' },
  { id: 'lampe', label: 'Lampe torche', slot: 'main' },
  { id: 'couronne', label: 'Couronne', slot: 'tete' },
  { id: 'cape-verte', label: 'Cape verte', slot: 'dos', kind: 'cape', color: '#2fa36b' },
  { id: 'bandana-bleu', label: 'Bandana bleu', slot: 'tete', kind: 'bandana', color: '#2f6fd6' },
  { id: 'baguette', label: 'Bâton lumineux', slot: 'main' },
  { id: 'cos-jaune', label: 'Costume jaune', slot: 'costume', color: '#e8b70f' },
  { id: 'ceinture-or', label: 'Ceinture dorée', slot: 'ceinture' },
  { id: 'casquette', label: 'Casquette', slot: 'tete' },
  { id: 'sac-dos', label: 'Sac à dos', slot: 'dos' },
  { id: 'cos-rouge', label: 'Costume rouge', slot: 'costume', color: '#c8323a' },
  { id: 'trident', label: 'Trident', slot: 'main' },
  { id: 'cape-violette', label: 'Cape violette', slot: 'dos', kind: 'cape', color: '#7b4fc9' },
  { id: 'cos-rose', label: 'Costume rose', slot: 'costume', color: '#e8649a' },
  { id: 'bandana-vert', label: 'Bandana vert', slot: 'tete', kind: 'bandana', color: '#2fa36b' },
  { id: 'bouclier-vert', label: 'Bouclier vert', slot: 'bras', kind: 'bouclier', color: '#2fa36b' },
  { id: 'casquette-bleue', label: 'Casquette bleue', slot: 'tete', kind: 'casquette', color: '#2f6fd6' },
  { id: 'cape-orange', label: 'Cape orange', slot: 'dos', kind: 'cape', color: '#f08a24' },
  { id: 'cos-bleu', label: 'Costume bleu ciel', slot: 'costume', color: '#4dabf7' },
  { id: 'lunettes-rouges', label: 'Lunettes rouges', slot: 'tete', kind: 'lunettes', color: '#ff6b6b' },
  { id: 'bandana-jaune', label: 'Bandana jaune', slot: 'tete', kind: 'bandana', color: '#f5c518' },
  { id: 'cape-bleue', label: 'Cape bleue', slot: 'dos', kind: 'cape', color: '#2f6fd6' },
  { id: 'cos-blanc', label: 'Costume blanc', slot: 'costume', color: '#eef1f4' },
  { id: 'cowboy-noir', label: 'Chapeau de cowboy noir', slot: 'tete', kind: 'chapeau-cowboy', color: '#3a3a3a' },
  { id: 'casquette-verte', label: 'Casquette verte', slot: 'tete', kind: 'casquette', color: '#2fa36b' },
  { id: 'cape-noire', label: 'Cape noire', slot: 'dos', kind: 'cape', color: '#2b2d3a' },
  { id: 'bandana-noir', label: 'Bandana noir', slot: 'tete', kind: 'bandana', color: '#2b2d3a' },
  { id: 'cos-marron', label: 'Costume marron', slot: 'costume', color: '#8b5a2b' },
  { id: 'cape-rose', label: 'Cape rose', slot: 'dos', kind: 'cape', color: '#e8649a' },
];

// Réglages pédagogiques.
// Niveaux d'un profil.
export const LEVELS = {
  lettres: 'Découverte des lettres',
  lecture: 'Apprentissage de la lecture (lettres déjà connues)',
};

// Règles pédagogiques (cahier des charges pédagogique, sections 6.4 et 7). Toutes réglables ici.
export const RULES = {
  activitiesPerSession: 5,     // environ 10 minutes, sans coupure
  questionsPerActivity: 6,
  successRate: 0.8,            // défi réussi (pièce de puzzle) à partir de 80 %
  // Répartition cible d'une séance : acquis / en acquisition / nouveau.
  mix: { acquis: 0.5, encours: 0.3, nouveau: 0.2 },
  maxNewGP: 1,                 // nouvelles correspondances son-lettre par séance
  maxNewOther: 1,              // autres nouveautés par séance (groupe de syllabes, compétence)
  maxPerNotion: 2,             // une même notion au plus 2 fois par séance
  // Passage à « acquise ».
  acquireMinItems: 5,          // preuves : items différents (un même item répété dans une séance ne compte qu'une fois)
  acquireMinSessions: 2,
  acquireWindow: 10,           // sur les 10 dernières preuves...
  acquireRate: 0.8,            // ...au moins 80 % réussies du premier coup, sans aide
  acquireMinAteliers: 1,       // référentiel : ne pas exiger plusieurs mécaniques quand une seule mesure l'objectif
  minDistinctTargets: 2,       // objectifs agrégés (premier son, fusion…) : au moins 2 cibles différentes
  // Passage à « consolidée ».
  consolidateDays: 7,          // au moins 7 jours après l'acquisition...
  consolidateItems: 2,         // ...2 nouvelles réussites autonomes
  // Retour en acquisition : 2 erreurs autonomes parmi les 3 dernières preuves (une erreur isolée ne retire rien).
  relapseWindow: 3,
  relapseErrors: 2,
  reviewIntervals: [1, 3, 7, 14, 30], // jours
  diagnosticSize: 6,           // sons testés par défi diagnostique
  puzzlePieces: 12,
};

// États d'une notion.
export const STATES = {
  nonabordee: 'Non abordée',
  decouverte: 'Découverte',
  enacquisition: 'En acquisition',
  acquise: 'Acquise',
  consolidee: 'Consolidée',
};

export function letterById(id) { return LETTERS.find(l => l.id === id); }
export function allNotionIds() { return [...LETTERS.map(l => l.id), ...SYLLABLES.map(s => s.id), ...SKILLS.map(s => s.id)]; }
export function sylById(id) { return SYLLABLES.find(s => s.id === id); }
export function notionLabel(id) {
  if (id === 'diagnostic') return 'Sons déjà connus ?';
  const sy = sylById(id);
  if (sy) return `Syllabes ${sy.items.slice(0, 3).map(i => i.text).join(', ')}\u2026`;
  const l = letterById(id);
  if (l) return `${l.upper} ${l.lower}`;
  const s = SKILLS.find(s => s.id === id);
  return s ? s.label : id;
}
