// Écrans de l'application.
import * as store from './store.js';
import * as sound from './sound.js';
import { GADGETS, EPISODES, ATELIERS, RULES, LEVELS, STATES, notionLabel, allNotionIds, letterById } from './content.js';
import { buildSession, recordActivity, currentEpisode, puzzleComplete, finishEpisode, setNotionState, ateliersFor, today, shuffle, trackedIds, stateOf, acquisitionStatus, undiagnosed } from './engine.js';
import { runActivity } from './ateliers.js';
import { runStep } from './mechanics.js';
import { currentMission } from './missions/index.js';
import { recordAnswers } from './engine.js';
import { objectiveLabel, dashboardObjectives, COMPETENCES, competenceOf } from './referentiel.js';
import { miloSVG, gadgetIconSVG, sceneSVG } from './art.js';

const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const MECH_LABEL = { oral_graph_sound: 'Son de la lettre', discovery: 'Découverte', sound_hunt: 'Chasse au son', initial_letter: 'Lettre mystère', sound_to_graph: 'Son → lettre', syllable_train: 'Train des syllabes', image_sort: 'Tri des batteries', slots: 'Emplacements', text_choice: 'Code secret', oral: 'Réponse orale' };
const atelierLabel = a => (ATELIERS[a] ? ATELIERS[a].label : MECH_LABEL[a] || a);
const WHY_LABEL = { revision: 'révision d\u2019un acquis', consolidation: 'en acquisition', decouverte: 'nouveauté', diagnostic: 'diagnostic des sons', v1: '', replay: 'relancé par le parent', mission: '' };
const fmtDate = d => d.split('-').reverse().join('/');
const PIECE_ORDER = [5, 0, 10, 3, 8, 1, 11, 6, 2, 9, 4, 7];

let session = null; // { items, index, results: [] }

function P() { return store.profile(); }
function persist() { store.save(); }

function muteButton() {
  const m = store.get().muted;
  return `<button class="btn-small mute" aria-label="Son">${m ? 'Son coupé' : 'Son'}</button>`;
}
function bindMute() {
  const b = app.querySelector('.mute');
  if (!b) return;
  b.onclick = () => {
    const s = store.get();
    s.muted = !s.muted;
    sound.setMuted(s.muted);
    persist();
    b.textContent = s.muted ? 'Son coupé' : 'Son';
    if (!s.muted) sound.startMusic();
  };
}

// ---------- Puzzle ----------
const PW = 450, PH = 300, CW = PW / 4, CH = PH / 3; // puzzle au format 3:2, 4 x 3 pièces
function puzzleSVG(p, { highlight = 0, episode = null, pieces = null } = {}) {
  const ep = episode || currentEpisode(p);
  if (!ep) return '';
  const have = pieces === null ? p.pieces : pieces;
  const img = ep.puzzleImage
    ? `<image href="${esc(ep.puzzleImage)}" x="0" y="0" width="${PW}" height="${PH}" preserveAspectRatio="xMidYMid slice"/>`
    : sceneSVG(ep.scene).replace(/^<svg[^>]*>/, `<svg x="0" y="0" width="${PW}" height="${PH}" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">`);
  let covers = '';
  const shown = new Set(PIECE_ORDER.slice(0, have));
  const fresh = new Set(PIECE_ORDER.slice(Math.max(0, have - highlight), have));
  for (let i = 0; i < 12; i++) {
    const x = (i % 4) * CW, y = Math.floor(i / 4) * CH;
    if (!shown.has(i)) covers += `<rect x="${x}" y="${y}" width="${CW}" height="${CH}" fill="#d7dce8"/><text x="${x + CW / 2}" y="${y + 66}" text-anchor="middle" font-size="50" fill="#b3bbcc" font-family="Andika, sans-serif">?</text>`;
    else if (fresh.has(i)) covers += `<rect class="reveal" style="animation-delay:${0.6 * [...fresh].indexOf(i)}s" x="${x}" y="${y}" width="${CW}" height="${CH}" fill="#d7dce8"/>`;
  }
  let grid = '';
  for (let i = 1; i < 4; i++) grid += `<line x1="${i * CW}" y1="0" x2="${i * CW}" y2="${PH}"/>`;
  for (let i = 1; i < 3; i++) grid += `<line x1="0" y1="${i * CH}" x2="${PW}" y2="${i * CH}"/>`;
  return `<svg class="puzzle" viewBox="0 0 ${PW} ${PH}" xmlns="http://www.w3.org/2000/svg">${img}${covers}<g stroke="#fff" stroke-width="3">${grid}</g><rect x="1.5" y="1.5" width="${PW - 3}" height="${PH - 3}" fill="none" stroke="#2b2b2b" stroke-width="3" rx="6"/></svg>`;
}

function puzzleImageInner(ep) {
  return ep.puzzleImage
    ? `<image href="${esc(ep.puzzleImage)}" x="0" y="0" width="${PW}" height="${PH}" preserveAspectRatio="xMidYMid slice"/>`
    : sceneSVG(ep.scene).replace(/^<svg[^>]*>/, `<svg x="0" y="0" width="${PW}" height="${PH}" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">`);
}

