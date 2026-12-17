// Ateliers : génération des questions et affichage.
//
// Principes (guide « Pour enseigner la lecture et l'écriture au CP », 2019, et travaux sur la pratique entrelacée) :
// - chaque exercice MÉLANGE la notion travaillée (environ la moitié des questions) et des notions déjà vues,
//   pour obliger à discriminer au lieu de répéter la même réponse ;
// - correspondance son -> lettre, repérage du son dans le mot, fusion syllabique, lecture et ENCODAGE (écrire) ;
// - jamais deux fois la même image ni deux fois de suite la même réponse.
import { letterById, LETTERS, WORDS, RULES, SYLLABLES, ALL_READ, sylById, positionsFor } from './content.js';
import { shuffle, pick, distractorLetters, distractorWords, countableWords, sylItemsFor, readableWords, sylUnlocked, worked } from './engine.js';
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
const seenId = (p, id) => !!(p && worked(p, id));

// Ordonne des questions : jamais deux fois de suite la même réponse.
function noRepeat(list, key) {
  const out = [];
  const rest = shuffle(list);
  while (rest.length) {
    let i = rest.findIndex(x => !out.length || key(x) !== key(out[out.length - 1]));
    if (i < 0) i = 0;
    out.push(rest.splice(i, 1)[0]);
  }
  return out;
}

// Lettres « compagnes » : autres lettres déjà vues (pour mélanger), sinon les premières de la progression.
function companions(p, mainId, filter = () => true) {
  const banned = new Set([mainId, 'h', ...(SAME_SOUND[mainId] || [])]);
  // Seulement des sons déjà travaillés : un son jamais enseigné ne doit pas être évalué.
  return shuffle(LETTERS.filter(l => !banned.has(l.id) && filter(l) && seenId(p, l.id)));
}

// Cibles d'un exercice sur une lettre : la moitié sur la lettre travaillée, le reste sur des lettres déjà vues.
function letterTargets(p, L, n, filter) {
  const mains = Math.ceil(n / 2);
  const comp = companions(p, L.id, filter);
  const out = Array.from({ length: mains }, () => L);
  for (let i = 0; out.length < n && comp.length; i++) out.push(comp[i % comp.length]);
  return noRepeat(out, l => l.id);
}


