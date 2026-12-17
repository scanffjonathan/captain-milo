// Mini-jeux réutilisables des missions. Chaque mécanique affiche un item et renvoie son résultat ;
// le contenu (lettres, sons, images, mots) vient toujours de la fiche de mission.
//
// Item commun : { mech, consigne, answerNote?, objectives: [{ n, t }], item_id, near?, diag?, ...champs propres }
// Résultat : { ok, aide?, ni?, disc? } ou, pour le tri, { parts: [{ ok, objectives, item_id }] }.
import { wordSVG } from './art.js';
import { FACES } from './ateliers.js';
import * as sound from './sound.js';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const ICON_OK = '<svg class="mark" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#2f9e44"/><path d="M11,21 L18,28 L30,13" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ICON_KO = '<svg class="mark" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#e03131"/><path d="M13,13 L27,27 M27,13 L13,27" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>';

// Mot complet avec son premier graphème mis en évidence (gras + souligné). state : 'ok' | 'ko' | 'neutral'.
export function wordHTML(label, first, state = 'neutral') {
  const n = first ? first.length : 1;
  return `<span class="fw ${state}"><b class="init">${esc(label.slice(0, n))}</b>${esc(label.slice(n))}</span>`;
}
const card = (txt, cls = '') => `<span class="letter ${cls}">${esc(txt)}</span>`;

// ---------- Glisser ou toucher-toucher ----------
// Toucher un objet le sélectionne, toucher une destination l'y dépose ; on peut aussi le faire glisser.
function dragOrTap(root, { itemSel, targetSel, onDrop }) {
  let selected = null;
  const select = el => {
    root.querySelectorAll(itemSel).forEach(x => x.classList.toggle('sel', x === el));
    selected = el;
  };
  root.querySelectorAll(itemSel).forEach(el => {
    el.addEventListener('pointerdown', e => {
      if (el.classList.contains('locked')) return;
      const start = { x: e.clientX, y: e.clientY };
      let ghost = null;
      const move = ev => {
        if (!ghost && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) > 12) {
          ghost = el.cloneNode(true);
          ghost.classList.add('ghost');
          const r = el.getBoundingClientRect();
          ghost.style.width = r.width + 'px';
          ghost.style.height = r.height + 'px';
          document.body.appendChild(ghost);
          el.classList.add('dragging');
        }
        if (ghost) {
          ghost.style.left = ev.clientX - ghost.offsetWidth / 2 + 'px';
          ghost.style.top = ev.clientY - ghost.offsetHeight / 2 + 'px';
        }
      };
      const up = ev => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        if (ghost) {
          ghost.remove();
          el.classList.remove('dragging');
          const under = document.elementFromPoint(ev.clientX, ev.clientY);
          const target = under && under.closest(targetSel);
          if (target && root.contains(target)) { select(null); onDrop(el, target); }
        } else {
          select(selected === el ? null : el);
        }
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
    });
  });
  root.querySelectorAll(targetSel).forEach(t => t.addEventListener('click', e => {
    if (e.target.closest(itemSel)) return; // un toucher sur un objet le sélectionne, ce n'est pas un dépôt
    if (selected) { const el = selected; select(null); onDrop(el, t); }
  }));
}

