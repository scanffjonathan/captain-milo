// Mission 01 — La ville dans le noir (docs/mission-01-la-ville-dans-le-noir.md, v1.0).
// Contenu repris de la fiche ; aucun autre mot à lire n'est ajouté. Parcours adaptatif selon A et M.
import { taught, markTaught, seemsKnown, unknownSound, ready, leastRecent, lastResult, countUses, shuffle } from './kit.js';
import { wordHTML } from '../mechanics.js';

const A = 'gp.a.a', M = 'gp.m.m';
const SOUND = {
  [A]: { phon: '/a/', say: 'aaa', upper: 'A', lower: 'a', cat: 'vowel', t: 'a' },
  [M]: { phon: '/m/', say: 'mmmm', upper: 'M', lower: 'm', cat: 'continuant', t: 'm' },
};

// Banque B1 : images et mots (pour la consigne et la correction, pas pour la lecture).
const B = {
  maison: { label: 'maison', first: 'm', phon: '/m/' },
  mouton: { label: 'mouton', first: 'm', phon: '/m/' },
  moto: { label: 'moto', first: 'm', phon: '/m/' },
  melons: { label: 'melon', first: 'm', phon: '/m/' },
  moulin: { label: 'moulin', first: 'm', phon: '/m/' },
  marteau: { label: 'marteau', first: 'm', phon: '/m/' },
  mouche: { label: 'mouche', first: 'm', phon: '/m/' },
  mallette: { label: 'mallette', first: 'm', phon: '/m/' },
  avion: { label: 'avion', first: 'a', phon: '/a/' },
  arbre: { label: 'arbre', first: 'a', phon: '/a/' },
  ananas: { label: 'ananas', first: 'a', phon: '/a/' },
  abricot: { label: 'abricot', first: 'a', phon: '/a/' },
  abeille: { label: 'abeille', first: 'a', phon: '/a/' },
  lapin: { label: 'lapin', first: 'l', phon: '/l/' },
  soleil: { label: 'soleil', first: 's', phon: '/s/' },
  velo: { label: 'vélo', first: 'v', phon: '/v/' },
  chat: { label: 'chat', first: 'ch', phon: '/ʃ/' },
  elephant: { label: 'éléphant', first: 'é', phon: '/e/' },
  riz: { label: 'riz', first: 'r', phon: '/ʁ/' },
  lama: { label: 'lama', first: 'l', phon: '/l/' },
  lion: { label: 'lion', first: 'l', phon: '/l/' },
};
const img = id => ({ id, ...B[id] });

const DISCOVERY = { [M]: ['maison', 'mouton', 'moto'], [A]: ['avion', 'arbre', 'ananas'] };
const BAT = [
  { id: 'BAT-M1', gp: M, images: ['melons', 'lapin', 'soleil'], answer: 'melons' },
  { id: 'BAT-M2', gp: M, images: ['avion', 'moulin', 'velo'], answer: 'moulin' },
  { id: 'BAT-M3', gp: M, images: ['marteau', 'chat', 'ananas'], answer: 'marteau' },
  { id: 'BAT-A1', gp: A, images: ['abricot', 'moto', 'lapin'], answer: 'abricot' },
  { id: 'BAT-A2', gp: A, images: ['soleil', 'abeille', 'mouton'], answer: 'abeille' },
  { id: 'BAT-A3', gp: A, images: ['maison', 'chat', 'avion'], answer: 'avion' },
];
const LET = [
  { id: 'LET-M1', gp: M, image: 'maison', choices: ['L', 'M', 'A'], answer: 'M' },
  { id: 'LET-M2', gp: M, image: 'mouche', choices: ['a', 'm', 's'], answer: 'm' },
  { id: 'LET-M3', gp: M, image: 'mallette', choices: ['A', 'M'], answer: 'M' },
  { id: 'LET-A1', gp: A, image: 'avion', choices: ['M', 'A', 'L'], answer: 'A' },
  { id: 'LET-A2', gp: A, image: 'ananas', choices: ['m', 'a', 'l'], answer: 'a' },
  { id: 'LET-A3', gp: A, image: 'arbre', choices: ['A', 'M'], answer: 'A' },
];
const CAB = [
  { id: 'CAB-1', image: 'chat', split: 'chat', answer: 1 },
  { id: 'CAB-2', image: 'lapin', split: 'la-pin', answer: 2 },
  { id: 'CAB-3', image: 'elephant', split: 'é-lé-phant', answer: 3 },
  { id: 'CAB-4', image: 'ananas', split: 'a-na-nas', answer: 3 },
  { id: 'CAB-5', image: 'mouton', split: 'mou-ton', answer: 2 },
  { id: 'CAB-6', image: 'riz', split: 'riz', answer: 1 },
  { id: 'CAB-7', image: 'abricot', split: 'a-bri-cot', answer: 3 },
];
const SORT_SETS = [['abricot', 'maison', 'abeille', 'marteau'], ['avion', 'mouton', 'ananas', 'moto']];
const EXAMPLE = { [A]: 'avion', [M]: 'maison' };

