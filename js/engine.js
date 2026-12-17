// Moteur : composition des séances, suivi des notions, révisions espacées, récompenses.
import { LETTERS, SKILLS, WORDS, ATELIERS, GADGETS, RULES, EPISODES, LOOKALIKES, SYLLABLES, READ_WORDS, letterById, sylById, positionsFor, ALL_READ } from './content.js';
import { notion } from './store.js';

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
export function ateliersFor(notionId) {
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

function seen(p, id) {
  const n = p.notions[id];
  return n && n.state !== 'jamais';
}

// Notions nouvelles travaillées en ce moment : les premières non acquises de la progression.
export function focusNotions(p) {
  const out = [];
  for (const l of LETTERS) {
    const st = (p.notions[l.id] || {}).state || 'jamais';
    if (st === 'jamais' || st === 'encours') out.push(l.id);
    if (out.length >= RULES.focusSize) break;
  }
  return out;
}

// Au niveau « lecture », toutes les lettres sont considérées comme acquises.
const stateOf = (p, id) => (p.level === 'lecture' && letterById(id) ? 'acquise' : (p.notions[id] || {}).state || 'jamais');
const isNew = (p, id) => ['jamais', 'encours'].includes(stateOf(p, id));

// Syllabes : débloquées quand la consonne a été vue et qu'au moins 3 voyelles ont été vues.
export function sylUnlocked(p, sy) {
  const vowelsSeen = ['a', 'i', 'o', 'u', 'é'].filter(v => stateOf(p, v) !== 'jamais').length;
  return stateOf(p, sy.cons) !== 'jamais' && vowelsSeen >= 3;
}
export function sylItemsFor(p, sy) {
  const ok = sy.items.filter(it => stateOf(p, it.vowel) !== 'jamais');
  return ok.length >= 2 ? ok : sy.items;
}
export function sylFocus(p) {
  return SYLLABLES.filter(sy => sylUnlocked(p, sy) && isNew(p, sy.id)).slice(0, 2).map(sy => sy.id);
}

// Mots lisibles : toutes leurs lettres ont été vues.
export function readableWords(p) {
  return Object.keys(ALL_READ).filter(w => ALL_READ[w].g.every(l => stateOf(p, l) !== 'jamais'));
}
export function lectureUnlocked(p) { return readableWords(p).length >= 4; }

function allTracked(p) {
  const letters = p && p.level === 'lecture' ? [] : LETTERS.map(l => l.id);
  return [...letters, ...SYLLABLES.map(s => s.id), ...SKILLS.map(s => s.id).filter(id => id !== 'syllabes')];
}

function reviewCandidates(p, exclude) {
  const t = today();
  const ids = allTracked(p).filter(id => !exclude.includes(id));
  const due = ids.filter(id => {
    const n = p.notions[id];
    if (!n) return false;
    return n.state === 'arevoir' || (n.state === 'acquise' && n.due && n.due <= t);
  }).sort((a, b) => {
    const na = p.notions[a], nb = p.notions[b];
    if (na.state !== nb.state) return na.state === 'arevoir' ? -1 : 1;
    return (na.due || '').localeCompare(nb.due || '');
  });
  // Sinon : tirage au hasard parmi les notions déjà vues.
  const others = shuffle(ids.filter(id => seen(p, id) && !due.includes(id)));
  return { due, others };
}

function chooseAtelier(p, notionId, usedInSession) {
  const list = ateliersFor(notionId);
  const n = p.notions[notionId];
  if (!n || n.state === 'jamais') {
    if (!usedInSession.some(x => x.notion === notionId)) return list[0];
  }
  const already = usedInSession.filter(x => x.notion === notionId).map(x => x.atelier);
  const fresh = list.filter(a => !already.includes(a) && a !== (n && n.lastAtelier));
  return pick(fresh.length ? fresh : list);
}

function dueSkill(p, id) {
  const n = p.notions[id];
  return !n || n.state === 'jamais' || n.state === 'encours' || n.state === 'arevoir'
    || (n.state === 'acquise' && n.due && n.due <= today());
}

// Compose une séance : ~70 % de nouveau (lettres, syllabes, mots), ~30 % de révisions.
export function buildSession(p) {
  const total = RULES.activitiesPerSession;
  const letters = p.level === 'lecture' ? [] : focusNotions(p);
  const syls = sylFocus(p);
  const lecture = lectureUnlocked(p) && dueSkill(p, 'lecture');
  const ecriture = lectureUnlocked(p) && dueSkill(p, 'ecriture');
  // Compter les syllabes : oral de maternelle, retiré des séances (conservé pour l'enfant 2).
  const count = false;
  const newIds = [...letters, ...syls, 'syllabes', 'lecture', 'ecriture'];

  const { due, others } = reviewCandidates(p, newIds);
  let nbReview = Math.min(Math.round(total * RULES.reviewShare), due.length + others.length);
  if (due.length === 0 && nbReview > 1) nbReview = 1;
  const reviews = [...due, ...others].slice(0, nbReview);

  // Le nouveau, à tour de rôle : syllabes en priorité, puis mots, lettres, comptage.
  const lanes = [];
  if (syls.length) lanes.push({ ids: syls, max: p.level === 'lecture' ? 3 : 2 });
  if (lecture) lanes.push({ ids: ['lecture'], max: 1 });
  if (ecriture) lanes.push({ ids: ['ecriture'], max: 1 });
  if (letters.length) lanes.push({ ids: letters, max: 3 });
  if (count) lanes.push({ ids: ['syllabes'], max: 1 });
  const news = [];
  const used = lanes.map(() => 0);
  const slots = total - reviews.length;
  let guard = 0;
  while (news.length < slots && lanes.length && guard++ < 50) {
    let added = false;
    lanes.forEach((lane, i) => {
      if (news.length < slots && used[i] < lane.max) {
        news.push(lane.ids[used[i] % lane.ids.length]);
        used[i]++;
        added = true;
      }
    });
    if (!added) break;
  }
  // Encore de la place : on complète avec les syllabes ou les lettres en cours.
  const filler = [...syls, ...letters];
  for (let i = 0; news.length < slots && filler.length && i < 10; i++) news.push(filler[i % filler.length]);
  // S'il reste de la place (tout est presque acquis) : plus de révisions.
  const extra = [...due, ...others].slice(nbReview, nbReview + (slots - news.length));

  const queue = [];
  const nq = [...news], rq = [...reviews, ...extra];
  while (nq.length || rq.length) {
    if (nq.length) queue.push({ notion: nq.shift(), review: false });
    if (nq.length) queue.push({ notion: nq.shift(), review: false });
    if (rq.length) queue.push({ notion: rq.shift(), review: true });
  }
  const items = [];
  for (const q of queue.slice(0, total)) {
    const st = stateOf(p, q.notion);
    if (st === 'acquise' || st === 'arevoir') q.review = true;
    q.atelier = chooseAtelier(p, q.notion, items);
    items.push(q);
  }
  return items;
}

// Enregistre le résultat d'une activité et met à jour la notion.
export function recordActivity(p, item, score, answers, { countRewards = true } = {}) {
  const t = today();
  const n = notion(p, item.notion);
  const success = score >= RULES.successRate;
  const result = { success, acquired: false, gadget: null, piece: false, lostToReview: false };

  for (const a of answers) p.answers.push({ d: t, n: a.n || item.notion, a: item.atelier, ok: a.ok, tries: a.tries });
  if (p.answers.length > 5000) p.answers.splice(0, p.answers.length - 5000);

  n.lastSeen = t;
  n.lastAtelier = item.atelier;
  if (n.state === 'jamais') n.state = 'encours';

  if (n.state === 'encours') {
    if (success) n.wins.push(t);
    if (score === 1) n.wins.push(t); // sans aucune erreur : compte double, pour ne pas s'attarder sur ce qui est déjà su
    const days = new Set(n.wins).size;
    if (n.wins.length >= RULES.acquireSuccesses && days >= RULES.acquireDistinctDays) {
      setAcquired(n);
      result.acquired = true;
    }
  } else if (n.state === 'acquise') {
    if (success) {
      n.step = Math.min(n.step + 1, RULES.reviewIntervals.length - 1);
      n.due = today(RULES.reviewIntervals[n.step]);
    } else {
      n.state = 'arevoir';
      n.due = t;
      result.lostToReview = true;
    }
  } else if (n.state === 'arevoir') {
    if (success) setAcquired(n);
    else n.due = today(1);
  }

  if (result.acquired) result.gadget = awardGadget(p, item.notion);
  if (success && countRewards && currentEpisode(p)) {
    result.piece = true;
    p.pieces = Math.min(RULES.puzzlePieces, p.pieces + 1);
  }
  return result;
}

function setAcquired(n) {
  n.state = 'acquise';
  n.step = 0;
  n.due = today(RULES.reviewIntervals[0]);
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
    setAcquired(n);
    awardGadget(p, id);
  } else if (st === 'arevoir') {
    n.state = 'arevoir';
    n.due = today();
  } else if (st === 'encours') {
    n.state = 'encours';
    n.wins = [];
  } else {
    n.state = 'jamais';
    n.wins = [];
    n.due = null;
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
