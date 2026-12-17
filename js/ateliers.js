// Les 6 ateliers : génération des questions et affichage.
import { letterById, LETTERS, WORDS, RULES, SYLLABLES, sylById } from './content.js';
import { shuffle, pick, distractorLetters, distractorWords, countableWords, sylItemsFor, readableWords } from './engine.js';
import { wordSVG } from './art.js';
import * as sound from './sound.js';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function letterCase(l, upper) { return upper ? l.upper : l.lower; }
function letterCard(id, upper) {
  const l = letterById(id);
  return `<span class="letter">${esc(letterCase(l, upper))}</span>`;
}
function wordLabel(w) { return WORDS[w] ? WORDS[w].label : w; }

const SAME_SOUND = { c: ['k', 'q'], k: ['c', 'q'], q: ['c', 'k'], i: ['y'], y: ['i'] };

// Images d'un atelier : chaque mot de la lettre une fois, complété (jusqu'à 5)
// par un mot de chacune d'autres lettres déjà vues. Jamais deux fois la même image.
function imagePool(L, p) {
  const pool = shuffle(L.words).map(word => ({ letter: L.id, word }));
  const banned = new Set([L.id, ...(SAME_SOUND[L.id] || [])]);
  const seenL = l => p && p.notions[l.id] && p.notions[l.id].state !== 'jamais';
  let others = LETTERS.filter(l => !banned.has(l.id) && l.words.length && seenL(l));
  if (others.length < 3) others = LETTERS.filter(l => !banned.has(l.id) && l.words.length);
  for (const l of shuffle(others)) {
    if (pool.length >= 5) break;
    pool.push({ letter: l.id, word: pick(l.words) });
  }
  return shuffle(pool);
}

// n éléments tirés d'une liste courte : chacun le même nombre de fois, jamais deux fois de suite.
function spread(items, n) {
  const out = [];
  while (out.length < n) {
    let batch = shuffle(items);
    if (out.length && batch.length > 1 && batch[0] === out[out.length - 1]) batch.push(batch.shift());
    out.push(...batch);
  }
  return out.slice(0, Math.max(Math.min(n, items.length * 2), Math.min(n, 4)));
}