export const DEFIS = [
  { id: 'M01.D01', num: 1, title: 'Réactiver le radar' },
  { id: 'M01.D02', num: 2, title: 'Découvrir une nouvelle énergie' },
  { id: 'M01.D03', num: 3, title: 'Retrouver les batteries compatibles' },
  { id: 'M01.D04', num: 4, title: 'Réparer le réseau de câbles' },
  { id: 'M01.D05', num: 5, title: 'Réparer le générateur' },
  { id: 'M01.D06', num: 6, title: 'Entrer le code du générateur' },
];
const defi = id => DEFIS.find(d => d.id === id);

// ---------- Construction des items ----------
function diagItem(gp) {
  const s = SOUND[gp];
  return {
    mech: 'oral_graph_sound', item_id: `M01.DIAG.${s.t}`, display: s.upper, diag: true,
    consigne: 'Montre la lettre et demande : « Quel son fait cette lettre ? Pas son nom, son son. » Ne dis pas la réponse avant qu\u2019il ait répondu.',
    answerNote: gp === M ? 'Attendu : /m/ (« mmmm », sans voyelle). « ème » ne prouve pas le son.' : 'Attendu : /a/ (« aaa »). Juste même si c\u2019est aussi le nom de la lettre.',
    after: s.say,
    objectives: [{ n: `GP_DEC.${gp}`, t: s.t }],
  };
}
function discoveryItem(gp) {
  const s = SOUND[gp];
  return {
    mech: 'discovery', item_id: `M01.DISC.${s.t}`, upper: s.upper, lower: s.lower, gp,
    words: DISCOVERY[gp].map(img),
    consigne: `Dis : « Cette lettre, ${s.upper}, fait le son ${s.say}. Écoute : ${DISCOVERY[gp].map(w => `${s.say}-${B[w].label}`).join(', ')}. » Il touche les 3 images pour voir les mots. Il peut répéter le son.`,
    objectives: [{ n: `GP_DEC.${gp}` }, { n: `GP_ENC.${gp}` }, { n: `initial_map.${gp}` }],
  };
}
function batItem(p, b) {
  const s = SOUND[b.gp];
  // Simplification : 2 images seulement si la dernière chasse sur ce son a échoué.
  let images = b.images;
  if (lastResult(p, `BAT-${s.upper}`) === false) images = [b.answer, images.find(x => x !== b.answer)];
  images = shuffle(images).map(img);
  return {
    mech: 'sound_hunt', item_id: b.id, images, answer: b.answer, phon: s.phon,
    consigne: `Dis : « Écoute le son ${s.say}. Je vais nommer les images : ${images.map(w => w.label).join(', ')}. Touche celle qui commence par ce son. » Prononce chaque mot normalement.`,
    objectives: [{ n: `PH_INIT.${s.cat}`, t: s.t }, { n: `PH_INIT.target.${s.t}`, t: s.t }],
  };
}
function letItem(l) {
  const s = SOUND[l.gp];
  const im = img(l.image);
  return {
    mech: 'initial_letter', item_id: l.id, image: im, choices: shuffle(l.choices), answer: l.answer,
    lowercase: l.answer === l.answer.toLowerCase(),
    consigne: `Dis : « C\u2019est ${/^[aeiouéh]/.test(im.label) ? 'un' : 'une'} ${im.label}. Par quelle lettre commence ce mot ? Écoute bien le début. »`,
    objectives: [{ n: `initial_map.${l.gp}`, t: s.t }],
  };
}
// Articles pour la consigne (la banque ne les fournit pas).
const ARTICLE = { maison: 'une', mouche: 'une', mallette: 'une', avion: 'un', ananas: 'un', arbre: 'un' };
function letConsigne(it) {
  const art = ARTICLE[it.image.id] || 'un';
  it.consigne = `Dis : « C\u2019est ${art} ${it.image.label}. Par quelle lettre commence ce mot ? Écoute bien le début. »`;
  return it;
}
function trainItem(c, demo = false) {
  const im = img(c.image);
  return {
    mech: 'syllable_train', item_id: demo ? 'CAB-DEMO' : c.id, image: im, split: c.split, answer: c.answer, demo,
    consigne: demo
      ? 'Démonstration (non notée) : dis « moto : mo-to » en tapant deux fois dans les mains. Le bon câble a 2 morceaux. On cherche des syllabes, pas des lettres.'
      : `Dis : « C\u2019est ${im.label === 'éléphant' || im.label === 'ananas' || im.label === 'abricot' ? 'un' : im.label === 'riz' ? 'du' : 'un'} ${im.label}. Combien de morceaux entends-tu dans ce mot ? Choisis le câble qui a autant de morceaux. » Ne découpe pas le mot.`,
    objectives: demo ? [] : [{ n: `OR_SYL.${c.answer}`, t: c.image }],
  };
}
function sortItem(set) {
  const cards = shuffle(set).map(id => {
    const gp = B[id].first === 'a' ? A : M;
    return { id, label: B[id].label, first: B[id].first, bin: SOUND[gp].t, item_id: `SORT-${id}`, objectives: [{ n: `initial_map.${gp}`, t: SOUND[gp].t }] };
  });
  return {
    mech: 'image_sort', item_id: `SORT-${set.join('-')}`,
    bins: [{ key: 'a', label: 'A' }, { key: 'm', label: 'M' }], cards,
    consigne: `Nomme toutes les images : ${cards.map(c => c.label).join(', ')}. Il range chaque batterie dans le bac de la lettre de son premier son (il peut la faire glisser, ou la toucher puis toucher le bac).`,
    objectives: [],
  };
}
function codeS1Item(gp) {
  const s = SOUND[gp];
  const upper = Math.random() < 0.5;
  const choices = shuffle(upper ? ['A', 'M', 'O'] : ['a', 'm', 'o']);
  return {
    mech: 'sound_to_graph', item_id: `CODE-S1-${s.t}`, choices, answer: upper ? s.upper : s.lower,
    example: img(EXAMPLE[gp]),
    consigne: `Dis seulement le son ${s.say} (pas le nom de la lettre). Il touche la lettre qui fait ce son pour ouvrir le panneau.`,
    objectives: [{ n: `GP_ENC.${gp}`, t: s.t }],
  };
}

