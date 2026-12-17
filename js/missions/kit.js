// Outils communs aux fiches de mission : état des sons, prérequis, choix des items.
import { stateOf } from '../engine.js';

const isAcq = st => st === 'acquise' || st === 'consolidee';
const relevant = gp => [`GP_DEC.${gp}`, `GP_ENC.${gp}`, `initial_map.${gp}`];

// Réponses évaluées qui renseignent sur un son (sans découverte, sans « pas compris », sans modèle récent).
function soundAnswers(p, gp) {
  const ids = new Set(relevant(gp));
  return p.answers.filter(a => ids.has(a.n) && !a.disc && !a.ni && !a.near);
}

export function taught(p, id) { return !!(p.taught && p.taught[id]); }
export function markTaught(p, id, sid) {
  if (!p.taught) p.taught = {};
  if (!p.taught[id]) p.taught[id] = { d: new Date().toISOString().slice(0, 10), sid };
}

// « Semble connu » : sert à choisir un parcours guidé, jamais à déclarer la notion acquise.
export function seemsKnown(p, gp) {
  if (relevant(gp).slice(0, 2).some(id => isAcq(stateOf(p, id)))) return true;
  const ans = soundAnswers(p, gp);
  const last = ans[ans.length - 1];
  return !!(last && last.ok && !last.aide);
}

// Jamais observé ni enseigné : à vérifier par le micro-diagnostic.
export function unknownSound(p, gp) {
  return !taught(p, gp) && !p.answers.some(a => relevant(gp).includes(a.n) && !a.disc && !a.ni);
}

// Prérequis fonctionnel « prêt » (fiche M01, section 2) : son enseigné ou connu, et confirmé par au moins
// une réponse juste, autonome, sans modèle récent (pas dans la séance où il a été enseigné).
export function ready(p, gp) {
  const t = p.taught && p.taught[gp];
  const diagOk = p.answers.some(a => a.n === `GP_DEC.${gp}` && a.diag && a.ok && !a.aide);
  if (!t && !diagOk && !seemsKnown(p, gp)) return false;
  return soundAnswers(p, gp).some(a => a.ok && !a.aide && (a.diag || !t || a.sid !== t.sid));
}

// Dernière utilisation d'un item (pour faire tourner les items d'une banque).
export function lastUsed(p, itemId) {
  for (let i = p.answers.length - 1; i >= 0; i--) if (p.answers[i].item === itemId) return p.answers[i].ts || 1;
  return 0;
}
export function lastResult(p, itemPrefix) {
  for (let i = p.answers.length - 1; i >= 0; i--) {
    const a = p.answers[i];
    if (a.item && a.item.startsWith(itemPrefix) && !a.disc) return a.ok;
  }
  return null;
}
// Les n items les moins récemment utilisés (au hasard entre ex aequo).
export function leastRecent(p, items, n, key = x => x.id) {
  return items.map(x => ({ x, u: lastUsed(p, key(x)), r: Math.random() }))
    .sort((a, b) => a.u - b.u || a.r - b.r).slice(0, n).map(o => o.x);
}
export function countUses(p, itemPrefix) {
  return new Set(p.answers.filter(a => a.item && a.item.startsWith(itemPrefix)).map(a => a.sid)).size;
}
export const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
