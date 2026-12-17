// Moteur : composition des séances, suivi des notions, révisions espacées, récompenses.
import { LETTERS, WORDS, ATELIERS, GADGETS, RULES, EPISODES, LOOKALIKES, SYLLABLES, letterById, sylById, positionsFor, ALL_READ } from './content.js';
import { notion } from './store.js';
import { isAggregate, gadgetWorthy } from './referentiel.js';

export function today(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

// Ateliers possibles pour une notion.
export function ateliersFor(notionId, p = null) {
  if (notionId === 'diagnostic') return [];
  if (notionId === 'syllabes') return ['syllabes'];
  if (notionId === 'lecture') return ['lisMot'];
  if (notionId === 'ecriture') return ['ecris'];
  if (sylById(notionId)) return ['entendsSyl', 'fabrique'];
  const l = letterById(notionId);
  if (!l) return [];
  // Retirés : « Trouve la lettre » (comparaison de formes) et « Majuscule et minuscule » (déjà su à 5 ans).
  if (notionId === 'h') return ['majmin']; // le h ne fait pas de son
  const list = ['son'];
  if (l.words.length) list.push('imageLettre', 'lettreImage');
  if (positionsFor(notionId).length) list.push('position');
  return list;
}

// ---------- États des notions ----------
// Types : 'gp' (correspondance son-lettre), 'syllabe' (groupe ma, mi, mo…), 'competence' (lire, écrire).
export function notionType(id) {
  if (id === 'diagnostic') return 'diagnostic';
  if (sylById(id)) return 'syllabe';
  if (letterById(id)) return 'gp';
  return 'competence';
}

export function stateOf(p, id) { return (p.notions[id] && p.notions[id].state) || 'nonabordee'; }
// Notion déjà travaillée (présentée ou évaluée) : utilisable dans les exercices.
export function worked(p, id) { return stateOf(p, id) !== 'nonabordee'; }
const isAcq = st => st === 'acquise' || st === 'consolidee';

// Notions suivies pour un profil.
export function trackedIds(p) {
  const letters = LETTERS.filter(l => !(p.level === 'lecture' && l.id === 'h')).map(l => l.id);
  // « Compter les syllabes » n'est plus proposé automatiquement (choix laissé aux fiches de mission).
  return [...letters, ...SYLLABLES.map(s => s.id), 'lecture', 'ecriture'];
}

// Niveau « lecture » : la reconnaissance des lettres est déclarée par le parent, mais les SONS
// sont à vérifier par de courts défis diagnostiques (une seule fois par son).
// Même chose au niveau « lettres » : les lettres déjà connues sont repérées et ne sont pas réenseignées.
export function undiagnosed(p) {
  return LETTERS.filter(l => l.id !== 'h' && stateOf(p, l.id) === 'nonabordee' && !(p.notions[l.id] || {}).diag).map(l => l.id);
}

// Syllabes : débloquées quand la consonne et au moins 3 voyelles ont été travaillées.
export function sylUnlocked(p, sy) {
  const vowels = ['a', 'i', 'o', 'u', 'é'].filter(v => worked(p, v)).length;
  return worked(p, sy.cons) && vowels >= 3;
}
export function sylItemsFor(p, sy) {
  const ok = sy.items.filter(it => worked(p, it.vowel));
  return ok.length >= 2 ? ok : sy.items;
}

// Mots lisibles : tous leurs sons ont été travaillés.
export function readableWords(p) {
  return Object.keys(ALL_READ).filter(w => ALL_READ[w].g.every(l => worked(p, l)));
}
export function lectureUnlocked(p) { return readableWords(p).length >= 4; }

// ---------- Preuves et règle d'acquisition ----------
// Une preuve = une réponse évaluée. Un même item répété dans une même séance ne compte qu'une fois.
// Ne comptent pas : les anciens exercices de reconnaissance visuelle, les échecs au diagnostic
// (le son n'avait pas encore été enseigné), les réponses antérieures à une remise à zéro.
export function evidence(p, id, { forAcquisition = false } = {}) {
  const n = p.notions[id] || {};
  const since = n.since || 0;
  const keys = new Set();
  const out = [];
  for (const a of p.answers) {
    if (a.n !== id || (a.ts || 0) < since) continue;
    if (a.a === 'trouve' || a.a === 'majmin') continue;
    if (a.disc || a.ni) continue;             // découverte non notée, réponse non interprétable
    if (a.diag && !a.ok) continue;
    if (forAcquisition && a.near) continue;    // réponse juste après un modèle : entraînement, pas preuve
    if (a.item) {
      const k = `${a.sid}|${a.item}`;
      if (keys.has(k)) continue;
      keys.add(k);
    }
    out.push(a);
  }
  return out;
}
export const autonomous = a => a.ok && !a.aide;

export function acquisitionStatus(p, id) {
  const ev = evidence(p, id, { forAcquisition: true });
  const recent = ev.slice(-RULES.acquireWindow);
  const rate = recent.length ? recent.filter(autonomous).length / recent.length : 0;
  // Séances comptées sur des jours différents : deux séances le même jour ne valent qu'une.
  const sessions = new Set(ev.map(a => a.d)).size;
  const ateliers = new Set(ev.map(a => a.a)).size;
  const needAteliers = Math.min(RULES.acquireMinAteliers, Math.max(1, ateliersFor(id, p).length));
  const targets = new Set(ev.filter(autonomous).map(a => a.t).filter(Boolean)).size;
  const needTargets = isAggregate(id) ? RULES.minDistinctTargets : 0;
  const ok = ev.length >= RULES.acquireMinItems && sessions >= RULES.acquireMinSessions
    && rate >= RULES.acquireRate && ateliers >= needAteliers && targets >= needTargets;
  return { items: ev.length, sessions, rate, ateliers, needAteliers, targets, needTargets, ok };
}

function daysBetween(a, b) { return Math.round((new Date(b) - new Date(a)) / 86400000); }

function setAcquired(p, id, n) {
  n.state = 'acquise';
  n.acquiredAt = today();
  n.acquiredTs = Date.now();
  n.step = 0;
  n.due = today(RULES.reviewIntervals[0]);
  n.lastReview = today();
}

// Met à jour l'état d'une notion après une activité. Renvoie true si elle vient d'être acquise.
function evaluate(p, id, actAnswers) {
  const n = notion(p, id);
  const t = today();
  const ev = evidence(p, id);
  if ((n.state === 'nonabordee' || n.state === 'decouverte') && ev.length) n.state = 'enacquisition';
  if (n.state === 'enacquisition') {
    if (acquisitionStatus(p, id).ok) { setAcquired(p, id, n); return true; }
    return false;
  }
  if (!isAcq(n.state)) return false;
  const post = ev.filter(a => (a.ts || 0) > (n.acquiredTs || 0));
  // Plusieurs erreurs récentes : retour en acquisition.
  const last = post.slice(-RULES.relapseWindow);
  if (last.filter(a => !a.ok).length >= RULES.relapseErrors) {
    n.state = 'enacquisition';
    n.due = null;
    n.step = 0;
    n.relapses = (n.relapses || 0) + 1;
    return false;
  }
  // Révisions espacées : une seule étape par jour.
  const mine = actAnswers.filter(a => a.n === id);
  if (mine.length && n.lastReview !== t) {
    n.lastReview = t;
    if (mine.every(autonomous)) n.step = Math.min((n.step || 0) + 1, RULES.reviewIntervals.length - 1);
    else n.step = 0;
    n.due = today(RULES.reviewIntervals[n.step]);
  }
  // Consolidée : nouvelles réussites autonomes, à distance de l'acquisition.
  if (n.state === 'acquise') {
    const later = post.filter(a => autonomous(a) && daysBetween(n.acquiredAt, a.d) >= RULES.consolidateDays);
    const distinct = new Set(later.map(a => a.item || `${a.sid}${a.ts}`)).size;
    const recent = post.slice(-RULES.acquireWindow);
    const rate = recent.length ? recent.filter(autonomous).length / recent.length : 0;
    if (distinct >= RULES.consolidateItems && rate >= RULES.acquireRate) n.state = 'consolidee';
  }
  return false;
}

// ---------- Composition d'une séance ----------
// Cible 50 % acquis / 30 % en acquisition / 20 % nouveau, souple ; au plus 1 nouveau son par séance.
// Chaque activité porte une raison (why) affichée dans l'historique du parent.
function choiceCount(total, weights) {
  const keys = Object.keys(weights);
  const raw = keys.map(k => total * weights[k]);
  const out = Object.fromEntries(keys.map((k, i) => [k, Math.floor(raw[i])]));
  let left = total - Object.values(out).reduce((a, b) => a + b, 0);
  // Les restes sont tirés au sort selon leur poids : 2 ou 3 « acquis » sur 5, en moyenne 2,5.
  const frac = keys.map((k, i) => ({ k, f: raw[i] - Math.floor(raw[i]) }));
  while (left > 0) {
    const sum = frac.reduce((a, x) => a + x.f, 0) || 1;
    let r = Math.random() * sum;
    const hit = frac.find(x => (r -= x.f) <= 0) || frac[0];
    out[hit.k]++;
    hit.f = 0;
    left--;
  }
  return out;
}

function introducedToday(p, type, planned) {
  const t = today();
  const done = Object.entries(p.notions).filter(([id, n]) => n.intro === t && notionType(id) === type).length;
  return done + planned.filter(x => x.why === 'decouverte' && notionType(x.notion) === type).length;
}

// Nouveautés autorisées, dans l'ordre de la progression (provisoire, en attendant le référentiel ChatGPT).
function newCandidates(p, planned) {
  const out = [];
  if (introducedToday(p, 'gp', planned) < RULES.maxNewGP) {
    const g = LETTERS.find(l => trackedIds(p).includes(l.id) && stateOf(p, l.id) === 'nonabordee'
      && (p.notions[l.id] || {}).diag === 'ko');
    if (g) out.push(g.id);
  }
  const others = introducedToday(p, 'syllabe', planned) + introducedToday(p, 'competence', planned);
  if (others < RULES.maxNewOther) {
    const sy = SYLLABLES.find(s => stateOf(p, s.id) === 'nonabordee' && sylUnlocked(p, s));
    if (sy) out.push(sy.id);
    else if (lectureUnlocked(p)) {
      const sk = ['lecture', 'ecriture'].find(id => stateOf(p, id) === 'nonabordee');
      if (sk) out.push(sk);
    }
  }
  // Alterner nouveaux sons et nouvelles syllabes ou compétences : la fusion commence sans attendre
  // de connaître tous les sons. On donne la priorité au type introduit le moins récemment.
  const lastIntro = pred => Object.entries(p.notions).filter(([id, n]) => n.intro && pred(id)).map(([, n]) => n.intro).sort().pop() || '';
  const isGP = id => notionType(id) === 'gp';
  return out.sort((a, b) => lastIntro(x => isGP(x) === isGP(a)).localeCompare(lastIntro(x => isGP(x) === isGP(b))));
}

function chooseAtelier(p, id, planned) {
  const list = ateliersFor(id, p);
  const n = p.notions[id];
  const already = planned.filter(x => x.notion === id).map(x => x.atelier);
  if (!n || n.state === 'nonabordee') {
    if (!already.length) return list[0];
  }
  const fresh = list.filter(a => !already.includes(a) && a !== (n && n.lastAtelier));
  const fresh2 = list.filter(a => !already.includes(a));
  return pick(fresh.length ? fresh : fresh2.length ? fresh2 : list);
}

// slots : nombre d'activités à prévoir ; done : activités déjà jouées dans la séance (re-planification).
export function buildSession(p, { slots = RULES.activitiesPerSession, done = [] } = {}) {
  const t = today();
  const planned = [];
  const all = () => [...done, ...planned];
  const used = id => all().filter(x => x.notion === id).length;

  const und = undiagnosed(p);
  if (und.length && !done.some(x => x.why === 'diagnostic')) {
    planned.push({ notion: 'diagnostic', atelier: 'son', why: 'diagnostic', targets: und.slice(0, RULES.diagnosticSize) });
  }
  const rest = slots - planned.length;
  const ids = trackedIds(p);
  const acq = ids.filter(id => isAcq(stateOf(p, id)));
  const due = acq.filter(id => (p.notions[id].due || '') <= t).sort((a, b) => (p.notions[a].due || '').localeCompare(p.notions[b].due || ''));
  const poolA = [...due, ...shuffle(acq.filter(id => !due.includes(id)))];
  const inProg = ids.filter(id => ['decouverte', 'enacquisition'].includes(stateOf(p, id)))
    .sort((a, b) => (p.notions[a].lastSeen || '').localeCompare(p.notions[b].lastSeen || ''));
  const target = choiceCount(rest, { A: RULES.mix.acquis, C: RULES.mix.encours, N: RULES.mix.nouveau });

  const take = (pool, why, k) => {
    let got = 0;
    for (let round = 0; round < RULES.maxPerNotion && got < k; round++) {
      for (const id of pool) {
        if (got >= k) break;
        if (used(id) > round || used(id) >= RULES.maxPerNotion) continue;
        planned.push({ notion: id, why });
        got++;
      }
      if (why === 'revision') break; // une révision par notion acquise suffit
    }
    return k - got;
  };
  const news = newCandidates(p, all());
  let missing = 0;
  missing += take(news, 'decouverte', target.N);
  missing += take(inProg, 'consolidation', target.C);
  missing += take(poolA, 'revision', target.A);
  // Places restantes : d'abord ce qui est en acquisition, puis les acquis, puis le nouveau.
  // On ne remplit pas artificiellement : la séance peut être plus courte au tout début.
  if (missing) missing = take(inProg, 'consolidation', missing);
  if (missing) missing = take(poolA, 'revision', missing);
  if (missing) missing = take(newCandidates(p, all()).filter(id => !planned.some(x => x.notion === id)), 'decouverte', missing);
  if (missing) take(news, 'decouverte', missing);

  // Ordre : diagnostic d'abord, puis alternance des catégories, jamais deux fois la même notion de suite.
  const head = planned.filter(x => x.why === 'diagnostic');
  const byWhy = w => planned.filter(x => x.why === w);
  const lanes = [byWhy('revision'), byWhy('decouverte'), byWhy('consolidation')];
  const body = [];
  while (lanes.some(l => l.length)) {
    for (const l of lanes) {
      if (!l.length) continue;
      const prev = body.length ? body[body.length - 1].notion : (done.length ? done[done.length - 1].notion : null);
      let i = l.findIndex(x => x.notion !== prev);
      if (i < 0) i = 0;
      body.push(l.splice(i, 1)[0]);
    }
  }
  const items = [...head, ...body];
  const acc = [...done];
  for (const it of items) {
    if (!it.atelier) it.atelier = chooseAtelier(p, it.notion, acc);
    it.review = it.why === 'revision';
    acc.push(it);
  }
  return items;
}

// ---------- Enregistrement d'une activité ----------
// answers : [{ n, item, ok, tries, aide, v }]. ok = réussi au premier essai (éventuellement avec aide).
export function recordActivity(p, item, score, answers, { countRewards = true, sid = 'x' } = {}) {
  const t = today();
  const ts = Date.now();
  const result = { success: score >= RULES.successRate, acquired: [], gadgets: [], piece: false };
  const diag = item.why === 'diagnostic';
  const recorded = answers.map(a => ({
    d: t, ts, sid, n: a.n || item.notion, a: item.atelier, item: a.item, ok: !!a.ok, tries: a.tries,
    ...(a.aide ? { aide: true } : {}), ...(a.v === 'parent' ? { v: 'parent' } : {}), ...(diag ? { diag: true } : {}),
  }));
  p.answers.push(...recorded);
  if (p.answers.length > 8000) p.answers.splice(0, p.answers.length - 8000);

  if (!diag) {
    const n = notion(p, item.notion);
    if (n.state === 'nonabordee') { n.state = 'decouverte'; n.intro = t; }
    n.lastAtelier = item.atelier;
  } else {
    for (const a of recorded) {
      const n = notion(p, a.n);
      if (n.state === 'nonabordee') n.diag = a.ok ? 'ok' : 'ko';
    }
  }
  const touched = [...new Set(recorded.map(a => a.n))];
  if (!diag && !touched.includes(item.notion)) touched.push(item.notion);
  for (const id of touched) {
    if (id === 'diagnostic') continue;
    const n = notion(p, id);
    if (n.state === 'nonabordee' && !evidence(p, id).length) continue; // échec au diagnostic : rien à évaluer
    n.lastSeen = t;
    if (evaluate(p, id, recorded)) {
      result.acquired.push(id);
      const g = awardGadget(p, id);
      if (g) result.gadgets.push(g);
    }
  }
  if (result.success && countRewards && currentEpisode(p)) {
    result.piece = true;
    p.pieces = Math.min(RULES.puzzlePieces, p.pieces + 1);
  }
  return result;
}

// ---------- Enregistrement générique (missions) ----------
// answers : [{ n, item, t, ok, aide, v, near, disc, ni, diag }] ; une entrée par objectif crédité.
// Les catégories (review_acquired, practice, new, diagnostic) sont calculées d'après l'état avant la réponse.
export function categoryOf(p, a) {
  if (a.diag) return 'diagnostic';
  const st = stateOf(p, a.n);
  if (isAcq(st)) return 'review_acquired';
  if (st === 'nonabordee') return 'new';
  return 'practice';
}
export function recordAnswers(p, answers, { sid, mech }) {
  const t = today();
  const ts = Date.now();
  const recorded = answers.map(a => {
    const r = { d: t, ts, sid, n: a.n, a: a.mech || mech, item: a.item, ok: !!a.ok, cat: categoryOf(p, a) };
    for (const k of ['t', 'aide', 'near', 'disc', 'ni', 'diag']) if (a[k]) r[k] = a[k];
    if (a.v === 'parent') r.v = 'parent';
    return r;
  });
  p.answers.push(...recorded);
  if (p.answers.length > 8000) p.answers.splice(0, p.answers.length - 8000);
  const result = { acquired: [], gadgets: [] };
  for (const id of [...new Set(recorded.map(a => a.n))]) {
    const n = notion(p, id);
    if (recorded.some(a => a.n === id && a.disc) && n.state === 'nonabordee') { n.state = 'decouverte'; n.intro = t; }
    if (n.state === 'nonabordee' && !evidence(p, id).length) continue;
    n.lastSeen = t;
    if (evaluate(p, id, recorded.filter(a => !a.disc && !a.ni))) {
      result.acquired.push(id);
      if (gadgetWorthy(id)) { const g = awardGadget(p, id); if (g) result.gadgets.push(g); }
    }
  }
  return result;
}

// Un gadget par notion acquise, jamais repris.
export function awardGadget(p, notionId) {
  if (p.gadgets.some(g => g.notion === notionId)) return null;
  const owned = new Set(p.gadgets.map(g => g.id));
  const g = GADGETS.find(x => !owned.has(x.id));
  if (!g) return null;
  p.gadgets.push({ id: g.id, notion: notionId, d: today() });
  p.equipped[g.slot] = g.id; // Milo l'enfile tout de suite
  return g;
}

// Correction manuelle par le parent.
export function setNotionState(p, id, st) {
  const n = notion(p, id);
  if (st === 'acquise') {
    setAcquired(p, id, n);
    awardGadget(p, id);
  } else if (st === 'arevoir') {
    n.state = 'enacquisition';
    n.due = null;
    n.step = 0;
  } else {
    // Remise à zéro : les anciennes réponses ne comptent plus pour cette notion.
    p.notions[id] = { state: 'nonabordee', since: Date.now() };
  }
}

export function currentEpisode(p) { return EPISODES[p.episode] || null; }
export function puzzleComplete(p) { return p.pieces >= RULES.puzzlePieces; }

export function finishEpisode(p) {
  const ep = currentEpisode(p);
  if (!ep) return;
  p.finishedEpisodes.push({ id: ep.id, d: today() });
  p.episode += 1;
  p.pieces = 0;
  p.introSeen = false;
}

// Choisit des mots pour un atelier.
export function wordsStartingWith(letterId) {
  const l = letterById(letterId);
  return l ? l.words : [];
}

// Lettres qui font le même son : jamais proposées comme piège.
const SAME_SOUND = { c: ['k', 'q'], k: ['c', 'q'], q: ['c', 'k'], i: ['y'], y: ['i'] };

export function distractorLetters(letterId, count) {
  const banned = new Set([letterId, 'ch', ...(SAME_SOUND[letterId] || [])]);
  const look = (LOOKALIKES[letterId] || []).filter(x => letterById(x) && !banned.has(x));
  const rest = shuffle(LETTERS.map(l => l.id).filter(id => !banned.has(id) && !look.includes(id)));
  return [...shuffle(look), ...rest].slice(0, count);
}

export function distractorWords(letterId, count) {
  // Éviter les mots qui commencent par le même son (c/k/q, i/y...)
  const sounds = new Set([letterId, ...(SAME_SOUND[letterId] || [])]);
  const pool = LETTERS.filter(l => !sounds.has(l.id)).flatMap(l => l.words);
  return shuffle(pool).slice(0, count);
}

export function countableWords() {
  return Object.keys(WORDS).filter(w => WORDS[w].countable);
}

export { ATELIERS };