// ---------- Déroulement d'un défi ----------
export function runStep(root, step, { onDone, onQuit, onRate, index, total }) {
  const items = step.items;
  const results = [];
  let ii = 0;
  let rating = null;
  const stepRateId = `${step.defi.id}-${Date.now().toString(36)}`;

  const rateHandler = e => {
    const b = e.target.closest('.face');
    if (!b || !root.contains(b)) return;
    rating = rating === b.dataset.v ? null : b.dataset.v;
    root.querySelectorAll('.face').forEach(f => f.classList.toggle('on', f.dataset.v === rating));
    const it = items[Math.min(ii, items.length - 1)];
    if (onRate) onRate({ id: stepRateId, v: rating, atelier: it.mech, notion: step.defi.id, defi: step.defi.title, q: ii + 1, detail: it.item_id });
  };
  root.addEventListener('click', rateHandler);

  function frame(it, body) {
    const dots = items.map((_, i) => {
      const r = results[i];
      const cls = i < ii ? (r.disc || r.ni ? 'neutral' : r.ok ? 'ok' : 'ko') : i === ii ? 'cur' : '';
      return `<span class="dot ${cls}"></span>`;
    }).join('');
    root.innerHTML = `<div class="activity mission-act">
      <div class="consigne"><span class="tag">Parent</span> <span class="consigne-text">${it.consigne}</span>
        ${it.answerNote ? `<button class="btn-small peek">Voir la réponse</button><span class="answer-note hidden">${it.answerNote}</span>` : ''}
        <div class="parent-note"></div></div>
      <div class="act-top">
        <button class="btn-small quit" aria-label="Arrêter">Arrêter</button>
        <div class="rate" title="Avis du parent sur cet exercice">${Object.entries(FACES).map(([k, svg]) => `<button class="face ${rating === k ? 'on' : ''}" data-v="${k}" aria-label="${k}">${svg}</button>`).join('')}</div>
        <div class="defi-title">${esc(step.defi.title)}</div>
        <div class="act-progress">${index !== undefined ? `<span class="act-count">${index + 1} / ${total}</span>` : ''}${dots}</div>
      </div>
      <div class="stage">${body}</div>
      <div class="feedback"></div>
    </div>`;
    root.querySelector('.quit').onclick = () => { root.removeEventListener('click', rateHandler); onQuit(); };
    const peek = root.querySelector('.peek');
    if (peek) peek.onclick = () => { root.querySelector('.answer-note').classList.toggle('hidden'); };
    return root.querySelector('.stage');
  }

  const parentNote = html => { const el = root.querySelector('.parent-note'); if (el) el.innerHTML = html; };

  // Correction puis bouton « Suivant » (pas de nouvel essai : seul le premier compte).
  function finish(result, feedbackHTML = '', note = '') {
    results[ii] = result;
    if (result.ok && !result.disc) sound.success(); else sound.tap();
    const fb = root.querySelector('.feedback');
    const mark = result.disc || result.ni ? '' : result.ok ? ICON_OK : ICON_KO;
    fb.innerHTML = `<div class="fb-inner">${mark}${feedbackHTML}<button class="btn next-btn">Suivant</button></div>`;
    if (note) parentNote(note);
    const ans = root.querySelector('.answer-note');
    if (ans) ans.classList.remove('hidden');
    root.querySelectorAll('.stage button, .stage .dd').forEach(b => b.classList.add('locked'));
    root.querySelectorAll('.stage .parent-check, .stage .disc-actions, .stage .submit-btn').forEach(x => x.classList.add('hidden'));
    fb.querySelector('.next-btn').onclick = () => { ii++; show(); };
    if (window.__MILO_TEST__) window.__MILO_TEST__.feedback = true;
  }

  function show() {
    if (window.__MILO_TEST__) window.__MILO_TEST__.feedback = false;
    if (ii >= items.length) {
      root.removeEventListener('click', rateHandler);
      onDone(results);
      return;
    }
    const it = items[ii];
    if (window.__MILO_TEST__) Object.assign(window.__MILO_TEST__, { item: it, answer: it.answer });
    const fn = MECHANICS[it.mech];
    if (!fn) { results[ii] = { ni: true }; ii++; return show(); }
    fn(it, { frame: body => frame(it, body), finish, parentNote, root });
  }
  show();
}

// Boutons de validation parentale.
const CHECK = `<div class="parent-check">
  <button class="btn good-btn" data-r="ok">Correct</button>
  <button class="btn-secondary help-btn" data-r="aide">Avec aide</button>
  <button class="btn-secondary bad-btn" data-r="ko">Incorrect</button>
  <button class="btn-small ni-btn" data-r="ni">Pas compris</button>
</div>`;
function bindCheck(stage, cb) {
  stage.querySelectorAll('.parent-check button').forEach(b => b.onclick = () => {
    if (b.classList.contains('locked')) return;
    const r = b.dataset.r;
    cb(r === 'ok' ? { ok: true } : r === 'aide' ? { ok: true, aide: true } : r === 'ni' ? { ni: true } : { ok: false });
  });
}