// Chaque question : { consigne, display, choices: [{ key, html }], answer, kind }
function questionsFor(item, p) {
  const n = RULES.questionsPerActivity;
  const L = letterById(item.notion);
  const qs = [];
  switch (item.atelier) {
    case 'trouve':
      for (let i = 0; i < n; i++) {
        const upper = i % 2 === 1;
        const choices = shuffle([L.id, ...distractorLetters(L.id, 3)]);
        qs.push({
          consigne: `Montre la lettre en haut et dis son son : ${L.sound}. Demande-lui de toucher la même lettre en dessous.`,
          display: `<div class="big-letter">${esc(letterCase(L, upper))}</div>`,
          choices: choices.map(id => ({ key: id, html: letterCard(id, upper) })),
          answer: L.id,
        });
      }
      break;
    case 'majmin':
      for (let i = 0; i < n; i++) {
        const showUpper = i % 2 === 0;
        const choices = shuffle([L.id, ...distractorLetters(L.id, 4)]);
        qs.push({
          consigne: showUpper
            ? `Voici une majuscule. Dis son son : ${L.sound}. Demande : « Trouve la même lettre en minuscule. »`
            : `Voici une minuscule. Dis son son : ${L.sound}. Demande : « Trouve la même lettre en majuscule. »`,
          display: `<div class="big-letter">${esc(letterCase(L, showUpper))}</div>`,
          choices: choices.map(id => ({ key: id, html: letterCard(id, !showUpper) })),
          answer: L.id,
        });
      }
      break;
    case 'son':
      for (let i = 0; i < n; i++) {
        const choices = shuffle([L.id, ...distractorLetters(L.id, 4)]);
        qs.push({
          consigne: `Dis seulement le son ${L.sound}, sans dire le nom de la lettre. Il touche la lettre qui fait ce son (en majuscule ou en minuscule).`,
          display: `<div class="ear">?</div>`,
          choices: choices.map(id => ({ key: id, html: letterCard(id, Math.random() < 0.4) })),
          answer: L.id,
        });
      }
      break;
    case 'imageLettre':
      // Chaque image une seule fois : les mots de la lettre travaillée, puis d'autres lettres déjà vues.
      for (const { letter, word } of imagePool(L, p)) {
        const choices = shuffle([letter, ...distractorLetters(letter, 3)]);
        qs.push({
          consigne: `Nomme l\u2019image : « ${wordLabel(word)} », en faisant bien durer le premier son. Demande : « Quelle lettre fait le premier son ? »`,
          display: `<div class="big-picture">${wordSVG(word)}</div>`,
          choices: choices.map(id => ({ key: id, html: letterCard(id, false) })),
          answer: letter,
          detail: word,
        });
      }
      break;
    case 'lettreImage':
      for (const { letter, word } of imagePool(L, p)) {
        const T = letterById(letter);
        const choices = shuffle([word, ...distractorWords(letter, 3)]);
        qs.push({
          consigne: `Dis le son ${T.sound}. Nomme les images : ${choices.map(c => `« ${wordLabel(c)} »`).join(', ')}. Demande : « Laquelle commence par ce son ? »`,
          display: `<div class="big-letter">${esc(T.lower)}</div>`,
          choices: choices.map(c => ({ key: c, html: wordSVG(c) })),
          answer: word,
          pictures: true,
        });
      }
      break;
    case 'entendsSyl': {
      const sy = sylById(item.notion);
      const items = sylItemsFor(p, sy);
      for (const target of spread(items, n)) {
        // Pièges : même consonne avec une autre voyelle, et autre consonne avec la même voyelle.
        const sameCons = shuffle(items.filter(it => it.text !== target.text)).slice(0, 2).map(it => it.text);
        const otherCons = shuffle(SYLLABLES.filter(o => o.cons !== sy.cons).flatMap(o => o.items).filter(it => it.vowel === target.vowel))
          .slice(0, 4 - sameCons.length).map(it => it.text);
        const choices = shuffle([target.text, ...sameCons, ...otherCons]);
        qs.push({
          consigne: `Dis la syllabe « ${target.text} » (sans l\u2019épeler). Il touche la syllabe qu\u2019il a entendue.`,
          display: `<div class="ear">?</div>`,
          choices: choices.map(t => ({ key: t, html: `<span class="letter syl">${esc(t)}</span>` })),
          answer: target.text,
        });
      }
      break;
    }
    case 'fabrique': {
      const sy = sylById(item.notion);
      const items = sylItemsFor(p, sy);
      for (const it of spread(items, n)) {
        qs.push({
          consigne: `Il touche le bouton pour coller les deux lettres, puis lit la syllabe à voix haute, tout seul. Réponse : « ${it.text} ». Appuie ensuite sur le bon bouton.`,
          kind: 'oral',
          cons: it.cons, vowel: it.vowel, text: it.text,
        });
      }
      break;
    }
    case 'lisMot': {
      const words = shuffle(readableWords(p)).slice(0, n);
      for (const w of words) {
        const others = shuffle(Object.keys(WORDS).filter(x => x !== w && x[0] === w[0])).slice(0, 1);
        const rest = shuffle(Object.keys(WORDS).filter(x => x !== w && !others.includes(x))).slice(0, 3 - others.length);
        const choices = shuffle([w, ...others, ...rest]);
        qs.push({
          consigne: `Ne lis pas le mot à sa place. Il le lit à voix haute, tout seul, puis touche l\u2019image qui va avec.`,
          display: `<div class="big-word">${esc(WORDS[w].label)}</div>`,
          choices: choices.map(c => ({ key: c, html: wordSVG(c) })),
          answer: w,
          pictures: true,
        });
      }
      break;
    }
    case 'syllabes': {
      const words = shuffle(countableWords()).slice(0, n);
      for (const w of words) {
        qs.push({
          consigne: `Dis le mot « ${wordLabel(w)} ». Il le redit avec toi en tapant une fois par syllabe sur le tambour, puis touche OK.`,
          display: `<div class="big-picture">${wordSVG(w)}</div>`,
          kind: 'count',
          answer: WORDS[w].syl,
          detail: wordLabel(w),
        });
      }
      break;
    }
  }
  return qs;
}