// ---------- Planification d'une séance (un défi à la fois) ----------
// ctx : { p, sid, done: [ids de défis joués], shown: Set des cibles déjà montrées ou dites dans la séance }
function knowledge(p, ctx) {
  const kA = seemsKnown(p, A), kM = seemsKnown(p, M);
  let newGp = null;
  if (!ctx.taughtToday) {
    if (kA && !kM && !taught(p, M)) newGp = M;
    else if (kM && !kA && !taught(p, A)) newGp = A;
    else if (!kA && !kM && !taught(p, A)) newGp = A;
  }
  return { kA, kM, newGp };
}
const usable = (p, gp) => taught(p, gp) || seemsKnown(p, gp);

const BUILDERS = {
  'M01.D01'(p, ctx) {
    // Recherche de lettres supprimée à la demande du parent : seulement le micro-diagnostic des sons inconnus.
    const unknown = [A, M].filter(gp => unknownSound(p, gp));
    if (!unknown.length) return null;
    return { items: unknown.map(diagItem) };
  },
  'M01.D02'(p, ctx) {
    const { newGp } = knowledge(p, ctx);
    if (!newGp) return null;
    return { items: [discoveryItem(newGp)], onResult: (results) => { if (results[0] && results[0].demoDone) { markTaught(p, newGp, ctx.sid); ctx.taughtToday = newGp; } } };
  },
  'M01.D03'(p, ctx) {
    const targets = [A, M].filter(gp => usable(p, gp));
    if (!targets.length) return null;
    // Priorité au son à confirmer : enseigné aujourd'hui, sinon pas encore « prêt », sinon pas encore sûr.
    const rank = gp => (ready(p, gp) ? 2 : 0) + (seemsKnown(p, gp) ? 1 : 0);
    const primary = ctx.taughtToday || [...targets].sort((x, y) => rank(x) - rank(y))[0];
    const items = [];
    items.push(batItem(p, leastRecent(p, BAT.filter(b => b.gp === primary), 1)[0]));
    items.push(letConsigne(letItem(leastRecent(p, LET.filter(l => l.gp === primary), 1)[0])));
    const other = targets.find(gp => gp !== primary);
    if (other) items.push(batItem(p, leastRecent(p, BAT.filter(b => b.gp === other), 1)[0]));
    return { items };
  },
  'M01.D04'(p, ctx) {
    if (ready(p, A) && ready(p, M)) {
      return { items: [sortItem(SORT_SETS[countUses(p, 'SORT-') % 2])] };
    }
    // Train des syllabes : 1 ou 2 morceaux tant qu'aucune réussite, puis jusqu'à 3.
    const started = p.answers.some(a => /^OR_SYL\./.test(a.n) && a.ok && !a.aide);
    const pool = CAB.filter(c => started || c.answer <= 2);
    const picks = leastRecent(p, pool, 2);
    if (picks.length === 2 && picks[0].answer === picks[1].answer) {
      const alt = leastRecent(p, pool.filter(c => c.answer !== picks[0].answer), 1)[0];
      if (alt) picks[1] = alt;
    }
    const demo = ctx.trainDemo ? [] : [trainItem({ id: 'CAB-DEMO', image: 'moto', split: 'mo-to', answer: 2 }, true)];
    ctx.trainDemo = true;
    return { items: [...demo, ...picks.map(c => trainItem(c))] };
  },
  'M01.D05'(p, ctx) {
    if (ready(p, A) && ready(p, M)) {
      const machine = {
        mech: 'slots', style: 'machine', item_id: 'FUS-MA-machine', guided: true,
        answer: ['M', 'A'], cards: shuffle(['M', 'A']), reveal: 'MA',
        consigne: 'Dis le son mmmm, puis le son aaa (sans « ème »), en montrant les cartes. Il met M à gauche et A à droite, puis appuie sur Valider.',
        okNote: 'Dis : « mmmm… aaa… ma » en enchaînant les sons, puis il répète. (Découverte, non notée.)',
        koNote: 'On met M puis A. Dis : « mmmm… aaa… ma ».',
        objectives: [{ n: 'FUS.CV', t: 'ma' }],
      };
      const oral = {
        mech: 'oral', item_id: 'FUS-MA-oral', near: ctx.shown.has('ma'),
        display: '<div class="generator big"><div class="gen-light"></div></div>',
        consigne: 'Dis /m/ puis /a/ séparément, sans dire la réponse. Demande : « Qu\u2019est-ce que ça fait ensemble ? »',
        answerNote: 'Attendu : « ma ».',
        objectives: [{ n: 'FUS.CV', t: 'ma' }],
      };
      if (!taught(p, 'FUS.CV')) {
        return { items: [machine, { ...oral, near: true }], onResult: () => { markTaught(p, 'FUS.CV', ctx.sid); ctx.fusionToday = true; ctx.shown.add('ma'); } };
      }
      // Fusion déjà découverte : d'abord la fusion orale sans modèle, puis la machine pour la montrer.
      return { items: [oral, { ...machine, objectives: [] }], onResult: () => ctx.shown.add('ma') };
    }
    // Variante sans prérequis : panneau des lettres (appariement visuel, pas de son demandé).
    const panel = (model, cards) => ({
      mech: 'slots', style: 'panel', item_id: `PANEL-${model}`, model, answer: [model], cards: shuffle(cards),
      consigne: 'Dis : « Pour réparer le panneau, mets la même lettre dans la case. »',
      objectives: [],
    });
    return { items: [panel('A', ['M', 'A', 'O']), panel('M', ['N', 'M', 'L'])] };
  },
  'M01.D06'(p, ctx) {
    if (taught(p, 'FUS.CV')) {
      if (ctx.fusionToday) {
        return { items: [{
          mech: 'text_choice', item_id: 'CODE-1', choices: shuffle(['MA', 'M']), answer: 'MA', near: true,
          consigne: 'Dis « ma » sans nommer les lettres. Demande : « Touche le code que tu as entendu. »',
          objectives: [{ n: 'SYL_ENC.CV', t: 'ma' }, { n: 'syl.ma.encode', t: 'ma' }],
        }] };
      }
      const near = ctx.shown.has('ma');
      if (ctx.readingFirst) {
        return { items: [{
          mech: 'oral', item_id: 'CODE-3', near,
          display: '<div class="big-card"><span class="letter syl huge">MA</span></div>',
          consigne: 'Dis : « Lis ce code à voix haute. » Ne prononce pas la syllabe toi-même.',
          answerNote: 'Attendu : « ma ».',
          correction: `${wordHTML('MA', 'M', 'neutral')}`,
          after: 'Fais entendre la fusion : « mmmm… aaa… ma ».',
          objectives: [{ n: 'SYL_READ.CV', t: 'ma' }, { n: 'syl.ma.read', t: 'ma' }],
        }], onResult: () => ctx.shown.add('ma') };
      }
      return { items: [{
        mech: 'slots', style: 'code', item_id: 'CODE-2', answer: ['M', 'A'], cards: shuffle(['A', 'M']), reveal: 'MA', near,
        consigne: 'Dis « ma » en entier, sans épeler. Il place les lettres pour écrire le code, puis appuie sur Valider.',
        objectives: [{ n: 'SYL_ENC.CV', t: 'ma' }, { n: 'syl.ma.encode', t: 'ma' }],
      }], onResult: () => ctx.shown.add('ma') };
    }
    const targets = [A, M].filter(gp => usable(p, gp));
    if (!targets.length) return null;
    const gp = ctx.taughtToday && targets.includes(ctx.taughtToday) ? ctx.taughtToday : targets[Math.floor(Math.random() * targets.length)];
    return { items: [codeS1Item(gp)] };
  },
};