// Chaque question : { consigne, display, choices: [{ key, html }], answer, notion, detail, kind }
function questionsFor(item, p) {
  const n = RULES.questionsPerActivity;
  const L = letterById(item.notion);
  const qs = [];
  switch (item.atelier) {
    // Son -> lettre : tu dis un son, il trouve la lettre (majuscule ou minuscule).
    // Diagnostic (item.targets) : chaque question teste un son différent, une seule fois.
    case 'son': {
      const targets = item.targets ? shuffle(item.targets.map(letterById)) : letterTargets(p, L, n, l => l.id !== 'h');
      for (const T of targets) {
        const upper = Math.random() < 0.4;
        const choices = shuffle([T.id, ...distractorLetters(T.id, 4)]);
        qs.push({
          consigne: `Dis seulement le son ${T.sound}, sans dire le nom de la lettre. Il touche la lettre qui fait ce son.${item.targets ? ' On vérifie les sons qu\u2019il connaît déjà : ne l\u2019aide pas.' : ''}`,
          display: `<div class="ear">?</div>`,
          choices: choices.map(id => ({ key: id, html: letterCard(id, upper) })),
          answer: T.id, notion: T.id, item: `son:${T.id}:${upper ? 'M' : 'm'}`,
        });
      }
      break;
    }
    // Ancien atelier, conservé pour l'enfant 2 (découverte des lettres) ; plus proposé pour l'instant.
    case 'majmin':
      for (const T of letterTargets(p, L, n, () => true)) {
        const showUpper = Math.random() < 0.5;
        const choices = shuffle([T.id, ...distractorLetters(T.id, 4)]);
        qs.push({
          consigne: `Dis le son ${T.sound}. Demande : « Trouve la même lettre en ${showUpper ? 'minuscule' : 'majuscule'}. »`,
          display: `<div class="big-letter">${esc(letterCase(T, showUpper))}</div>`,
          choices: choices.map(id => ({ key: id, html: letterCard(id, !showUpper) })),
          answer: T.id, notion: T.id, item: `majmin:${T.id}:${showUpper ? 'M' : 'm'}`,
        });
      }
      break;
    // Image -> lettre du premier son.
    case 'imageLettre': {
      const targets = letterTargets(p, L, n, l => l.words.length > 0);
      const used = new Set();
      for (const T of targets) {
        const w = shuffle(T.words).find(x => !used.has(x));
        if (!w) continue;
        used.add(w);
        const choices = shuffle([T.id, ...distractorLetters(T.id, 3)]);
        qs.push({
          consigne: `Nomme l\u2019image : « ${wordLabel(w)} », en faisant bien durer le premier son. Demande : « Quelle lettre fait le premier son ? »`,
          display: `<div class="big-picture">${wordSVG(w)}</div>`,
          choices: choices.map(id => ({ key: id, html: letterCard(id, false) })),
          answer: T.id, notion: T.id, detail: w, item: `img:${w}`,
        });
      }
      break;
    }
    // Lettre -> l'image qui commence par ce son.
    case 'lettreImage': {
      const targets = letterTargets(p, L, n, l => l.words.length > 0);
      const used = new Set();
      for (const T of targets) {
        const w = shuffle(T.words).find(x => !used.has(x));
        if (!w) continue;
        used.add(w);
        const choices = shuffle([w, ...distractorWords(T.id, 3)]);
        qs.push({
          consigne: `Dis le son ${T.sound}. Nomme les images : ${choices.map(c => `« ${wordLabel(c)} »`).join(', ')}. Demande : « Laquelle commence par ce son ? »`,
          display: `<div class="big-letter">${esc(T.lower)}</div>`,
          choices: choices.map(c => ({ key: c, html: wordSVG(c) })),
          answer: w, notion: T.id, detail: w, pictures: true, item: `limg:${w}`,
        });
      }
      break;
    }
    // Où est le son ? Début, milieu ou fin du mot.
    case 'position': {
      const pool = [];
      const mine = shuffle(positionsFor(L.id)).slice(0, Math.ceil(n / 2)).map(x => ({ ...x, letter: L.id }));
      pool.push(...mine);
      const used = new Set(mine.map(x => x.word));
      for (const T of companions(p, L.id)) {
        if (pool.length >= n) break;
        const c = shuffle(positionsFor(T.id)).find(x => !used.has(x.word));
        if (c) { pool.push({ ...c, letter: T.id }); used.add(c.word); }
      }
      for (const q of noRepeat(pool, x => x.pos)) {
        const T = letterById(q.letter);
        // Autant de wagons que de syllabes : 2 choix pour un mot de 2 syllabes, 3 pour un mot de 3.
        const keys = q.n === 2 ? ['debut', 'fin'] : ['debut', 'milieu', 'fin'];
        const sylTxt = q.syl.join(' – ');
        qs.push({
          consigne: `Dis le mot en séparant les syllabes : « ${sylTxt} ». Demande : « Dans quel wagon entends-tu ${T.sound} : ${q.n === 2 ? 'le premier ou le dernier' : 'le premier, celui du milieu ou le dernier'} ? » Réponse : ${q.idx === 0 ? 'le premier' : q.idx === q.n - 1 ? 'le dernier' : 'celui du milieu'} (« ${q.syl[q.idx]} »).`,
          display: `<div class="pos-display"><div class="big-picture">${wordSVG(q.word)}</div><div class="big-letter small">${esc(T.lower)}</div></div>`,
          choices: keys.map((k, ki) => ({ key: k, html: `<span class="pos-wagons">${Array.from({ length: q.n }, (_, i) => `<span class="wagon ${i === ki ? 'on' : ''}"></span>`).join('')}</span>` })),
          answer: q.pos, notion: q.letter, detail: `${wordLabel(q.word)} / ${T.lower}`, wagons: true, item: `pos:${q.word}:${q.letter}`,
        });
      }
      break;
    }
    // Entends la syllabe : la moitié sur la consonne travaillée, le reste sur d'autres syllabes débloquées.
    case 'entendsSyl': {
      const sy = sylById(item.notion);
      const mine = shuffle(sylItemsFor(p, sy)).slice(0, Math.ceil(n / 2)).map(it => ({ ...it, notion: sy.id }));
      const others = shuffle(SYLLABLES.filter(o => o.id !== sy.id && sylUnlocked(p, o) && worked(p, o.id)).flatMap(o => sylItemsFor(p, o).map(it => ({ ...it, notion: o.id }))));
      const fill = others.length ? others : shuffle(sylItemsFor(p, sy).map(it => ({ ...it, notion: sy.id })));
      const pool = [...mine, ...fill.slice(0, n - mine.length)];
      for (const target of noRepeat(pool, x => x.text)) {
        const sameCons = shuffle(SYLLABLES.find(o => o.cons === target.cons).items.filter(it => it.text !== target.text)).slice(0, 2).map(it => it.text);
        const otherCons = shuffle(SYLLABLES.filter(o => o.cons !== target.cons).flatMap(o => o.items).filter(it => it.vowel === target.vowel))
          .slice(0, 4 - sameCons.length).map(it => it.text);
        const choices = shuffle([target.text, ...sameCons, ...otherCons]);
        qs.push({
          consigne: `Dis la syllabe « ${target.text} » (sans l\u2019épeler). Il touche la syllabe qu\u2019il a entendue.`,
          display: `<div class="ear">?</div>`,
          choices: choices.map(t => ({ key: t, html: `<span class="letter syl">${esc(t)}</span>` })),
          answer: target.text, notion: target.notion, item: `syl:${target.text}`,
        });
      }
      break;
    }
    // Fabrique la syllabe (fusion) : il colle les deux lettres et lit ; le parent valide.
    case 'fabrique': {
      const sy = sylById(item.notion);
      const mine = shuffle(sylItemsFor(p, sy)).slice(0, Math.ceil(n / 2)).map(it => ({ ...it, notion: sy.id }));
      const others = shuffle(SYLLABLES.filter(o => o.id !== sy.id && sylUnlocked(p, o) && worked(p, o.id)).flatMap(o => sylItemsFor(p, o).map(it => ({ ...it, notion: o.id }))));
      const fill = others.length ? others : shuffle(sylItemsFor(p, sy).map(it => ({ ...it, notion: sy.id })));
      for (const it of noRepeat([...mine, ...fill.slice(0, n - mine.length)], x => x.text)) {
        qs.push({
          consigne: `Il touche le bouton pour coller les deux lettres, puis lit la syllabe à voix haute, tout seul. Réponse : « ${it.text} ». Appuie ensuite sur le bon bouton.`,
          kind: 'oral', cons: it.cons, vowel: it.vowel, text: it.text, notion: it.notion, item: `fab:${it.text}`,
        });
      }
      break;
    }
    // Lis le mot : il le lit à voix haute, tout seul ; le parent valide. L'image n'apparaît qu'APRÈS, pour le sens.
    case 'lisMot': {
      for (const w of shuffle(readableWords(p)).slice(0, n)) {
        const R = ALL_READ[w];
        qs.push({
          consigne: `Ne lis pas le mot à sa place. Il lit à voix haute, tout seul. Réponse : « ${R.label} ».`,
          kind: 'oralWord', label: R.label, pic: R.pic, notion: 'lecture', detail: R.label, item: `lis:${w}`,
        });
      }
      break;
    }
    // Écris le mot (encodage) : il assemble les lettres dans l'ordre.
    case 'ecris': {
      // Mots courts d'abord (3 à 5 lettres) : l'écriture est plus difficile que la lecture.
      const pool = shuffle(readableWords(p));
      const short = pool.filter(w => ALL_READ[w].g.length <= 5);
      for (const w of [...short, ...pool.filter(x => !short.includes(x))].slice(0, 5)) {
        const R = ALL_READ[w];
        const g = R.g;
        const extra = distractorLetters(g[0], 6).filter(x => !g.includes(x) && x.length === 1).slice(0, 2);
        qs.push({
          consigne: `Dis le mot « ${R.label} » lentement, son par son. Il touche les lettres dans l\u2019ordre pour l\u2019écrire. Les lettres muettes comptent aussi : aide-le si besoin.`,
          kind: 'spell', label: R.label, pic: R.pic, graphemes: g, tiles: shuffle([...g, ...extra]),
          notion: 'ecriture', detail: R.label, item: `ecr:${w}`,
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
          kind: 'count', answer: WORDS[w].syl, notion: 'syllabes', detail: wordLabel(w), item: `cnt:${w}`,
        });
      }
      break;
    }
  }
  return qs;
}