// Une pièce du puzzle (case i, de 0 à 11).
function tileSVG(ep, i) {
  const x = (i % 4) * CW, y = Math.floor(i / 4) * CH;
  return `<svg class="tile-img" viewBox="${x} ${y} ${CW} ${CH}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">${puzzleImageInner(ep)}<rect x="${x + 1}" y="${y + 1}" width="${CW - 2}" height="${CH - 2}" fill="none" stroke="#fff" stroke-width="3"/></svg>`;
}

// Boîte à pièces : les pièces gagnées, pas encore assemblées.
function piecesBoxHTML(p, highlight = 0) {
  const ep = currentEpisode(p);
  if (!ep) return '';
  const rot = [-6, 4, -3, 7, -5, 3, 6, -4, 2, -7, 5, -2];
  let html = '';
  for (let k = 0; k < 12; k++) {
    const i = PIECE_ORDER[k];
    if (k < p.pieces) {
      const isNew = k >= p.pieces - highlight;
      html += `<div class="box-tile ${isNew ? 'new' : ''}" style="--r:${rot[k]}deg;${isNew ? `animation-delay:${0.5 * (k - (p.pieces - highlight))}s` : ''}">${tileSVG(ep, i)}</div>`;
    } else {
      html += `<div class="box-tile empty">?</div>`;
    }
  }
  return `<div class="pieces-box">${html}</div>`;
}

// ---------- Choix du profil ----------
function screenProfiles() {
  sound.stopMusic();
  const s = store.get();
  app.innerHTML = `<div class="screen profiles">
    <div class="profiles-title">${miloSVG({}, 'milo small')}<h1>Captain Milo</h1></div>
    <div class="profile-list">
      ${s.profiles.map(p => `<button class="profile-btn" data-id="${p.id}">${miloSVG(p.equipped, 'milo tiny')}<span>${esc(p.name)}</span></button>`).join('')}
    </div>
    <button class="btn-small parent-link">Espace parent</button>
  </div>`;
  app.querySelectorAll('.profile-btn').forEach(b => b.onclick = () => {
    sound.unlock();
    s.current = b.dataset.id;
    persist();
    screenHome();
  });
  app.querySelector('.parent-link').onclick = () => screenParent();
}

// ---------- Accueil : centre des récompenses ----------
function screenHome() {
  const p = P();
  if (!p) return screenProfiles();
  const ep = currentEpisode(p);
  if (!store.get().muted) sound.startMusic();
  app.innerHTML = `<div class="screen home">
    <div class="topbar">
      <button class="btn-small back">Changer d'enfant</button>
      <span class="who">${esc(p.name)}</span>
      <span class="spacer"></span>
      ${muteButton()}
      <button class="btn-small parent-link">Espace parent</button>
    </div>
    <div class="home-main">
      <div class="home-milo">${miloSVG(p.equipped, 'milo')}
        <button class="btn-secondary armoire-btn">Armoire à gadgets <b>${p.gadgets.length}</b></button>
      </div>
      <div class="home-right">
        ${ep ? `<h2>Mission : ${esc(ep.title)}</h2>
          <button class="puzzle-btn">${piecesBoxHTML(p)}</button>
          <div class="pieces-count">${p.pieces} / ${RULES.puzzlePieces} pièces</div>`
          : `<h2>Toutes les missions sont réussies !</h2><p class="soon">La prochaine mission arrive bientôt.</p>`}
        <button class="btn big go">${ep && puzzleComplete(p) ? 'Assemble le puzzle !' : 'Mission du jour'}</button>
      </div>
    </div>
  </div>`;
  bindMute();
  app.querySelector('.back').onclick = () => { store.get().current = null; persist(); screenProfiles(); };
  app.querySelector('.parent-link').onclick = () => screenParent();
  app.querySelector('.armoire-btn').onclick = () => screenArmoire();
  const pb = app.querySelector('.puzzle-btn');
  if (pb) pb.onclick = () => screenPuzzles();
  app.querySelector('.go').onclick = () => {
    sound.unlock();
    if (ep && puzzleComplete(p)) return screenAssemble();
    if (ep && !p.introSeen) return screenIntro(() => startSession());
    startSession();
  };
}

// ---------- Introduction d'épisode ----------
function screenIntro(next) {
  const p = P();
  const ep = currentEpisode(p);
  sound.stopMusic();
  app.innerHTML = `<div class="screen intro">
    <div class="intro-pic">${sceneSVG(ep.scene + '-intro')}</div>
    <div class="intro-text">
      <div class="consigne"><span class="tag">Parent</span> Lis l'histoire à voix haute.</div>
      <h2>${esc(ep.title)}</h2>
      ${ep.intro.map(t => `<p>${esc(t)}</p>`).join('')}
      <button class="btn big go">C'est parti !</button>
    </div>
  </div>`;
  app.querySelector('.go').onclick = () => { p.introSeen = true; persist(); sound.success(); next(); };
}

// ---------- Séance ----------
function startSession() {
  const p = P();
  if (p.level === 'lecture') return startMissionSession();
  sound.stopMusic();
  const sid = `s${Date.now()}`;
  session = { sid, items: buildSession(p), index: 0, results: [], startPieces: p.pieces, startGadgets: p.gadgets.length };
  p.sessions.push({ d: today(), sid, start: Date.now(), end: Date.now(), activities: [] });
  persist();
  nextActivity();
}