// Lance une activité dans le conteneur. onDone(score, answers) à la fin.
const FACES = {
  bien: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="#8ce99a" stroke="#2b2b2b" stroke-width="2.5"/><circle cx="14" cy="16" r="2.2" fill="#2b2b2b"/><circle cx="26" cy="16" r="2.2" fill="#2b2b2b"/><path d="M12,24 Q20,32 28,24" fill="none" stroke="#2b2b2b" stroke-width="2.5" stroke-linecap="round"/></svg>',
  moyen: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="#ffe066" stroke="#2b2b2b" stroke-width="2.5"/><circle cx="14" cy="16" r="2.2" fill="#2b2b2b"/><circle cx="26" cy="16" r="2.2" fill="#2b2b2b"/><path d="M13,26 L27,26" stroke="#2b2b2b" stroke-width="2.5" stroke-linecap="round"/></svg>',
  pasbien: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="#ffa8a8" stroke="#2b2b2b" stroke-width="2.5"/><circle cx="14" cy="16" r="2.2" fill="#2b2b2b"/><circle cx="26" cy="16" r="2.2" fill="#2b2b2b"/><path d="M12,29 Q20,21 28,29" fill="none" stroke="#2b2b2b" stroke-width="2.5" stroke-linecap="round"/></svg>',
};