export const FACES = {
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
      answers.forEach((a, i) => { a.n = qs[i].notion || item.notion; a.item = qs[i].item; if (qs[i].kind === 'oral' || qs[i].kind === 'oralWord') a.v = 'parent'; });
      // Score de la notion travaillée (sur ses questions) ; à défaut, score de tout l'exercice.
      const mine = answers.filter(a => a.n === item.notion);
      const base = mine.length >= 2 ? mine : answers;
      const score = base.filter(a => a.ok).length / base.length;
      onDone(score, answers);
      return;
    }
    const q = qs[qi];
    if (window.__MILO_TEST__) window.__MILO_TEST__.answer = q.answer;
    if (q.kind === 'count') return showCount(q);
    if (q.kind === 'oral') return showOral(q);
    if (q.kind === 'spell') return showSpell(q);
    if (q.kind === 'oralWord') return showOralWord(q);
    let tries = 0;
    root.innerHTML = `<div class="activity">${header(q)}
      <div class="act-display">${q.display}</div>
      <div class="choices ${q.pictures ? 'pictures' : ''} ${q.wagons ? 'wagons' : ''} n${q.choices.length}">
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

  // Validation par le parent : Correct / Avec aide / Incorrect. Seul le premier jugement compte ;
  // après « Incorrect », on montre la correction et on passe à la suite (pas de nouvel essai).
  const CHECK_HTML = `<div class="parent-check">
      <button class="btn good-btn">Correct</button>
      <button class="btn-secondary help-btn">Avec aide</button>
      <button class="btn-secondary bad-btn">Incorrect</button>
    </div>`;
  function bindCheck(check, { onGood, onBad }) {
    check.querySelector('.good-btn').onclick = () => { answers[qi] = { ok: true, tries: 1 }; onGood(); };
    check.querySelector('.help-btn').onclick = () => { answers[qi] = { ok: true, tries: 1, aide: true }; onGood(); };
    check.querySelector('.bad-btn').onclick = () => { answers[qi] = { ok: false, tries: 1 }; onBad(); };
  }
  function nextButton(check) {
    check.innerHTML = '<button class="btn next-btn">Suivant</button>';
    check.querySelector('.next-btn').onclick = () => { qi++; show(); };
  }

  // Fabrique la syllabe : l'enfant colle les lettres et lit ; le parent valide.
  function showOral(q) {
    root.innerHTML = `<div class="activity">${header(q)}
      <div class="fuse-zone">
        <div class="fuse">
          <span class="fuse-card cons">${esc(q.cons)}</span>
          <button class="fuse-btn" aria-label="Coller">+</button>
          <span class="fuse-card vowel">${esc(q.vowel)}</span>
        </div>
        <div class="check-wrap hidden">${CHECK_HTML}
          <p class="aide-tip">Aide possible : fais-lui dire chaque son en glissant le doigt, « ${esc(q.cons)}\u2026 ${esc(q.vowel)} », puis plus vite.</p>
        </div>
      </div></div>`;
    root.querySelector('.quit').onclick = () => { root.removeEventListener('click', rateHandler); onQuit(); };
    const fuse = root.querySelector('.fuse');
    const wrap = root.querySelector('.check-wrap');
    const check = root.querySelector('.parent-check');
    root.querySelector('.fuse-btn').onclick = () => {
      sound.tap();
      fuse.classList.add('fused');
      setTimeout(() => wrap.classList.remove('hidden'), 500);
    };
    bindCheck(check, {
      onGood: () => {
        sound.success();
        fuse.classList.add('read-ok');
        setTimeout(() => { qi++; show(); }, 800);
      },
      onBad: () => {
        root.querySelector('.consigne').innerHTML = `<span class="tag">Parent</span> Lis-lui « ${esc(q.text)} » en montrant les lettres, il répète, puis on passe à la suite.`;
        root.querySelector('.aide-tip').remove();
        nextButton(check);
      },
    });
  }

  // Lis le mot : le parent valide ; l'image s'affiche ensuite pour le sens.
  function showOralWord(q) {
    root.innerHTML = `<div class="activity">${header(q)}
      <div class="fuse-zone">
        <div class="word-read"><div class="big-word">${esc(q.label)}</div><div class="reveal-pic"></div></div>
        <div class="check-wrap">${CHECK_HTML}
          <p class="aide-tip">Aide possible : cache la fin du mot avec ton doigt, il lit la première syllabe, puis la suivante, puis tout le mot.</p>
        </div>
      </div></div>`;
    root.querySelector('.quit').onclick = () => { root.removeEventListener('click', rateHandler); onQuit(); };
    const check = root.querySelector('.parent-check');
    const reveal = ok => {
      if (q.pic) root.querySelector('.reveal-pic').innerHTML = `<div class="big-picture">${wordSVG(q.pic)}</div>`;
      const tip = root.querySelector('.aide-tip');
      if (tip) tip.remove();
      nextButton(check);
      if (ok) sound.success();
    };
    bindCheck(check, {
      onGood: () => reveal(true),
      onBad: () => {
        root.querySelector('.consigne').innerHTML = `<span class="tag">Parent</span> Lis-le avec lui en glissant le doigt sous chaque syllabe, il répète.`;
        reveal(false);
      },
    });
  }

  // Écris le mot : les lettres se touchent dans l'ordre ; une mauvaise lettre tremble.
  function showSpell(q) {
    let pos = 0, errors = 0;
    root.innerHTML = `<div class="activity">${header(q)}
      <div class="spell-zone">
        ${q.pic ? `<div class="big-picture">${wordSVG(q.pic)}</div>` : '<div class="ear">?</div>'}
        <div class="spell-right">
          <div class="spell-slots">${q.graphemes.map(() => '<span class="slot-l"></span>').join('')}</div>
          <div class="spell-tiles">${q.tiles.map((t, i) => `<button class="tile-l" data-i="${i}" data-g="${esc(t)}">${esc(t)}</button>`).join('')}</div>
        </div>
      </div></div>`;
    root.querySelector('.quit').onclick = () => { root.removeEventListener('click', rateHandler); onQuit(); };
    const slots = [...root.querySelectorAll('.slot-l')];
    root.querySelectorAll('.tile-l').forEach(b => b.onclick = () => {
      if (b.classList.contains('used') || pos >= q.graphemes.length) return;
      if (b.dataset.g === q.graphemes[pos]) {
        sound.tap();
        slots[pos].textContent = b.dataset.g;
        slots[pos].classList.add('filled');
        b.classList.add('used');
        pos++;
        if (pos === q.graphemes.length) {
          sound.success();
          answers[qi] = { ok: errors === 0, tries: errors + 1 };
          root.querySelector('.spell-slots').classList.add('done');
          setTimeout(() => { qi++; show(); }, 1000);
        }
      } else {
        errors++;
        b.classList.add('shake');
        setTimeout(() => b.classList.remove('shake'), 450);
        if (errors >= 3) {
          // Aide : la bonne lettre clignote.
          const good = [...root.querySelectorAll('.tile-l')].find(x => !x.classList.contains('used') && x.dataset.g === q.graphemes[pos]);
          if (good) good.classList.add('hint');
        }
      }
    });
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