function nextActivity() {
  const p = P();
  if (!session || session.index >= session.items.length) return screenRewards();
  const item = session.items[session.index];
  runActivity(app, item, {
    profile: p,
    onRate: saveRating,
    index: session.index,
    total: session.items.length,
    onQuit: () => screenRewards(),
    onDone: (score, answers) => {
      const res = recordActivity(p, item, score, answers, { sid: session.sid });
      session.results.push({ item, score, res });
      const se = p.sessions[p.sessions.length - 1];
      se.activities.push({ n: item.notion, a: item.atelier, score: Math.round(score * 100), why: item.why });
      se.end = Date.now();
      session.index++;
      // Après le diagnostic, on prévoit la suite de la séance avec les sons qu'on vient de découvrir.
      if (item.why === 'diagnostic') {
        const done = session.items.slice(0, session.index);
        session.items = [...done, ...buildSession(p, { slots: RULES.activitiesPerSession, done })];
      }
      persist();
      screenBetween(score >= RULES.successRate);
    },
  });
}

// ---------- Séance de mission (niveau lecture) ----------
// Le moteur de la mission choisit un défi à la fois selon ce que l'enfant sait déjà (prérequis, nouveautés).
function startMissionSession() {
  const p = P();
  sound.stopMusic();
  const mission = currentMission(p);
  const sid = `s${Date.now()}`;
  session = { sid, mission, ctx: { sid, done: [], shown: new Set() }, index: 0, results: [], startPieces: p.pieces, startGadgets: p.gadgets.length };
  p.sessions.push({ d: today(), sid, mission: mission.id, start: Date.now(), end: Date.now(), activities: [] });
  persist();
  nextMissionStep();
}

// Transforme les résultats d'un défi en réponses enregistrées (une par objectif crédité).
function stepAnswers(step, results) {
  const out = [];
  step.items.forEach((it, i) => {
    const r = results[i] || { ni: true };
    if (r.parts) {
      for (const part of r.parts) for (const o of part.objectives) out.push({ n: o.n, t: o.t, item: part.item_id, ok: part.ok, mech: it.mech });
      return;
    }
    if (r.disc && r.demoDone === false) return; // démonstration non faite : rien n'est enseigné
    for (const o of it.objectives || []) {
      out.push({ n: o.n, t: o.t, item: it.item_id, ok: !!r.ok, aide: r.aide, ni: r.ni, disc: r.disc, near: it.near, diag: it.diag, v: r.v, mech: it.mech });
    }
  });
  return out;
}

// Défi réussi : au moins 80 % de réponses justes parmi les réponses évaluées. Un défi sans réponse
// évaluée (découverte, démonstration, diagnostic) rapporte sa pièce quand il est terminé.
function stepScore(step, results) {
  const evals = [];
  step.items.forEach((it, i) => {
    const r = results[i];
    if (!r || r.disc || r.ni || it.diag) return;
    if (r.parts) r.parts.forEach(x => evals.push(x.ok)); else evals.push(!!r.ok);
  });
  return evals.length ? evals.filter(Boolean).length / evals.length : 1;
}

function nextMissionStep() {
  const p = P();
  const step = session.mission.nextStep(p, session.ctx);
  if (!step) return screenRewards();
  runStep(app, step, {
    index: step.defi.num - 1,
    total: session.mission.defis.length,
    onRate: saveRating,
    onQuit: () => screenRewards(),
    onDone: results => {
      const answers = stepAnswers(step, results);
      if (step.onResult) step.onResult(results);
      recordAnswers(p, answers, { sid: session.sid });
      const score = stepScore(step, results);
      const ok = score >= RULES.successRate;
      if (ok && currentEpisode(p)) p.pieces = Math.min(RULES.puzzlePieces, p.pieces + 1);
      const se = p.sessions[p.sessions.length - 1];
      se.activities.push({ n: step.defi.id, defi: step.defi.title, a: [...new Set(step.items.map(it => it.mech))].join('+'), score: Math.round(score * 100), why: step.items.some(it => it.diag) ? 'diagnostic' : step.items.some(it => it.mech === 'discovery') ? 'decouverte' : 'mission' });
      se.end = Date.now();
      session.index++;
      persist();
      screenBetween(ok, () => nextMissionStep());
    },
  });
}

// Petit écran entre deux activités (sans révéler la récompense, gardée pour la fin).
function screenBetween(ok, next = () => nextActivity()) {
  const p = P();
  const last = session.items ? session.index >= session.items.length : false;
  app.innerHTML = `<div class="screen between">
    ${miloSVG(p.equipped, 'milo fly')}
    <h2>${ok ? 'Super travail !' : 'Bien essayé !'}</h2>
    <button class="btn big go">${last ? 'Voir mes récompenses' : 'Activité suivante'}</button>
  </div>`;
  if (ok) sound.success();
  app.querySelector('.go').onclick = () => next();
}

