// Sons générés par le code (aucun fichier audio). Pas de voix, pas de son négatif.
let ctx = null;
let muted = false;
let musicTimer = null;

function ac() {
  if (!ctx) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    ctx = new C();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function setMuted(m) {
  muted = m;
  if (m) stopMusic();
}
export function isMuted() { return muted; }

function note(freq, start, dur, { type = 'sine', vol = 0.18 } = {}) {
  const c = ac();
  if (!c || muted) return;
  const t0 = c.currentTime + start;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(vol, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  o.connect(g).connect(c.destination);
  o.start(t0);
  o.stop(t0 + dur + 0.05);
}

const N = { C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880, B5: 987.77, C6: 1046.5, E6: 1318.5, G6: 1568,
  C4: 261.63, E4: 329.63, G4: 392, A4: 440, F4: 349.23, D4: 293.66, B4: 493.88 };

export function tap() { note(N.A5, 0, 0.08, { type: 'triangle', vol: 0.08 }); }

export function success() {
  note(N.C5, 0, 0.18, { type: 'triangle' });
  note(N.E5, 0.09, 0.18, { type: 'triangle' });
  note(N.G5, 0.18, 0.3, { type: 'triangle' });
}

export function piece() {
  [N.G5, N.C6, N.E6, N.G6].forEach((f, i) => note(f, i * 0.08, 0.25, { type: 'sine', vol: 0.15 }));
}

export function gadget() {
  [N.C5, N.G5, N.C6, N.G5, N.C6, N.E6].forEach((f, i) => note(f, i * 0.1, 0.3, { type: 'square', vol: 0.06 }));
}

export function fanfare() {
  const seq = [[N.G4, 0, 0.15], [N.C5, 0.15, 0.15], [N.E5, 0.3, 0.15], [N.G5, 0.45, 0.4], [N.E5, 0.9, 0.15], [N.G5, 1.05, 0.7]];
  seq.forEach(([f, s, d]) => { note(f, s, d, { type: 'square', vol: 0.07 }); note(f / 2, s, d, { type: 'triangle', vol: 0.1 }); });
}

// Petite musique douce en boucle (accueil et récompenses).
export function startMusic() {
  if (muted || musicTimer) return;
  const melody = [N.C5, N.E5, N.G5, N.E5, N.F5, N.A5, N.G5, N.E5, N.D5, N.F5, N.E5, N.C5, N.D5, N.G4, N.C5, null];
  const bass = [N.C4, N.F4, N.D4, N.G4];
  let i = 0;
  const step = () => {
    const f = melody[i % melody.length];
    if (f) note(f, 0, 0.35, { type: 'sine', vol: 0.05 });
    if (i % 4 === 0) note(bass[(i / 4) % bass.length], 0, 1.2, { type: 'triangle', vol: 0.05 });
    i++;
  };
  step();
  musicTimer = setInterval(step, 380);
}

export function stopMusic() {
  if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
}

// Débloque l'audio au premier toucher (exigence des navigateurs).
export function unlock() { ac(); }
