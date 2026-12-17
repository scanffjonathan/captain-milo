// Écrans de l'application.
import * as store from './store.js';
import * as sound from './sound.js';
import { LETTERS, SKILLS, GADGETS, EPISODES, ATELIERS, RULES, notionLabel } from './content.js';
import { buildSession, recordActivity, currentEpisode, puzzleComplete, finishEpisode, setNotionState, ateliersFor, today } from './engine.js';
import { runActivity } from './ateliers.js';
import { miloSVG, gadgetIconSVG, sceneSVG } from './art.js';

const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const STATE_LABEL = { jamais: 'Jamais vue', encours: 'En cours', acquise: 'Acquise', arevoir: 'À revoir' };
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
          <button class="puzzle-btn">${puzzleSVG(p)}</button>
          <div class="pieces-count">${p.pieces} / ${RULES.puzzlePieces} pièces</div>`
          : `<h2>Toutes les missions sont réussies !</h2><p class="soon">La prochaine mission arrive bientôt.</p>`}
        <button class="btn big go">Mission du jour</button>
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
  sound.stopMusic();
  session = { items: buildSession(p), index: 0, results: [], startPieces: p.pieces, startGadgets: p.gadgets.length };
  p.sessions.push({ d: today(), activities: [] });
  persist();
  nextActivity();
}

function nextActivity() {
  const p = P();
  if (!session || session.index >= session.items.length) return screenRewards();
  const item = session.items[session.index];
  runActivity(app, item, {
    index: session.index,
    total: session.items.length,
    onQuit: () => screenRewards(),
    onDone: (score, answers) => {
      const res = recordActivity(p, item, score, answers);
      session.results.push({ item, score, res });
      p.sessions[p.sessions.length - 1].activities.push({ n: item.notion, a: item.atelier, score: Math.round(score * 100), review: item.review });
      persist();
      session.index++;
      screenBetween(score >= RULES.successRate);
    },
  });
}

// Petit écran entre deux activités (sans révéler la récompense, gardée pour la fin).
function screenBetween(ok) {
  const p = P();
  const last = session.index >= session.items.length;
  app.innerHTML = `<div class="screen between">
    ${miloSVG(p.equipped, 'milo fly')}
    <h2>${ok ? 'Super travail !' : 'Bien essayé !'}</h2>
    <button class="btn big go">${last ? 'Voir mes récompenses' : 'Activité suivante'}</button>
  </div>`;
  if (ok) sound.success();
  app.querySelector('.go').onclick = () => nextActivity();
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
        ${ep ? puzzleSVG(p, { highlight: newPieces }) : ''}
        <p>${newPieces > 0 ? `${newPieces} nouvelle${newPieces > 1 ? 's' : ''} pièce${newPieces > 1 ? 's' : ''} !` : 'Pas de nouvelle pièce cette fois : on réessaie demain !'}</p>
      </div>
      ${newGadgets.length ? `<div class="rw-gadgets"><h2>Nouveau gadget !</h2>
        <div class="gadget-row">${newGadgets.map(g => `<div class="gadget-card new">${gadgetIconSVG(g.id)}<span>${esc(g.label)}</span></div>`).join('')}</div>
        ${miloSVG(p.equipped, 'milo small')}</div>` : ''}
    </div>
    <button class="btn big go">${ep && puzzleComplete(p) ? 'Mission accomplie !' : 'Retour à l\u2019accueil'}</button>
  </div>`;
  if (newGadgets.length) setTimeout(() => sound.gadget(), 2200);
  app.querySelector('.go').onclick = () => {
    if (ep && puzzleComplete(p)) screenVictory();
    else screenHome();
  };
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
      ${currentEpisode(p) ? `<div class="puzzle-big">${puzzleSVG(p)}<p>${esc(currentEpisode(p).title)} : ${p.pieces} / 12</p></div>` : ''}
      ${done.length ? `<div class="gallery">${done.map(e => `<div>${puzzleSVG(p, { episode: e, pieces: 12 })}<p>${esc(e.title)}</p></div>`).join('')}</div>` : ''}
    </div>
  </div>`;
  app.querySelector('.back').onclick = () => screenHome();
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
  const tabs = { notions: 'Notions', historique: 'Historique', exercices: 'Relancer un exercice', reglages: 'Profils et sauvegarde' };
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

function parentBody(p, persisted) {
  if (parentTab === 'notions') {
    const rows = [...LETTERS.map(l => l.id), ...SKILLS.map(x => x.id)].map(id => {
      const n = p.notions[id] || { state: 'jamais', wins: [] };
      const ans = p.answers.filter(a => a.n === id);
      const rate = ans.length ? Math.round(100 * ans.filter(a => a.ok).length / ans.length) : null;
      return `<tr class="st-${n.state}">
        <td class="nl">${esc(notionLabel(id))}</td>
        <td><span class="pill ${n.state}">${STATE_LABEL[n.state]}</span></td>
        <td>${n.state === 'encours' ? `${n.wins.length} / ${RULES.acquireSuccesses} réussites` : n.due && n.state !== 'jamais' ? `révision le ${n.due.split('-').reverse().join('/')}` : ''}</td>
        <td>${rate === null ? '' : `${rate} % (${ans.length} rép.)`}</td>
        <td class="actions">
          <button class="btn-small set" data-id="${id}" data-st="acquise">Acquise</button>
          <button class="btn-small set" data-id="${id}" data-st="arevoir">À revoir</button>
          <button class="btn-small set" data-id="${id}" data-st="jamais">Remettre à zéro</button>
        </td></tr>`;
    }).join('');
    return `<p class="help">Une notion est acquise après ${RULES.acquireSuccesses} activités réussies (80 % ou plus) sur au moins ${RULES.acquireDistinctDays} jours. Vous pouvez corriger l\u2019état à la main. Marquer « Acquise » donne le gadget.</p>
      <table class="notions"><thead><tr><th>Notion</th><th>État</th><th>Suivi</th><th>Bonnes réponses du premier coup</th><th>Corriger</th></tr></thead><tbody>${rows}</tbody></table>`;
  }
  if (parentTab === 'historique') {
    if (!p.sessions.length) return '<p class="help">Aucune séance pour l\u2019instant.</p>';
    return `<table class="history"><thead><tr><th>Date</th><th>Activités</th></tr></thead><tbody>
      ${[...p.sessions].reverse().slice(0, 60).map(se => `<tr><td>${se.d.split('-').reverse().join('/')}</td><td>${se.activities.length ? se.activities.map(a => `<span class="hist-act ${a.score >= 80 ? 'ok' : 'ko'}">${esc(notionLabel(a.n))} · ${esc(ATELIERS[a.a].label)} · ${a.score} %${a.review ? ' · révision' : ''}</span>`).join('') : '<i>interrompue</i>'}</td></tr>`).join('')}
    </tbody></table>`;
  }
  if (parentTab === 'exercices') {
    const seen = [...LETTERS.map(l => l.id), ...SKILLS.map(x => x.id)].filter(id => p.notions[id] && p.notions[id].state !== 'jamais');
    return `<p class="help">Relancez n\u2019importe quel exercice déjà vu. Le résultat compte pour le suivi, mais ne donne pas de pièce de puzzle.</p>
      ${seen.length ? `<div class="replay-grid">${seen.map(id => `<div class="replay-row"><b>${esc(notionLabel(id))}</b>${ateliersFor(id).map(a => `<button class="btn-small replay" data-id="${id}" data-a="${a}">${esc(ATELIERS[a].label)}</button>`).join('')}</div>`).join('')}</div>` : '<p class="help">Aucun exercice vu pour l\u2019instant.</p>'}`;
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
      ${store.get().profiles.map(x => `<div class="profile-edit"><input type="text" value="${esc(x.name)}" data-id="${x.id}" maxlength="20"><button class="btn-small rename" data-id="${x.id}">Renommer</button><button class="btn-small danger reset" data-id="${x.id}">Effacer les progrès</button></div>`).join('')}
    </section>
    <section><h3>Installer sur la tablette</h3>
      <p>Dans Chrome : menu (trois points) puis « Ajouter à l\u2019écran d\u2019accueil » ou « Installer l\u2019application ». L\u2019appli s\u2019ouvre ensuite en plein écran et fonctionne sans Internet.</p>
    </section>
  </div>`;
}

function bindParent(p) {
  app.querySelectorAll('.set').forEach(b => b.onclick = () => {
    setNotionState(p, b.dataset.id, b.dataset.st);
    persist();
    screenParent();
  });
  app.querySelectorAll('.replay').forEach(b => b.onclick = () => {
    const item = { notion: b.dataset.id, atelier: b.dataset.a, review: true };
    runActivity(app, item, {
      onQuit: () => screenParent(),
      onDone: (score, answers) => {
        recordActivity(p, item, score, answers, { countRewards: false });
        persist();
        alertBox(`Résultat : ${Math.round(score * 100)} %`, () => screenParent());
      },
    });
  });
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