// ---------- Récompenses de fin de séance ----------
function screenRewards() {
  const p = P();
  const s = session || { results: [], startPieces: p.pieces, startGadgets: p.gadgets.length };
  const newPieces = p.pieces - s.startPieces;
  const newGadgets = p.gadgets.slice(s.startGadgets).map(g => GADGETS.find(x => x.id === g.id)).filter(Boolean);
  const ep = currentEpisode(p);
  session = null;
  if (!store.get().muted) setTimeout(() => sound.fanfare(), 200);
  app.innerHTML = `<div class="screen rewards">
    <h1>Récompenses</h1>
    <div class="rewards-main">
      <div class="rw-puzzle">
        ${ep ? piecesBoxHTML(p, newPieces) : ''}
        <p>${newPieces > 0 ? `${newPieces} nouvelle${newPieces > 1 ? 's' : ''} pièce${newPieces > 1 ? 's' : ''} !` : 'Pas de nouvelle pièce cette fois : on réessaie demain !'}</p>
      </div>
      ${newGadgets.length ? `<div class="rw-gadgets"><h2>Nouveau gadget !</h2>
        <div class="gadget-row">${newGadgets.map(g => `<div class="gadget-card new">${gadgetIconSVG(g.id)}<span>${esc(g.label)}</span></div>`).join('')}</div>
        ${miloSVG(p.equipped, 'milo small')}</div>` : ''}
    </div>
    <button class="btn big go">${ep && puzzleComplete(p) ? 'Assemble le puzzle !' : 'Retour à l\u2019accueil'}</button>
  </div>`;
  if (newGadgets.length) setTimeout(() => sound.gadget(), 2200);
  app.querySelector('.go').onclick = () => {
    if (ep && puzzleComplete(p)) screenAssemble();
    else screenHome();
  };
}