// ---------- Mécaniques ----------
const MECHANICS = {
  // La lettre est affichée, l'enfant dit son SON ; le parent valide (GP_DEC, micro-diagnostic).
  oral_graph_sound(it, { frame, finish }) {
    const stage = frame(`<div class="mid"><div class="big-card">${card(it.display, 'huge')}</div>${CHECK}</div>`);
    bindCheck(stage, r => finish({ ...r, v: 'parent' }, '', it.after ? `Tu peux maintenant dire le bon son : ${it.after}` : ''));
  },

  // Découverte non notée : la lettre dans les deux casses, 3 images à retourner.
  discovery(it, { frame, finish, root }) {
    const stage = frame(`<div class="disc">
      <div class="disc-letter">${card(it.upper)}${card(it.lower)}</div>
      <div class="disc-cards">${it.words.map(w => `<button class="disc-card" data-w="${w.id}">${wordSVG(w.id)}<span class="disc-word hidden">${wordHTML(w.label, w.first)}</span></button>`).join('')}</div>
      <div class="disc-actions hidden"><button class="btn good-btn demo-ok">Démonstration faite</button><button class="btn-small demo-skip">Passer (pas faite)</button></div>
    </div>`);
    const seen = new Set();
    stage.querySelectorAll('.disc-card').forEach(b => b.onclick = () => {
      b.querySelector('.disc-word').classList.remove('hidden');
      b.classList.add('open');
      sound.tap();
      seen.add(b.dataset.w);
      if (seen.size === it.words.length) stage.querySelector('.disc-actions').classList.remove('hidden');
    });
    stage.querySelector('.demo-ok').onclick = () => { results(true); };
    stage.querySelector('.demo-skip').onclick = () => { results(false); };
    const results = done => finish({ disc: true, demoDone: done }, done ? '' : '<span class="fb-text">La découverte n\u2019est pas comptée : on la refera.</span>');
    if (window.__MILO_TEST__) window.__MILO_TEST__.reveal = () => { stage.querySelectorAll('.disc-card').forEach(b => b.click()); };
  },

  // Chasse au son : quelle image commence par le son dit par le parent ?
  sound_hunt(it, { frame, finish }) {
    const imgs = it.images; // déjà mélangées par la mission (la consigne les nomme dans cet ordre)
    const stage = frame(`<div class="choices pictures batteries n${imgs.length}">${imgs.map(w => `<button class="choice battery" data-k="${w.id}">${wordSVG(w.id)}<span class="under"></span></button>`).join('')}</div>`);
    stage.querySelectorAll('.choice').forEach(b => b.onclick = () => {
      if (b.classList.contains('locked')) return;
      const w = imgs.find(x => x.id === b.dataset.k);
      const good = imgs.find(x => x.id === it.answer);
      const ok = w.id === it.answer;
      b.classList.add(ok ? 'good' : 'bad');
      b.querySelector('.under').innerHTML = wordHTML(w.label, w.first, ok ? 'ok' : 'ko');
      let note = '';
      if (!ok) {
        const gb = stage.querySelector(`.choice[data-k="${good.id}"]`);
        gb.classList.add('good');
        gb.querySelector('.under').innerHTML = wordHTML(good.label, good.first, 'ok');
        note = `« ${esc(w.label)} » commence par ${esc(w.phon)}, on cherchait ${esc(it.phon)}.`;
      }
      finish({ ok }, '', note);
    });
  },

  // Lettre mystère : par quelle lettre commence le mot de l'image ?
  initial_letter(it, { frame, finish }) {
    const stage = frame(`<div class="mid row">
      <div class="big-picture">${wordSVG(it.image.id)}<div class="under"></div></div>
      <div class="choices n${it.choices.length}">${it.choices.map(c => `<button class="choice" data-k="${esc(c)}">${card(c)}</button>`).join('')}</div>
    </div>`);
    stage.querySelectorAll('.choice').forEach(b => b.onclick = () => {
      if (b.classList.contains('locked')) return;
      const ok = b.dataset.k === it.answer;
      b.classList.add(ok ? 'good' : 'bad');
      stage.querySelector(`.choice[data-k="${CSS.escape(it.answer)}"]`).classList.add('good');
      stage.querySelector('.under').innerHTML = wordHTML(it.lowercase ? it.image.label : it.image.label.toUpperCase(), it.image.first, ok ? 'ok' : 'ko');
      finish({ ok });
    });
  },

  // Son -> lettre : le parent dit un son, l'enfant touche la lettre (GP_ENC).
  sound_to_graph(it, { frame, finish }) {
    const stage = frame(`<div class="mid"><div class="ear">?</div>
      <div class="choices n${it.choices.length}">${it.choices.map(c => `<button class="choice" data-k="${esc(c)}">${card(c)}</button>`).join('')}</div>
      <div class="example hidden"></div></div>`);
    stage.querySelectorAll('.choice').forEach(b => b.onclick = () => {
      if (b.classList.contains('locked')) return;
      const ok = b.dataset.k === it.answer;
      b.classList.add(ok ? 'good' : 'bad');
      stage.querySelector(`.choice[data-k="${CSS.escape(it.answer)}"]`).classList.add('good');
      const ex = stage.querySelector('.example');
      if (it.example) { ex.innerHTML = `<div class="mini-pic">${wordSVG(it.example.id)}</div>${wordHTML(it.example.label.toUpperCase(), it.example.first, 'neutral')}`; ex.classList.remove('hidden'); }
      finish({ ok });
    });
  },

  // Train (ou câble) des syllabes orales : choisir le train qui a autant de wagons que de syllabes.
  syllable_train(it, { frame, finish }) {
    const trains = [1, 2, 3];
    const stage = frame(`<div class="mid row">
      <div class="big-picture">${wordSVG(it.image.id)}<div class="under"></div></div>
      <div class="trains">${trains.map(n => `<button class="choice train" data-k="${n}">${Array.from({ length: n }, () => '<span class="wagon on"></span>').join('')}</button>`).join('')}</div>
    </div>`);
    if (it.demo) {
      stage.querySelector(`.train[data-k="${it.answer}"]`).classList.add('good');
      stage.querySelector('.under').innerHTML = `<span class="fw neutral">${esc(it.split)}</span>`;
      return finish({ disc: true });
    }
    stage.querySelectorAll('.train').forEach(b => b.onclick = () => {
      if (b.classList.contains('locked')) return;
      const ok = Number(b.dataset.k) === it.answer;
      b.classList.add(ok ? 'good' : 'bad');
      stage.querySelector(`.train[data-k="${it.answer}"]`).classList.add('good');
      stage.querySelector('.under').innerHTML = `<span class="fw ${ok ? 'ok' : 'ko'}">${esc(it.image.label)}</span><span class="split">${esc(it.split)}</span>`;
      finish({ ok }, '', 'Redis le mot en tapant dans les mains à chaque syllabe.');
    });
  },

  // Tri d'images dans des bacs (une réponse par dépôt).
  image_sort(it, { frame, finish }) {
    const stage = frame(`<div class="sort">
      <div class="bins">${it.bins.map(b => `<div class="bin dd-target" data-bin="${b.key}"><div class="bin-label">${card(b.label)}</div><div class="bin-in"></div></div>`).join('')}</div>
      <div class="sort-cards">${it.cards.map(c => `<div class="sort-card dd" data-id="${c.id}">${wordSVG(c.id)}<span class="under"></span></div>`).join('')}</div>
    </div>`);
    const parts = [];
    dragOrTap(stage, {
      itemSel: '.sort-card', targetSel: '.bin',
      onDrop: (el, bin) => {
        if (el.classList.contains('locked')) return;
        const c = it.cards.find(x => x.id === el.dataset.id);
        const ok = bin.dataset.bin === c.bin;
        el.classList.add('locked', ok ? 'good' : 'bad');
        el.querySelector('.under').innerHTML = wordHTML(c.label.toUpperCase(), c.first, ok ? 'ok' : 'ko');
        stage.querySelector(`.bin[data-bin="${c.bin}"] .bin-in`).appendChild(el);
        ok ? sound.success() : sound.tap();
        parts.push({ ok, objectives: c.objectives, item_id: c.item_id });
        if (parts.length === it.cards.length) finish({ parts, ok: parts.every(p => p.ok) });
      },
    });
  },

  // Emplacements à remplir dans l'ordre (machine à fusionner, construction de code, panneau des lettres).
  slots(it, { frame, finish }) {
    const stage = frame(`<div class="builder ${it.style || ''}">
      <div class="b-top">
        ${it.model ? `<div class="model">${card(it.model)}</div><div class="arrow">→</div>` : ''}
        ${it.style === 'machine' ? '<div class="generator"><div class="gen-light"></div></div>' : ''}
        <div class="slots">${it.answer.map((_, i) => `<div class="slot dd-target" data-i="${i}"></div>`).join('')}</div>
        <div class="result hidden"></div>
      </div>
      <div class="pool">${it.cards.map((c, i) => `<div class="bcard dd" data-c="${esc(c)}" data-k="${i}">${card(c)}</div>`).join('')}</div>
      <button class="btn submit-btn hidden">Valider</button>
    </div>`);
    const pool = stage.querySelector('.pool');
    const filled = () => [...stage.querySelectorAll('.slot')].map(s => s.querySelector('.bcard'));
    const refresh = () => stage.querySelector('.submit-btn').classList.toggle('hidden', filled().some(x => !x));
    dragOrTap(stage, {
      itemSel: '.bcard', targetSel: '.slot, .pool',
      onDrop: (el, target) => {
        if (target.classList.contains('slot')) {
          const prev = target.querySelector('.bcard');
          if (prev && prev !== el) pool.appendChild(prev);
          target.appendChild(el);
        } else pool.appendChild(el);
        sound.tap();
        refresh();
      },
    });
    stage.querySelector('.submit-btn').onclick = () => {
      const got = filled().map(x => x.dataset.c);
      const ok = got.every((c, i) => c === it.answer[i]);
      stage.querySelector('.submit-btn').classList.add('hidden');
      stage.querySelector('.builder').classList.add('done');
      const res = stage.querySelector('.result');
      res.classList.remove('hidden');
      if (ok) {
        stage.querySelector('.builder').classList.add('fused');
        res.innerHTML = `<span class="fw ok big">${esc(it.reveal || it.answer.join(''))}</span>`;
      } else {
        res.innerHTML = `<span class="fw ko big">${esc(got.join(''))}</span> <span class="fw ok big">${esc(it.reveal || it.answer.join(''))}</span>`;
      }
      stage.querySelectorAll('.slot').forEach((s, i) => s.classList.add(got[i] === it.answer[i] ? 'good' : 'bad'));
      finish(it.guided ? { disc: true, ok } : { ok }, '', ok ? (it.okNote || '') : (it.koNote || ''));
    };
    if (window.__MILO_TEST__) window.__MILO_TEST__.build = order => {
      const slots = [...stage.querySelectorAll('.slot')];
      order.forEach((c, i) => { const el = [...stage.querySelectorAll('.bcard')].find(x => x.dataset.c === c && !x.closest('.slot')); slots[i].appendChild(el); });
      refresh();
    };
  },

  // Choisir le texte entendu parmi quelques boutons (code secret).
  text_choice(it, { frame, finish }) {
    const stage = frame(`<div class="mid"><div class="ear">?</div>
      <div class="choices n${it.choices.length}">${it.choices.map(c => `<button class="choice" data-k="${esc(c)}">${card(c, c.length > 1 ? 'syl' : '')}</button>`).join('')}</div></div>`);
    stage.querySelectorAll('.choice').forEach(b => b.onclick = () => {
      if (b.classList.contains('locked')) return;
      const ok = b.dataset.k === it.answer;
      b.classList.add(ok ? 'good' : 'bad');
      stage.querySelector(`.choice[data-k="${CSS.escape(it.answer)}"]`).classList.add('good');
      finish({ ok });
    });
  },

  // Réponse orale validée par le parent (lecture d'un code, fusion orale).
  oral(it, { frame, finish }) {
    const stage = frame(`<div class="mid">${it.display}${CHECK}</div>`);
    bindCheck(stage, r => finish({ ...r, v: 'parent' }, it.correction ? `<span class="fb-text">${it.correction}</span>` : '', it.after || ''));
  },
};

export { shuffle };