export default {
  id: 'mission.01.blackout',
  short: 'm01',
  episode: 0,
  title: 'La ville dans le noir',
  defis: DEFIS,
  // Défi suivant de la séance, ou null quand la séance est finie.
  nextStep(p, ctx) {
    // Après la séance de découverte de la fusion, une séance sur deux commence le code par la LECTURE de MA,
    // avant que la syllabe soit dite ou montrée (sinon la réponse suit un modèle et ne prouve pas le décodage).
    if (ctx.readingFirst === undefined) {
      ctx.readingFirst = taught(p, 'FUS.CV') && countUses(p, 'CODE-3') <= countUses(p, 'CODE-2');
    }
    const order = ctx.readingFirst ? ['M01.D01', 'M01.D02', 'M01.D03', 'M01.D04', 'M01.D06', 'M01.D05'] : DEFIS.map(d => d.id);
    for (const d of order.map(defi)) {
      if (ctx.done.includes(d.id)) continue;
      ctx.done.push(d.id);
      const built = BUILDERS[d.id](p, ctx);
      if (built && built.items.length) return { defi: defi(d.id), ...built };
    }
    return null;
  },
  // Relance d'un défi par le parent (null si ses prérequis ne sont pas remplis).
  stepFor(p, ctx, id) {
    const built = BUILDERS[id](p, ctx);
    return built && built.items.length ? { defi: defi(id), ...built } : null;
  },
};