// ---------- Assemblage du puzzle (glisser-déposer) ----------
function screenAssemble() {
  const p = P();
  const ep = currentEpisode(p);
  sound.stopMusic();
  const order = shuffle([...Array(12).keys()]);
  app.innerHTML = `<div class="screen assemble">
    <div class="consigne"><span class="tag">Parent</span> Il fait glisser chaque pièce à sa place dans le cadre. Une pièce bien placée se fixe.</div>
    <div class="assemble-area">
      <div class="board">
        <svg class="ghost" viewBox="0 0 ${PW} ${PH}" preserveAspectRatio="none">${puzzleImageInner(ep)}</svg>
        ${[...Array(12).keys()].map(i => `<div class="cell" data-i="${i}"></div>`).join('')}
      </div>
      <div class="tray">${order.map(() => '<div class="slot"></div>').join('')}</div>
      ${order.map((i, k) => `<div class="piece" data-i="${i}" data-k="${k}">${tileSVG(ep, i)}</div>`).join('')}
    </div>
  </div>`;
  const area = app.querySelector('.assemble-area');
  const board = app.querySelector('.board');
  const slots = [...app.querySelectorAll('.slot')];
  const cells = [...app.querySelectorAll('.cell')];
  const pieces = [...app.querySelectorAll('.piece')];
  let placed = 0;

  function rel(el) {
    const a = area.getBoundingClientRect(), r = el.getBoundingClientRect();
    return { left: r.left - a.left, top: r.top - a.top, width: r.width, height: r.height };
  }
  function moveTo(piece, el, animate) {
    const r = rel(el);
    piece.style.transition = animate ? 'left 0.25s, top 0.25s' : 'none';
    Object.assign(piece.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
  }
  function layout() {
    pieces.forEach(pc => moveTo(pc, pc.classList.contains('placed') ? cells[pc.dataset.i] : slots[pc.dataset.k], false));
  }
  layout();
  window.addEventListener('resize', layout, { once: true });

  pieces.forEach(pc => {
    pc.addEventListener('pointerdown', e => {
      if (pc.classList.contains('placed')) return;
      e.preventDefault();
      pc.setPointerCapture(e.pointerId);
      const start = rel(pc);
      const a = area.getBoundingClientRect();
      const dx = e.clientX - a.left - start.left, dy = e.clientY - a.top - start.top;
      // Pendant le glissement, la pièce prend la taille d'une case du cadre.
      const c = rel(cells[0]);
      pc.style.transition = 'width 0.15s, height 0.15s';
      pc.style.width = c.width + 'px';
      pc.style.height = c.height + 'px';
      pc.classList.add('dragging');
      const kx = c.width / start.width, ky = c.height / start.height;
      const move = ev => {
        pc.style.left = (ev.clientX - a.left - dx * kx) + 'px';
        pc.style.top = (ev.clientY - a.top - dy * ky) + 'px';
      };
      const up = ev => {
        pc.removeEventListener('pointermove', move);
        pc.removeEventListener('pointerup', up);
        pc.removeEventListener('pointercancel', up);
        pc.classList.remove('dragging');
        // Case visée = celle sous le centre de la pièce
        const r = pc.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const target = cells.find(cell => {
          const b = cell.getBoundingClientRect();
          return cx >= b.left && cx <= b.right && cy >= b.top && cy <= b.bottom;
        });
        if (target && target.dataset.i === pc.dataset.i) {
          pc.classList.add('placed');
          moveTo(pc, target, true);
          sound.success();
          placed++;
          if (placed === 12) finish();
        } else {
          if (target) sound.tap();
          moveTo(pc, slots[pc.dataset.k], true);
        }
      };
      pc.addEventListener('pointermove', move);
      pc.addEventListener('pointerup', up);
      pc.addEventListener('pointercancel', up);
    });
  });

  function finish() {
    board.classList.add('complete');
    setTimeout(() => screenVictory(), 1400);
  }
}

function screenVictory() {
  const p = P();
  const ep = currentEpisode(p);
  sound.fanfare();
  app.innerHTML = `<div class="screen victory">
    <div class="victory-pic">${puzzleSVG(p)}</div>
    <div class="victory-text">
      <div class="consigne"><span class="tag">Parent</span> Lis à voix haute.</div>
      <h1>Mission accomplie !</h1>
      <p>${esc(ep.victory)}</p>
      <button class="btn big go">Continuer</button>
    </div>
  </div>`;
  app.querySelector('.go').onclick = () => { finishEpisode(p); persist(); screenHome(); };
}

// ---------- Armoire à gadgets ----------
function screenArmoire() {
  const p = P();
  const owned = new Set(p.gadgets.map(g => g.id));
  app.innerHTML = `<div class="screen armoire">
    <div class="topbar"><button class="btn-small back">Retour</button><h2>Armoire à gadgets</h2><span class="spacer"></span><span>${p.gadgets.length} / ${GADGETS.length}</span></div>
    <div class="armoire-main">
      <div class="armoire-milo">${miloSVG(p.equipped, 'milo')}</div>
      <div class="gadget-grid">
        ${GADGETS.map(g => owned.has(g.id)
          ? `<button class="gadget-card ${p.equipped[g.slot] === g.id ? 'worn' : ''}" data-id="${g.id}">${gadgetIconSVG(g.id)}<span>${esc(g.label)}</span></button>`
          : `<div class="gadget-card locked"><span class="lock">?</span></div>`).join('')}
      </div>
    </div>
  </div>`;
  app.querySelector('.back').onclick = () => screenHome();
  app.querySelectorAll('.gadget-card[data-id]').forEach(b => b.onclick = () => {
    const g = GADGETS.find(x => x.id === b.dataset.id);
    if (p.equipped[g.slot] === g.id) delete p.equipped[g.slot];
    else p.equipped[g.slot] = g.id;
    sound.tap();
    persist();
    screenArmoire();
  });
}

// ---------- Puzzles ----------
function screenPuzzles() {
  const p = P();
  const done = p.finishedEpisodes.map(f => EPISODES.find(e => e.id === f.id)).filter(Boolean);
  app.innerHTML = `<div class="screen puzzles">
    <div class="topbar"><button class="btn-small back">Retour</button><h2>Mes puzzles</h2></div>
    <div class="puzzles-main">
      ${currentEpisode(p) ? `<div class="puzzle-big">${piecesBoxHTML(p)}<p>${esc(currentEpisode(p).title)} : ${p.pieces} / 12 pièces</p></div>` : ''}
      ${done.length ? `<div class="gallery">${done.map(e => `<div>${puzzleSVG(p, { episode: e, pieces: 12 })}<p>${esc(e.title)}</p></div>`).join('')}</div>` : ''}
    </div>
  </div>`;
  app.querySelector('.back').onclick = () => screenHome();
}

// ---------- Avis du parent sur les exercices ----------
function saveRating(r) {
  const s = store.get();
  if (!s.ratings) s.ratings = [];
  const i = s.ratings.findIndex(x => x.id === r.id);
  if (r.v === null) { if (i >= 0) s.ratings.splice(i, 1); }
  else {
    const entry = { ...r, d: today(), profile: P() ? P().name : '' };
    if (i >= 0) s.ratings[i] = entry; else s.ratings.push(entry);
  }
  persist();
}

const RATE_LABEL = { bien: 'Bien', moyen: 'Moyen', pasbien: 'Pas bien' };
function ratingsText() {
  const rs = store.get().ratings || [];
  const lines = rs.map(r => `${r.d} | ${RATE_LABEL[r.v]} | ${atelierLabel(r.atelier)} | ${r.defi ? r.notion + ' ' + r.defi : notionLabel(r.notion)} | question ${r.q} : ${r.detail}`);
  return `Avis Captain Milo (${rs.length})\n` + lines.join('\n');
}

// ---------- Espace parent ----------
let parentTab = 'notions';
let parentProfileId = null;

async function screenParent() {
  sound.stopMusic();
  const s = store.get();
  if (!parentProfileId || !s.profiles.some(p => p.id === parentProfileId)) parentProfileId = s.current || s.profiles[0].id;
  const p = s.profiles.find(x => x.id === parentProfileId);
  const persisted = await store.isPersisted();
  const tabs = { notions: 'Notions', historique: 'Historique', exercices: 'Relancer un exercice', avis: 'Mes avis', reglages: 'Profils et sauvegarde' };
  app.innerHTML = `<div class="screen parent">
    <div class="topbar">
      <button class="btn-small back">Retour</button><h2>Espace parent</h2><span class="spacer"></span>
      <select class="profile-select">${s.profiles.map(x => `<option value="${x.id}" ${x.id === p.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select>
    </div>
    <div class="tabs">${Object.entries(tabs).map(([k, v]) => `<button class="tab ${k === parentTab ? 'on' : ''}" data-tab="${k}">${v}</button>`).join('')}</div>
    <div class="parent-body">${parentBody(p, persisted)}</div>
  </div>`;
  app.querySelector('.back').onclick = () => (s.current ? screenHome() : screenProfiles());
  app.querySelector('.profile-select').onchange = e => { parentProfileId = e.target.value; screenParent(); };
  app.querySelectorAll('.tab').forEach(b => b.onclick = () => { parentTab = b.dataset.tab; screenParent(); });
  bindParent(p);
}

function exportAge() {
  const le = store.get().lastExport;
  if (!le) return null;
  return Math.floor((Date.now() - new Date(le).getTime()) / 86400000);
}

// Tableau des objectifs du référentiel (vue initiale) : états, preuves, déclaré / observé.
function missionNotionsHTML(p) {
  const ids = [...new Set([...dashboardObjectives(), ...Object.keys(p.notions).filter(id => id.includes('.') && !/^syl\./.test(id))])];
  const groups = {};
  for (const id of ids) (groups[competenceOf(id)] = groups[competenceOf(id)] || []).push(id);
  const row = id => {
    const n = p.notions[id] || {};
    const st = stateOf(p, id);
    let suivi = '';
    if (st === 'decouverte' || st === 'enacquisition') {
      const a = acquisitionStatus(p, id);
      suivi = `${a.items}/${RULES.acquireMinItems} preuves · ${a.sessions}/${RULES.acquireMinSessions} jours · ${a.items ? Math.round(a.rate * 100) + ' % réussi seul' : '—'}${a.needTargets ? ` · ${a.targets}/${a.needTargets} cibles différentes` : ''}`;
    } else if ((st === 'acquise' || st === 'consolidee') && n.due) suivi = `révision le ${fmtDate(n.due)}`;
    else if (st === 'nonabordee' && !p.answers.some(x => x.n === id)) suivi = 'non évaluée';
    return `<tr><td class="nl">${esc(objectiveLabel(id))}</td><td><span class="pill ${st}">${STATES[st]}</span></td><td>${suivi}</td>
      <td class="actions"><button class="btn-small set" data-id="${id}" data-st="acquise">Acquise</button><button class="btn-small set" data-id="${id}" data-st="arevoir">À revoir</button><button class="btn-small set" data-id="${id}" data-st="zero">Remettre à zéro</button></td></tr>`;
  };
  const taughtList = Object.keys(p.taught || {}).map(objectiveLabelShort).join(', ');
  return `${p.declared && p.declared.reconnaissanceLettres ? '<p class="declared">Reconnaissance des lettres : <b>déclarée par le parent</b>, non observée dans l\u2019appli (elle ne compte pas dans les pourcentages).</p>' : ''}
    <p class="help">Enseigné en découverte : ${taughtList || 'rien pour l\u2019instant'}. Acquis = au moins ${RULES.acquireMinItems} réponses sur ${RULES.acquireMinSessions} jours, ${Math.round(RULES.acquireRate * 100)} % réussies seul du premier coup sur les ${RULES.acquireWindow} dernières ; les réponses données juste après un modèle ne comptent pas. Une découverte n\u2019est jamais notée.</p>
    <table class="notions"><thead><tr><th>Objectif</th><th>État</th><th>Suivi</th><th>Corriger</th></tr></thead><tbody>
    ${Object.entries(groups).map(([c, list]) => `<tr class="group"><td colspan="4">${esc(COMPETENCES[c] || c)}</td></tr>${list.map(row).join('')}`).join('')}
    </tbody></table>`;
}
function objectiveLabelShort(id) { return /^gp\./.test(id) ? objectiveLabel(`GP_DEC.${id}`).split(' → ')[0] : objectiveLabel(id); }

function parentBody(p, persisted) {
  if (parentTab === 'notions' && p.level === 'lecture') return missionNotionsHTML(p);
  if (parentTab === 'notions') {
    const ids = trackedIds(p);
    const und = new Set(undiagnosed(p));
    const rows = ids.map(id => {
      const n = p.notions[id] || {};
      const st = stateOf(p, id);
      let suivi = '';
      if (st === 'decouverte' || st === 'enacquisition') {
        const a = acquisitionStatus(p, id);
        suivi = `${a.items}/${RULES.acquireMinItems} preuves · ${a.sessions}/${RULES.acquireMinSessions} jours · ${a.items ? Math.round(a.rate * 100) + ' % réussi seul' : '—'}${a.needAteliers > 1 ? ` · ${a.ateliers}/${a.needAteliers} types d\u2019exercice` : ''}`;
      } else if ((st === 'acquise' || st === 'consolidee') && n.due) suivi = `révision le ${fmtDate(n.due)}`;
      else if (und.has(id)) suivi = 'son à vérifier (diagnostic)';
      else if (n.diag === 'ko') suivi = 'pas reconnu au diagnostic : à enseigner';
      return `<tr>
        <td class="nl">${esc(notionLabel(id))}</td>
        <td><span class="pill ${st}">${STATES[st]}</span></td>
        <td>${suivi}</td>
        <td class="actions">
          <button class="btn-small set" data-id="${id}" data-st="acquise">Acquise</button>
          <button class="btn-small set" data-id="${id}" data-st="arevoir">À revoir</button>
          <button class="btn-small set" data-id="${id}" data-st="zero">Remettre à zéro</button>
        </td></tr>`;
    }).join('');
    return `${p.declared && p.declared.reconnaissanceLettres ? '<p class="declared">Reconnaissance des lettres : <b>déclarée par le parent</b> (non observée dans l\u2019appli). Les sons des lettres sont vérifiés par de courts diagnostics.</p>' : ''}
      <p class="help">Une notion est acquise après au moins ${RULES.acquireMinItems} réponses sur des exemples différents, sur ${RULES.acquireMinSessions} jours différents, avec au moins ${Math.round(RULES.acquireRate * 100)} % de réussite du premier coup et sans aide sur les ${RULES.acquireWindow} dernières, dans plusieurs types d\u2019exercice. Elle devient consolidée après de nouvelles réussites au moins ${RULES.consolidateDays} jours plus tard. Révisions à J+${RULES.reviewIntervals.join(', J+')}. Vous pouvez corriger l\u2019état à la main ; « Acquise » donne le gadget.</p>
      <table class="notions"><thead><tr><th>Notion</th><th>État</th><th>Suivi</th><th>Corriger</th></tr></thead><tbody>${rows}</tbody></table>`;
  }
  if (parentTab === 'historique') {
    if (!p.sessions.length) return '<p class="help">Aucune séance pour l\u2019instant.</p>';
    return `<table class="history"><thead><tr><th>Date</th><th>Activités</th></tr></thead><tbody>
      ${[...p.sessions].reverse().slice(0, 60).map(se => `<tr><td>${fmtDate(se.d)}${se.start && se.end > se.start ? `<br><span class="why">${Math.max(1, Math.round((se.end - se.start) / 60000))} min</span>` : ''}</td><td>${se.activities.length ? se.activities.map(a => `<span class="hist-act ${a.score >= 80 ? 'ok' : 'ko'}">${esc(a.defi || notionLabel(a.n))} · ${esc(a.a.split('+').map(atelierLabel).join(', '))} · ${a.score} %${WHY_LABEL[a.why || (a.review ? 'revision' : 'v1')] ? ` · <span class="why">${WHY_LABEL[a.why || (a.review ? 'revision' : 'v1')]}</span>` : ''}</span>`).join('') : '<i>interrompue</i>'}</td></tr>`).join('')}
    </tbody></table>`;
  }
  if (parentTab === 'exercices' && p.level === 'lecture') {
    const m = currentMission(p);
    return `<p class="help">Relancez un défi de la mission « ${esc(m.title)} ». Le contenu s\u2019adapte à ce qu\u2019il sait. Le résultat compte pour le suivi, mais ne donne pas de pièce de puzzle.</p>
      <div class="replay-grid">${m.defis.map(d => `<div class="replay-row"><b>${d.num}. ${esc(d.title)}</b><button class="btn-small replay-defi" data-id="${d.id}">Lancer</button></div>`).join('')}</div>`;
  }
  if (parentTab === 'exercices') {
    const seen = trackedIds(p).filter(id => stateOf(p, id) !== 'nonabordee');
    return `<p class="help">Relancez n\u2019importe quel exercice déjà vu. Le résultat compte pour le suivi, mais ne donne pas de pièce de puzzle.</p>
      ${seen.length ? `<div class="replay-grid">${seen.map(id => `<div class="replay-row"><b>${esc(notionLabel(id))}</b>${ateliersFor(id).map(a => `<button class="btn-small replay" data-id="${id}" data-a="${a}">${esc(ATELIERS[a].label)}</button>`).join('')}</div>`).join('')}</div>` : '<p class="help">Aucun exercice vu pour l\u2019instant.</p>'}`;
  }
  if (parentTab === 'avis') {
    const rs = [...(store.get().ratings || [])].reverse();
    return `<p class="help">Les bonshommes en haut de chaque exercice servent à noter l\u2019exercice (pas l\u2019enfant). Copiez la liste et collez-la dans la conversation avec Claude pour qu\u2019il corrige ce qui ne va pas.</p>
      <p><button class="btn copy-avis">Copier pour Claude</button> <button class="btn-small danger clear-avis">Effacer les avis</button> <span class="copied"></span></p>
      ${rs.length ? `<table class="history"><thead><tr><th>Date</th><th>Avis</th><th>Atelier</th><th>Notion</th><th>Question</th></tr></thead><tbody>
        ${rs.map(r => `<tr><td>${r.d.split('-').reverse().join('/')}</td><td><span class="pill ${r.v === 'bien' ? 'acquise' : r.v === 'moyen' ? 'arevoir' : 'ko'}">${RATE_LABEL[r.v]}</span></td><td>${esc(atelierLabel(r.atelier))}</td><td>${esc(r.defi || notionLabel(r.notion))}</td><td>${r.q} : ${esc(r.detail)}</td></tr>`).join('')}
      </tbody></table>` : '<p class="help">Aucun avis pour l\u2019instant.</p>'}`;
  }
  // réglages
  const age = exportAge();
  return `<div class="settings">
    <section><h3>Sauvegarde</h3>
      <p class="${age === null || age > 14 ? 'warn' : ''}">${age === null ? 'Aucune sauvegarde exportée pour l\u2019instant.' : `Dernière sauvegarde exportée il y a ${age} jour${age > 1 ? 's' : ''}.`} Pensez à exporter un fichier tous les 15 jours environ, et à le garder hors de la tablette (mail, cloud).</p>
      <p>Stockage protégé contre l\u2019effacement automatique : <b>${persisted ? 'oui' : 'non'}</b>${persisted ? '' : ' (installez le site sur l\u2019écran d\u2019accueil pour le protéger)'}.</p>
      <button class="btn export">Exporter une sauvegarde</button>
      <label class="btn-secondary import">Restaurer une sauvegarde<input type="file" accept="application/json,.json" hidden></label>
    </section>
    <section><h3>Profils</h3>
      ${store.get().profiles.map(x => `<div class="profile-edit"><input type="text" value="${esc(x.name)}" data-id="${x.id}" maxlength="20"><button class="btn-small rename" data-id="${x.id}">Renommer</button>
        <select class="level-select" data-id="${x.id}">${Object.entries(LEVELS).map(([k, v]) => `<option value="${k}" ${x.level === k ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select>
        <button class="btn-small danger reset" data-id="${x.id}">Effacer les progrès</button></div>`).join('')}
      <p class="help">Niveau « Apprentissage de la lecture » : la reconnaissance des lettres est déclarée sue ; l\u2019enfant joue les missions conçues avec ChatGPT (mission 01 : A, M et la fusion « ma »), qui s\u2019adaptent aux sons qu\u2019il connaît. Niveau « Découverte des lettres » : sons des lettres un par un, premier son des mots, position du son.</p>
    </section>
    <section><h3>Installer sur la tablette</h3>
      <p>Dans Chrome : menu (trois points) puis « Ajouter à l\u2019écran d\u2019accueil » ou « Installer l\u2019application ». L\u2019appli s\u2019ouvre ensuite en plein écran et fonctionne sans Internet.</p>
    </section>
  </div>`;
}

function bindParent(p) {
  app.querySelectorAll('.replay-defi').forEach(b => b.onclick = () => {
    const m = currentMission(p);
    const sid = `r${Date.now()}`;
    const step = m.stepFor(p, { sid, done: [], shown: new Set(), trainDemo: false }, b.dataset.id);
    if (!step) return alertBox('Ce défi n\u2019est pas encore disponible : ses prérequis ne sont pas remplis.', () => screenParent());
    runStep(app, step, {
      onRate: saveRating,
      onQuit: () => screenParent(),
      onDone: results => {
        if (step.onResult) step.onResult(results);
        recordAnswers(p, stepAnswers(step, results), { sid });
        persist();
        alertBox(`Résultat : ${Math.round(stepScore(step, results) * 100)} %`, () => screenParent());
      },
    });
  });
  app.querySelectorAll('.set').forEach(b => b.onclick = () => {
    setNotionState(p, b.dataset.id, b.dataset.st);
    persist();
    screenParent();
  });
  app.querySelectorAll('.replay').forEach(b => b.onclick = () => {
    const item = { notion: b.dataset.id, atelier: b.dataset.a, why: 'replay' };
    runActivity(app, item, {
      profile: p,
      onRate: saveRating,
      onQuit: () => screenParent(),
      onDone: (score, answers) => {
        recordActivity(p, item, score, answers, { countRewards: false, sid: `r${Date.now()}` });
        persist();
        alertBox(`Résultat : ${Math.round(score * 100)} %`, () => screenParent());
      },
    });
  });
  const cp = app.querySelector('.copy-avis');
  if (cp) cp.onclick = async () => {
    const text = ratingsText();
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
      ta.remove();
    }
    app.querySelector('.copied').textContent = ok ? 'Copié ! Collez-le dans la conversation.' : 'Copie impossible : faites une capture d\u2019écran de la liste.';
  };
  const cl = app.querySelector('.clear-avis');
  if (cl) cl.onclick = () => {
    if (!confirm('Effacer tous les avis ?')) return;
    store.get().ratings = [];
    persist();
    screenParent();
  };
  const ex = app.querySelector('.export');
  if (ex) ex.onclick = () => { store.exportFile(); screenParent(); };
  const imp = app.querySelector('.import input');
  if (imp) imp.onchange = async () => {
    const f = imp.files[0];
    if (!f) return;
    try {
      const text = await f.text();
      if (!confirm('Remplacer toutes les données actuelles par cette sauvegarde ?')) return;
      store.importText(text);
      sound.setMuted(store.get().muted);
      alertBox('Sauvegarde restaurée.', () => screenProfiles());
    } catch (e) {
      alertBox('Ce fichier n\u2019est pas une sauvegarde Captain Milo valide.', () => screenParent());
    }
  };
  app.querySelectorAll('.rename').forEach(b => b.onclick = () => {
    const input = app.querySelector(`input[data-id="${b.dataset.id}"]`);
    const x = store.get().profiles.find(pp => pp.id === b.dataset.id);
    x.name = input.value.trim() || x.name;
    persist();
    screenParent();
  });
  app.querySelectorAll('.level-select').forEach(sel => sel.onchange = () => {
    const x = store.get().profiles.find(pp => pp.id === sel.dataset.id);
    x.level = sel.value;
    x.declared = x.level === 'lecture' ? { reconnaissanceLettres: true } : {};
    persist();
    screenParent();
  });
  app.querySelectorAll('.reset').forEach(b => b.onclick = () => {
    if (!confirm('Effacer définitivement tous les progrès de ce profil ?')) return;
    store.resetProfile(b.dataset.id);
    screenParent();
  });
}

function alertBox(msg, then) {
  app.innerHTML = `<div class="screen between"><h2>${esc(msg)}</h2><button class="btn big go">OK</button></div>`;
  app.querySelector('.go').onclick = then;
}

// ---------- Démarrage ----------
export function start() {
  store.load();
  sound.setMuted(store.get().muted);
  store.requestPersistence();
  if (store.profile()) screenHome(); else screenProfiles();
}

// Pour les tests
export const _screens = { screenHome, screenParent, screenArmoire, screenRewards, screenProfiles };
