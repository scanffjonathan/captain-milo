// Missions disponibles, dans l'ordre. Une mission correspond à un épisode (un puzzle de 12 pièces).
import m01 from './m01.js';

export const MISSIONS = [m01];

// Mission en cours ; une fois toutes finies, la dernière est rejouée en révision (sans pièces).
export function currentMission(p) {
  return MISSIONS.find(m => m.episode === p.episode) || MISSIONS[MISSIONS.length - 1];
}
