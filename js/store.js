// Stockage local (sur la tablette) + sauvegarde / restauration par fichier.
import { allNotionIds } from './content.js';

const KEY = 'captain-milo-v1';
const VERSION = 2;

function newProfile(id, name, level = 'lecture') {
  return {
    id,
    name,
    level,              // 'lecture' ou 'lettres'
    notions: {},        // id -> { state, intro, lastSeen, acquiredAt, acquiredTs, due, step, diag, since, relapses }
    answers: [],        // { d, ts, sid, n, a, item, ok, tries, aide?, v?, diag? }
    sessions: [],       // { d, sid, start, end, activities: [{ n, a, score, why }] }
    declared: level === 'lecture' ? { reconnaissanceLettres: true } : {}, // déclaré par le parent, non observé
    episode: 0,         // index de l'épisode en cours
    introSeen: false,
    pieces: 0,          // pièces du puzzle en cours
    finishedEpisodes: [],
    gadgets: [],        // { id, notion, d }
    equipped: {},       // slot -> gadget id
  };
}

function defaultState() {
  return {
    version: VERSION,
    profiles: [newProfile('p1', 'Enfant 1', 'lecture'), newProfile('p2', 'Enfant 2', 'lettres')],
    current: null,
    muted: false,
    lastExport: null,
    ratings: [],        // avis du parent sur les exercices
  };
}

let state = null;

export function load() {
  try {
    const raw = localStorage.getItem(KEY);
    state = raw ? migrate(JSON.parse(raw)) : defaultState();
  } catch (e) {
    console.error('Lecture du stockage impossible', e);
    state = defaultState();
  }
  return state;
}

function migrate(s) {
  if (!s || !Array.isArray(s.profiles)) return defaultState();
  const base = defaultState();
  const out = { ...base, ...s };
  out.profiles = s.profiles.map((p, i) => ({ ...newProfile(p.id || `p${i + 1}`, p.name || `Enfant ${i + 1}`, i === 0 ? 'lecture' : 'lettres'), ...p }));
  if ((s.version || 1) < 2) out.profiles.forEach(migrateV2);
  out.version = VERSION;
  return out;
}

// V1 -> V2 (cahier des charges pédagogique) : 5 états, preuves datées, sons à diagnostiquer au niveau lecture.
const LETTER_IDS = new Set(['a', 'i', 'o', 'u', 'e', 'é', 'm', 'l', 's', 'f', 'r', 'n', 'v', 'ch', 'j', 'z', 'p', 't', 'b', 'd', 'c', 'g', 'h', 'k', 'q', 'w', 'x', 'y']);
function migrateV2(p) {
  const now = Date.now();
  const t = new Date().toISOString().slice(0, 10);
  const notions = {};
  for (const [id, n] of Object.entries(p.notions || {})) {
    // Niveau lecture : les sons des lettres n'avaient jamais été vérifiés, ils passent au diagnostic.
    if (p.level === 'lecture' && LETTER_IDS.has(id)) continue;
    const m = { lastSeen: n.lastSeen || null, lastAtelier: n.lastAtelier };
    if (n.state === 'encours') m.state = 'enacquisition';
    else if (n.state === 'arevoir') { m.state = 'enacquisition'; m.relapses = 1; }
    else if (n.state === 'acquise') Object.assign(m, { state: 'acquise', acquiredAt: t, acquiredTs: now, step: 0, due: n.due || t, lastReview: null });
    else continue;
    notions[id] = m;
  }
  p.notions = notions;
  p.answers = (p.answers || []).map(a => ({ ...a, sid: a.sid || `v1-${a.d}`, ts: a.ts || 0 }));
  p.sessions = (p.sessions || []).map(se => ({ ...se, activities: (se.activities || []).map(a => ({ ...a, why: a.why || (a.review ? 'revision' : 'v1') })) }));
  p.declared = p.level === 'lecture' ? { reconnaissanceLettres: true } : {};
}

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Écriture du stockage impossible', e);
    alert('Attention : la sauvegarde sur la tablette a échoué. Exportez un fichier de sauvegarde depuis l\u2019écran parent.');
  }
}

export function get() { return state; }

export function profile() {
  return state.profiles.find(p => p.id === state.current) || null;
}

export function notion(p, id) {
  if (!p.notions[id]) p.notions[id] = { state: 'nonabordee', lastSeen: null, due: null, step: 0 };
  return p.notions[id];
}

// Demande au navigateur de ne pas effacer les données en cas de manque de place.
export async function requestPersistence() {
  try {
    if (navigator.storage && navigator.storage.persist) {
      const already = await navigator.storage.persisted();
      return already || await navigator.storage.persist();
    }
  } catch (e) { /* ignore */ }
  return false;
}

export async function isPersisted() {
  try { return navigator.storage && navigator.storage.persisted ? await navigator.storage.persisted() : false; }
  catch (e) { return false; }
}

export function exportFile() {
  const data = JSON.stringify(state, null, 1);
  const blob = new Blob([data], { type: 'application/json' });
  const a = document.createElement('a');
  const d = new Date().toISOString().slice(0, 10);
  a.href = URL.createObjectURL(blob);
  a.download = `captain-milo-sauvegarde-${d}.json`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  state.lastExport = new Date().toISOString();
  save();
}

export function importText(text) {
  const parsed = JSON.parse(text);
  if (!parsed || !Array.isArray(parsed.profiles)) throw new Error('Fichier non reconnu');
  state = migrate(parsed);
  state.current = null;
  save();
  return state;
}

export function resetProfile(id) {
  const i = state.profiles.findIndex(p => p.id === id);
  if (i >= 0) {
    state.profiles[i] = newProfile(id, state.profiles[i].name, state.profiles[i].level);
    save();
  }
}

export { allNotionIds };