export function runActivity(root, item, { onDone, onQuit, index, total, profile, onRate }) {
  const qs = questionsFor(item, profile);
  const activityId = Date.now().toString(36);
  let rating = null;
  const answers = [];
  let qi = 0;

  function header(q) {
    const dots = qs.map((_, i) => `<span class="dot ${i < qi ? (answers[i].ok ? 'ok' : 'ko') : i === qi ? 'cur' : ''}"></span>`).join('');
    return `<div class="consigne"><span class="tag">Parent</span> ${esc(q.consigne)}</div>
      <div class="act-top">
        <button class="btn-small quit" aria-label="Arrêter">Arrêter</button>
        <div class="rate" title="Avis du parent sur cet exercice">${Object.entries(FACES).map(([k, svg]) => `<button class="face ${rating === k ? 'on' : ''}" data-v="${k}" aria-label="${k}">${svg}</button>`).join('')}</div>
        <div class="act-progress">${index !== undefined ? `<span class="act-count">${index + 1} / ${total}</span>` : ''}${dots}</div>
      </div>`;
  }

  // Avis du parent (bonshommes) : délégation sur le conteneur, valable pour tous les écrans de l'activité.
  const rateHandler = e => {
    const b = e.target.closest('.face');
    if (!b || !root.contains(b)) return;
    rating = rating === b.dataset.v ? null : b.dataset.v;
    root.querySelectorAll('.face').forEach(f => f.classList.toggle('on', f.dataset.v === rating));
    const q = qs[Math.min(qi, qs.length - 1)];
    if (onRate) onRate({ id: activityId, v: rating, atelier: item.atelier, notion: item.notion, q: qi + 1, detail: String(q.detail || q.text || q.answer) });
  };
  root.addEventListener('click', rateHandler);

  function show() {
    if (qi >= qs.length) {
      root.removeEventListener('click', rateHandler);
      const score = answers.filter(a => a.ok).length / answers.length;
      onDone(score, answers);
      return;
    }
    const q = qs[qi];
    if (window.__MILO_TEST__) window.__MILO_TEST__.answer = q.answer;
    if (q.kind === 'count') return showCount(q);
    if (q.kind === 'oral') return showOral(q);
    let tries = 0;
    root.innerHTML = `<div class="activity">${header(q)}
      <div class="act-display">${q.display}</div>
      <div class="choices ${q.pictures ? 'pictures' : ''} n${q.choices.length}">
        ${q.choices.map(c => `<button class="choice" data-key="${esc(c.key)}">${c.html}</button>`).join('')}
      </div></div>`;
    root.querySelector('.quit').onclick = () => { root.removeEventListener('click', rateHandler); onQuit(); };
    let locked = false;
    root.querySelectorAll('.choice').forEach(btn => {
      btn.onclick = () => {
        if (locked || btn.classList.contains('off')) return;
        const key = btn.dataset.key;
        if (key === String(q.answer)) {
          locked = true;
          btn.classList.add('good');
          sound.success();
          if (!answers[qi]) answers[qi] = { ok: tries === 0, tries: tries + 1 };
          setTimeout(() => { qi++; show(); }, 800);
        } else {
          tries++;
          btn.classList.add('off', 'shake');
          sound.tap();
          if (tries >= 2) {
            // Montre la bonne réponse : l'enfant la touche pour continuer.
            answers[qi] = { ok: false, tries };
            root.querySelectorAll('.choice').forEach(b => {
              if (b.dataset.key === String(q.answer)) b.classList.add('hint');
              else b.classList.add('off');
            });
          }
        }
      };
    });
  }

  // Fabrique la syllabe : l'enfant colle les lettres et lit ; le parent valide.
  function showOral(q) {
    let tries = 0;
    root.innerHTML = `<div class="activity">${header(q)}
      <div class="fuse-zone">
        <div class="fuse">
          <span class="fuse-card cons">${esc(q.cons)}</span>
          <button class="fuse-btn" aria-label="Coller">+</button>
          <span class="fuse-card vowel">${esc(q.vowel)}</span>
        </div>
        <div class="parent-check hidden">
          <button class="btn good-btn">Il a bien lu</button>
          <button class="btn-secondary again-btn">Pas encore</button>
        </div>
      </div></div>`;
    root.querySelector('.quit').onclick = () => { root.removeEventListener('click', rateHandler); onQuit(); };
    const fuse = root.querySelector('.fuse');
    const check = root.querySelector('.parent-check');
    root.querySelector('.fuse-btn').onclick = () => {
      sound.tap();
      fuse.classList.add('fused');
      setTimeout(() => check.classList.remove('hidden'), 500);
    };
    root.querySelector('.good-btn').onclick = () => {
      sound.success();
      answers[qi] = { ok: tries === 0, tries: tries + 1 };
      fuse.classList.add('read-ok');
      setTimeout(() => { qi++; show(); }, 800);
    };
    root.querySelector('.again-btn').onclick = () => {
      tries++;
      if (tries >= 2) {
        answers[qi] = { ok: false, tries };
        root.querySelector('.consigne').innerHTML = `<span class="tag">Parent</span> Lis-lui « ${esc(q.text)} » en montrant les lettres, il répète, puis on passe à la suite.`;
        check.innerHTML = '<button class="btn next-btn">Suivant</button>';
        check.querySelector('.next-btn').onclick = () => { qi++; show(); };
      } else {
        root.querySelector('.consigne').innerHTML = `<span class="tag">Parent</span> Fais-lui dire chaque son en glissant le doigt : « ${esc(q.cons)}\u2026 ${esc(q.vowel)} », puis plus vite. Il réessaie.`;
      }
    };
  }

  function showCount(q) {
    let count = 0;
    let tries = 0;
    root.innerHTML = `<div class="activity">${header(q)}
      <div class="count-zone">
        <div class="act-display">${q.display}</div>
        <div class="count-pad">
          <div class="count-dots"></div>
          <button class="drum" aria-label="Taper">
            <svg viewBox="0 0 100 100"><ellipse cx="50" cy="62" rx="40" ry="26" fill="#e03131" stroke="#2b2b2b" stroke-width="3"/><ellipse cx="50" cy="44" rx="40" ry="18" fill="#fff3bf" stroke="#2b2b2b" stroke-width="3"/><path d="M14,50 L30,82 M86,50 L70,82 M38,62 L50,88 L62,62" fill="none" stroke="#ffd43b" stroke-width="3"/></svg>
          </button>
          <div class="count-actions"><button class="btn-small erase">Effacer</button><button class="btn ok">OK</button></div>
        </div>
      </div></div>`;
    root.querySelector('.quit').onclick = () => { root.removeEventListener('click', rateHandler); onQuit(); };
    const dotsEl = root.querySelector('.count-dots');
    const render = (cls = '') => { dotsEl.innerHTML = Array.from({ length: count }, () => `<span class="cdot ${cls}"></span>`).join(''); };
    root.querySelector('.drum').onclick = () => { if (count < 5) { count++; sound.tap(); render(); } };
    root.querySelector('.erase').onclick = () => { count = 0; render(); };
    root.querySelector('.ok').onclick = () => {
      if (count === 0) return;
      if (count === q.answer) {
        sound.success();
        render('good');
        if (!answers[qi]) answers[qi] = { ok: tries === 0, tries: tries + 1 };
        setTimeout(() => { qi++; show(); }, 900);
      } else {
        tries++;
        sound.tap();
        dotsEl.classList.add('shake');
        setTimeout(() => dotsEl.classList.remove('shake'), 500);
        if (tries >= 2) {
          answers[qi] = { ok: false, tries };
          count = q.answer;
          render('hint');
          setTimeout(() => { qi++; show(); }, 1800);
        } else {
          count = 0;
          setTimeout(render, 500);
        }
      }
    };
  }

  show();
}

export { questionsFor };
