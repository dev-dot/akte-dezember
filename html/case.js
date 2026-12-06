// Fall-Engine: Türchen mit Erzähltext, Beweisstück und Aufgabe; verschlüsselte Lösungen, Tipps,
// Notizblock, Fallakte (Pinnwand) und Finale. Die Falldaten kommen aus cases/<id>.js
// (erzeugt mit tools/build-case.mjs).

const CASE_ID = document.body.dataset.case;
const TEST_MODE = document.body.dataset.mode === 'test' || new URLSearchParams(location.search).get('preview') === '1';
const C = window.CASES[CASE_ID];
const STORE = `case-${CASE_ID}`;
const NOTES = `notes-${CASE_ID}`;
// Fingerabdruck der Fallversion: Wird der Fall neu gebaut, passt alter Fortschritt nicht mehr und wird verworfen.
const SIG = C.days.map((d) => d.task.lock.salt).join('').slice(0, 48);

const $ = (id) => document.getElementById(id);
const modal = $('modal'), body = $('modalContent'), foot = $('sheetFoot'), label = $('modalDay'), closeBtn = $('closeBtn');
let lastFocus = null;
let currentView = null; // Funktion, die die aktuelle Ansicht neu zeichnet (für „Zurück“ aus den Notizen)

// ---------- Zustand ----------
let state = load();
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(STORE));
    return s && s.sig === SIG ? s : fresh();
  } catch { return fresh(); }
}
function fresh() { return { sig: SIG, solved: {}, hints: {}, opened: [], finale: null, prologueSeen: false }; }
function save() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch { /* privat/blockiert */ } }
function readNotes() { try { return localStorage.getItem(NOTES) || ''; } catch { return ''; } }
function writeNotes(v) { try { localStorage.setItem(NOTES, v); } catch { /* ignore */ } }

// ---------- Krypto (muss zu tools/build-case.mjs passen) ----------
function normalize(s) {
  return String(s).toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]/g, '');
}
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

async function tryUnlock(lock, attempt) {
  const norm = normalize(attempt);
  if (!norm) return null;
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(norm), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: unb64(lock.salt), iterations: lock.iterations, hash: 'SHA-256' },
    base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  for (const l of lock.locks) {
    try {
      const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(l.iv) }, key, unb64(l.ct));
      return JSON.parse(new TextDecoder().decode(plain));
    } catch { /* falsche Variante */ }
  }
  return null;
}

// ---------- Hilfen ----------
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}
function button(cls, text, onClick) {
  const b = el('button', cls, text);
  b.type = 'button';
  if (onClick) b.addEventListener('click', onClick);
  return b;
}
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const buzz = (ms) => { try { navigator.vibrate && navigator.vibrate(ms); } catch { /* ignore */ } };

function unlockedDay() {
  if (TEST_MODE) return 99;
  const now = new Date();
  return now.getMonth() === 11 ? now.getDate() : 0;
}
const isUnlocked = (d) => d.day <= unlockedDay();
const dayIndex = (day) => C.days.findIndex((d) => d.day === day);

// ---------- Kopfbereich ----------
function renderHeader() {
  $('caseEyebrow').textContent = C.subtitle;
  $('caseTitle').textContent = C.title;
  $('caseTeaser').textContent = C.intro;
  document.title = C.title;

  // Tages-Chips: Status und Schnellnavigation
  const chips = $('dayChips');
  chips.innerHTML = '';
  C.days.forEach((d) => {
    const solved = !!state.solved[d.day];
    const open = isUnlocked(d);
    const c = button('chip' + (solved ? ' solved' : open ? (state.opened.includes(d.day) ? ' pending' : ' ready') : ' locked'),
      solved ? '✓' : String(d.day), () => open && openDay(d));
    c.title = `Tag ${d.day}${solved ? ' – gelöst' : open ? '' : ' – noch verschlossen'}`;
    c.setAttribute('aria-label', c.title);
    if (!open) c.disabled = true;
    chips.appendChild(c);
  });

  // Spurenbuchstaben
  const cw = $('codeword');
  cw.innerHTML = '';
  C.days.filter((d) => d.task.hasLetter).forEach((d) => {
    const s = state.solved[d.day];
    const slot = el('span', 'slot' + (s ? ' filled' : ''), s ? s.letter : '');
    slot.title = `Spur aus Tag ${d.day}`;
    cw.appendChild(slot);
  });

  const solvedCount = Object.keys(state.solved).length;
  $('progressLabel').textContent = state.finale
    ? 'Fall gelöst ✓'
    : solvedCount === C.days.length
      ? 'Alle Spuren gelöst – schließt den Fall in der Fallakte ab'
      : `${solvedCount} von ${C.days.length} Spuren gelöst`;
  let slot = $('finaleSlot');
  if (!slot) {
    slot = el('div', 'finale-slot');
    slot.id = 'finaleSlot';
    $('progressLabel').after(slot);
  }
  slot.innerHTML = '';
  const cta = finaleButton(true);
  if (cta) slot.appendChild(cta);
  renderNextOpen();
}

// Knopf zum Fallabschluss: sobald alle Spuren gelöst sind; danach führt er zu Auflösung und Gutschein.
function finaleButton(afterSolved = false) {
  if (Object.keys(state.solved).length !== C.days.length) return null;
  if (!state.finale) return button('btn finale-cta', '🗂️ Alle Spuren gesammelt – Fall abschließen', showFile);
  return afterSolved ? button('btn finale-cta', '🎟️ Auflösung und Gutschein ansehen', showFile) : null;
}

function renderNextOpen() {
  const elNext = $('nextOpen');
  if (!elNext) return;
  const now = new Date();
  const first = C.days[0].day, last = C.days[C.days.length - 1].day;
  const today = unlockedDay();
  if (TEST_MODE) { elNext.textContent = ''; return; }
  if (now.getMonth() !== 11 || today < first) {
    elNext.textContent = `Die erste Akte öffnet sich am ${first}. Dezember.`;
  } else if (today < last) {
    const mid = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const mins = Math.max(1, Math.round((mid - now) / 60000));
    const h = Math.floor(mins / 60), m = mins % 60;
    elNext.textContent = `Nächste Akte in ${h ? `${h} Std. ` : ''}${m} Min.`;
  } else {
    elNext.textContent = 'Alle Akten liegen auf dem Tisch.';
  }
}

// ---------- Türchen ----------
const ICON = { document: '📄', witnesses: '👥', note: '📝', suspects: '🕵️' };

function renderDoors() {
  const grid = $('calendar');
  grid.innerHTML = '';
  C.days.forEach((d, i) => {
    const door = el('button', 'door');
    door.type = 'button';
    door.dataset.day = d.day;
    door.dataset.tone = String(i % 4);
    const open = isUnlocked(d);
    const solved = !!state.solved[d.day];
    door.innerHTML = `
      <span class="door-back">
        <span class="peek">${ICON[d.evidence.kind] || '🔍'}</span>
        <span class="peek-title"></span>
        <span class="mini-stamp">Gelöst</span>
      </span>
      <span class="door-front">${open ? '' : '<span class="lock" aria-hidden="true">🔒</span>'}<span class="num">${d.day}</span></span>`;
    door.querySelector('.peek-title').textContent = d.title;
    door.setAttribute('aria-label', `Tag ${d.day}: ${d.title}${solved ? ' (gelöst)' : open ? '' : ' (noch verschlossen)'}`);
    if (state.opened.includes(d.day)) door.classList.add('opened');
    if (solved) door.classList.add('solved');
    if (!open) {
      door.classList.add('locked');
      door.addEventListener('click', () => { door.classList.remove('shake'); void door.offsetWidth; door.classList.add('shake'); });
    } else {
      door.addEventListener('click', () => openDay(d));
    }
    grid.appendChild(door);
  });
}

function openDay(d) {
  const door = document.querySelector(`.door[data-day='${d.day}']`);
  lastFocus = door;
  if (state.opened.includes(d.day)) return showDay(d);
  state.opened.push(d.day);
  save();
  if (door) door.classList.add('opened');
  renderHeader();
  setTimeout(() => showDay(d), reduceMotion() ? 0 : 650);
}

// ---------- Bausteine ----------
function renderStory(text, cls = 'story') {
  const wrap = el('div', cls);
  String(text).trim().split(/\n\s*\n/).forEach((para) => wrap.appendChild(el('p', null, para.trim())));
  return wrap;
}

function visibleCast() {
  const open = unlockedDay();
  return (C.cast || []).filter((p) => (p.day || 1) <= open || state.opened.includes(p.day || 1));
}

function renderCast(cast) {
  const sec = el('section', 'cast');
  sec.appendChild(el('div', 'section-label', 'Beteiligte'));
  const list = el('div', 'cast-list');
  cast.forEach((p) => {
    const card = el('div', 'cast-card');
    card.appendChild(el('span', 'cast-initial', p.name.replace(/^(Der|Die|Das)\s+/i, '').charAt(0)));
    const txt = el('div');
    txt.appendChild(el('strong', null, p.name));
    txt.appendChild(el('span', null, p.role));
    card.appendChild(txt);
    list.appendChild(card);
  });
  sec.appendChild(list);
  return sec;
}

function renderEvidence(ev) {
  const wrap = el('section', 'evidence');
  wrap.appendChild(el('div', 'section-label', ev.label));
  if (ev.kind === 'document') {
    // Fließtext-Zeilen zusammenziehen (lange Zeile + Fortsetzung in Kleinschreibung),
    // Listen, Quittungszeilen und Überschriften behalten ihre Umbrüche.
    // Tabellen (Spalten mit mehreren Leerzeichen oder Strichen) bleiben exakt, Fließtext wird umbrochen.
    const isTable = /\S {2,}\S|[|│┃]/.test(ev.text);
    const text = isTable ? ev.text : ev.text.replace(/([^\n]{40,})\n(?=[a-zäöüß(„])/g, '$1 ');
    const pre = el('pre', isTable ? 'paper table' : 'paper', text);
    if (isTable) {
      const sc = el('div', 'paper-scroll');
      sc.appendChild(pre);
      wrap.appendChild(sc);
      wrap.appendChild(el('p', 'scroll-hint', '↔ Tabelle seitlich wischen'));
    } else {
      wrap.appendChild(pre);
    }
  } else if (ev.kind === 'note') {
    const n = el('div', 'paper note-paper');
    n.appendChild(el('div', 'cipher', ev.text));
    if (ev.footnote) n.appendChild(el('div', 'pencil', ev.footnote));
    wrap.appendChild(n);
  } else if (ev.kind === 'witnesses' || ev.kind === 'suspects') {
    const list = el('div', ev.kind === 'suspects' ? 'cards suspects' : 'cards');
    ev.items.forEach((it) => {
      const c = el('article', 'card');
      c.appendChild(el('h3', null, it.name));
      c.appendChild(el('p', null, ev.kind === 'witnesses' ? `„${it.text}“` : it.text));
      list.appendChild(c);
    });
    wrap.appendChild(list);
  }
  return wrap;
}

function stamp(text = 'Gelöst') {
  const s = el('div', 'stamp', text);
  if (!reduceMotion()) s.classList.add('stamp-in');
  return s;
}

function renderSolution(box, sol, animate) {
  box.innerHTML = '';
  box.className = 'task solved-box';
  const s = stamp();
  if (!animate) s.classList.remove('stamp-in');
  box.appendChild(s);
  box.appendChild(el('div', 'solved-head', 'Spur gelöst'));
  box.appendChild(el('p', null, sol.text));
  if (sol.letter) {
    const l = el('div', 'clue-letter');
    l.appendChild(el('span', null, 'Spurenbuchstabe für die Fallakte'));
    l.appendChild(el('strong', null, sol.letter));
    box.appendChild(l);
  }
}

// ---------- Sheet (Vollbild-Ansicht) ----------
function openSheet(labelText, draw, footer) {
  body.innerHTML = '';
  foot.innerHTML = '';
  label.textContent = labelText;
  draw(body);
  foot.hidden = !footer;
  if (footer) footer(foot);
  currentView = () => openSheet(labelText, draw, footer);
  if (modal.getAttribute('aria-hidden') !== 'false') {
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    closeBtn.focus({ preventScroll: true });
  }
  body.scrollTop = 0;
}
function closeSheet() {
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  currentView = null;
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}

// ---------- Tagesansicht ----------
function showDay(d) {
  const i = dayIndex(d.day);
  const prev = C.days[i - 1], next = C.days[i + 1];

  openSheet(`Tag ${d.day} · ${d.title}`, (b) => {
    const h = el('h2', null, d.title);
    h.id = 'modalTitle';
    b.appendChild(h);
    if (d.story) b.appendChild(renderStory(d.story));
    if (d.note) b.appendChild(el('p', 'day-note', `📌 ${d.note}`));
    b.appendChild(renderEvidence(d.evidence));

    const box = el('section', 'task');
    b.appendChild(box);
    if (state.solved[d.day]) {
      renderSolution(box, state.solved[d.day], false);
      box.prepend(el('p', 'task-q', d.task.question));
      const cta = finaleButton();
      if (cta) box.appendChild(cta);
      return;
    }
    renderTask(d, box);
  }, (f) => {
    const p = button('nav-btn', prev ? `← Tag ${prev.day}` : '', () => prev && showDay(prev));
    p.disabled = !prev || !isUnlocked(prev);
    if (!prev) p.style.visibility = 'hidden';
    const n = button('nav-btn', next ? `Tag ${next.day} →` : '', () => next && openDay(next));
    n.disabled = !next || !isUnlocked(next);
    if (!next) n.style.visibility = 'hidden';
    if (next && !isUnlocked(next)) n.textContent = `Tag ${next.day} 🔒`;
    f.append(p, button('nav-btn notes-btn', '✏️ Notizen', () => showNotes(true)), n);
  });
}

function renderTask(d, box) {
  box.appendChild(el('div', 'task-label', 'Eure Aufgabe'));
  box.appendChild(el('p', 'task-q', d.task.question));
  const msg = el('p', 'task-msg');
  msg.setAttribute('aria-live', 'polite');

  async function attempt(value, source) {
    if (!String(value).trim()) return;
    msg.textContent = 'Prüfe …';
    msg.className = 'task-msg';
    const sol = await tryUnlock(d.task.lock, value);
    if (sol) {
      state.solved[d.day] = sol;
      save();
      renderSolution(box, sol, true);
      box.prepend(el('p', 'task-q', d.task.question));
      confetti();
      buzz([30, 40, 30]);
      renderHeader();
      markSolved(d.day);
      const cta = finaleButton();
      if (cta) box.appendChild(cta);
    } else {
      msg.textContent = 'Leider nicht. Schaut euch das Beweisstück nochmal genau an.';
      msg.className = 'task-msg wrong';
      buzz(120);
      const t = source || box;
      t.classList.remove('shake'); void t.offsetWidth; t.classList.add('shake');
    }
  }

  if (d.task.type === 'choice') {
    const opts = el('div', 'choices');
    d.task.choices.forEach((c) => {
      const b = button('choice', c);
      b.addEventListener('click', () => attempt(c, b));
      opts.appendChild(b);
    });
    box.appendChild(opts);
  } else {
    const form = el('form', 'answer');
    const input = el('input');
    input.type = 'text';
    input.placeholder = d.task.placeholder || 'Antwort';
    input.autocomplete = 'off';
    input.setAttribute('autocapitalize', 'off');
    input.setAttribute('enterkeyhint', 'done');
    input.setAttribute('aria-label', 'Antwort');
    const btn = el('button', 'btn', 'Prüfen');
    btn.type = 'submit';
    form.append(input, btn);
    form.addEventListener('submit', (e) => { e.preventDefault(); attempt(input.value, input); });
    box.appendChild(form);
  }
  box.appendChild(msg);
  box.appendChild(renderHints(d));
}

// Tipps mit Schutz vor versehentlichem Aufdecken (zweimal tippen)
function renderHints(d) {
  const wrap = el('div', 'hints');
  const list = el('ol', 'hint-list');
  const hb = button('btn btn-ghost hint-btn');
  let armedTimer = null;
  function draw() {
    const n = state.hints[d.day] || 0;
    list.innerHTML = '';
    d.task.hints.slice(0, n).forEach((t) => list.appendChild(el('li', null, t)));
    hb.classList.remove('armed');
    hb.textContent = n < d.task.hints.length ? `💡 Tipp ${n + 1} von ${d.task.hints.length} aufdecken` : 'Alle Tipps aufgedeckt';
    hb.disabled = n >= d.task.hints.length;
  }
  hb.addEventListener('click', () => {
    if (!hb.classList.contains('armed')) {
      hb.classList.add('armed');
      hb.textContent = 'Wirklich? Nochmal tippen';
      clearTimeout(armedTimer);
      armedTimer = setTimeout(draw, 3000);
      return;
    }
    clearTimeout(armedTimer);
    state.hints[d.day] = (state.hints[d.day] || 0) + 1;
    save();
    draw();
  });
  draw();
  wrap.append(list, hb);
  return wrap;
}

function markSolved(day) {
  const door = document.querySelector(`.door[data-day='${day}']`);
  if (door) door.classList.add('solved');
}

// ---------- Notizblock ----------
function showNotes(fromDay) {
  const back = fromDay && currentView;
  openSheet('Notizblock', (b) => {
    b.appendChild(el('h2', null, 'Eure Notizen'));
    b.appendChild(el('p', 'muted', 'Schreibt hier Ergebnisse und Gedanken auf – ihr werdet sie an späteren Tagen brauchen. Wird automatisch auf diesem Gerät gespeichert.'));
    const ta = el('textarea', 'notes');
    ta.value = readNotes();
    ta.placeholder = 'Tag 1: …';
    ta.setAttribute('aria-label', 'Notizen');
    const status = el('p', 'notes-status');
    let t;
    ta.addEventListener('input', () => {
      writeNotes(ta.value);
      status.textContent = 'Gespeichert ✓';
      clearTimeout(t);
      t = setTimeout(() => { status.textContent = ''; }, 1500);
    });
    b.append(ta, status);
    setTimeout(() => ta.focus({ preventScroll: true }), 50);
  }, back ? (f) => f.append(button('nav-btn', '← Zurück zur Akte', back)) : null);
}

// ---------- Anleitung ----------
function renderHelp() {
  const sec = el('section', 'help');
  sec.appendChild(el('div', 'section-label', 'So ermittelt ihr'));
  const steps = [
    ['📖', 'Lesen', 'Jeden Tag öffnet sich eine Akte: Erzähltext und Beweisstück. Lest genau – auch das Kleingedruckte.'],
    ['✏️', 'Notieren', 'Schreibt Ergebnisse in den Notizblock. Spätere Tage bauen auf früheren auf.'],
    ['🔑', 'Lösen', 'Tippt eure Antwort ein. Schreibweise, Groß-/Kleinschreibung und Umlaute sind egal.'],
    ['💡', 'Tipps', 'Drei Tipps pro Tag, zum Aufdecken zweimal tippen. Der dritte verrät fast alles.'],
    ['🗂️', 'Abschließen', 'Jede gelöste Spur gibt einen Buchstaben. Zusammengesetzt lösen sie den Fall in der Fallakte.'],
  ];
  const ol = el('ol', 'help-steps');
  steps.forEach(([icon, title, text]) => {
    const li = el('li');
    li.appendChild(el('span', 'help-icon', icon));
    const t = el('div');
    t.appendChild(el('strong', null, title));
    t.appendChild(el('span', null, text));
    li.appendChild(t);
    ol.appendChild(li);
  });
  sec.appendChild(ol);
  return sec;
}

function showHelp() {
  lastFocus = $('helpBtn');
  openSheet('Anleitung', (b) => {
    b.appendChild(el('h2', null, 'So funktioniert’s'));
    b.appendChild(renderHelp());
  }, null);
}

// ---------- Prolog ----------
function showPrologue() {
  lastFocus = $('prologBtn') || lastFocus;
  state.prologueSeen = true; save();
  openSheet('Prolog', (b) => {
    const h = el('h2', null, C.title);
    h.id = 'modalTitle';
    b.appendChild(h);
    b.appendChild(renderStory(C.prologue, 'story prologue'));
    const cast = visibleCast();
    if (cast.length) b.appendChild(renderCast(cast));
    b.appendChild(renderHelp());
  }, (f) => {
    const first = C.days[0];
    f.append(button('btn wide', isUnlocked(first) ? `Akte ${first.day} öffnen →` : 'Zur Ermittlung', () => {
      if (isUnlocked(first) && !state.solved[first.day]) openDay(first); else closeSheet();
    }));
  });
}

// ---------- Fallakte (Pinnwand) + Finale ----------
function showFile() {
  lastFocus = $('fileBtn');
  openSheet('Fallakte', (b) => {
    const h = el('h2', null, C.title);
    h.id = 'modalTitle';
    b.appendChild(h);

    const board = el('div', 'board');
    C.days.forEach((d, i) => {
      const s = state.solved[d.day];
      const card = el('article', 'pin-card' + (s ? '' : ' empty'));
      card.style.setProperty('--tilt', `${((i % 3) - 1) * 0.8}deg`);
      card.appendChild(el('span', 'pin'));
      card.appendChild(el('strong', null, `Tag ${d.day} · ${d.title}`));
      card.appendChild(el('p', null, s ? s.text : isUnlocked(d) ? 'Noch nicht gelöst.' : 'Akte noch verschlossen.'));
      if (s && s.letter) card.appendChild(el('em', 'pin-letter', s.letter));
      if (isUnlocked(d)) {
        card.classList.add('clickable');
        card.addEventListener('click', () => { lastFocus = $('fileBtn'); showDay(d); });
      }
      board.appendChild(card);
    });
    b.appendChild(board);

    const cast = visibleCast();
    if (cast.length) b.appendChild(renderCast(cast));

    const fin = el('section', 'task finale');
    b.appendChild(fin);
    if (state.finale) {
      renderReveal(fin, state.finale, false);
    } else if (Object.keys(state.solved).length < C.days.length) {
      fin.appendChild(el('div', 'task-label', 'Abschluss'));
      fin.appendChild(el('p', 'task-q', 'Löst erst alle Spuren, dann könnt ihr den Fall hier abschließen.'));
    } else {
      fin.appendChild(el('div', 'task-label', 'Letzte Frage'));
      fin.appendChild(el('p', 'task-q', C.finale.question));
      const letters = el('div', 'codeword in-file');
      C.days.filter((d) => d.task.hasLetter).forEach((d) => letters.appendChild(el('span', 'slot filled', state.solved[d.day].letter)));
      fin.appendChild(letters);
      const form = el('form', 'answer');
      const input = el('input');
      input.placeholder = 'Lösungswort';
      input.autocomplete = 'off';
      input.setAttribute('autocapitalize', 'off');
      input.setAttribute('aria-label', 'Lösungswort');
      const btn = el('button', 'btn', 'Fall abschließen');
      btn.type = 'submit';
      form.append(input, btn);
      const msg = el('p', 'task-msg');
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        msg.textContent = 'Prüfe …';
        msg.className = 'task-msg';
        const r = await tryUnlock(C.finale.lock, input.value);
        if (r) {
          state.finale = r; save();
          renderReveal(fin, r, true); renderHeader(); confetti(160); buzz([40, 60, 40, 60, 80]);
        } else {
          msg.textContent = 'Das ist es noch nicht. Die Buchstaben stehen oben – in welcher Reihenfolge ergeben sie Sinn?';
          msg.className = 'task-msg wrong';
          buzz(120);
          input.classList.remove('shake'); void input.offsetWidth; input.classList.add('shake');
        }
      });
      fin.append(form, msg);
    }
  }, null);
}

function renderReveal(box, r, animate) {
  box.innerHTML = '';
  box.className = 'task solved-box finale';
  const s = stamp('Fall gelöst');
  if (!animate) s.classList.remove('stamp-in');
  box.appendChild(s);
  box.appendChild(el('div', 'solved-head', r.title));
  box.appendChild(renderStory(r.text, 'story reveal'));
  if (C.voucherPatch) {
    patchedVoucher(r).then((v) => appendVoucher(box, v || r.voucher));
  } else {
    appendVoucher(box, r.voucher);
  }
}

function appendVoucher(box, voucher) {
  if (!voucher) return;
  const v = el('div', 'voucher');
  v.appendChild(el('div', 'voucher-tag', '🎟️ Gutschein'));
  v.appendChild(el('h3', null, voucher.title));
  v.appendChild(el('p', null, voucher.text));
  if (voucher.calendar) v.appendChild(renderCalendarAdd(voucher));
  box.appendChild(v);
}

// Nachträglich geänderter Gutschein (cases/<fall>-extra.js): Schlüssel ist der Auflösungstext des Finales,
// also erst nach der richtigen Antwort lesbar. Siehe tools/voucher-patch.mjs.
async function patchedVoucher(r) {
  try {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(r.text));
    const key = await crypto.subtle.importKey('raw', digest, 'AES-GCM', false, ['decrypt']);
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(C.voucherPatch.iv) }, key, unb64(C.voucherPatch.ct));
    return JSON.parse(new TextDecoder().decode(plain));
  } catch {
    return null;
  }
}

// ---------- Gutschein als Kalendereintrag (.ics) ----------
function renderCalendarAdd(voucher) {
  const cal = voucher.calendar;
  const wrap = el('div', 'voucher-cal');
  const label = el('label', 'voucher-cal-label', 'Wann löst ihr ihn ein?');
  const input = el('input');
  input.type = 'datetime-local';
  input.value = cal.start;
  input.id = `cal-${C.id}`;
  label.htmlFor = input.id;
  const btn = button('btn voucher-cal-btn', '📅 In den Kalender eintragen', () => {
    const ics = buildIcs(cal, voucher.text, input.value || cal.start);
    const name = `gutschein-${C.id}.ics`;
    // iPhone/iPad: Kalender-Daten direkt öffnen → iOS zeigt „Zum Kalender hinzufügen“
    if (/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
      location.href = `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
      return;
    }
    // Sonst als Datei laden (öffnet sich am Rechner bzw. Android mit der Kalender-App)
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    const a = el('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  });
  wrap.append(label, input, btn);
  return wrap;
}

function buildIcs(cal, text, startLocal) {
  const [d, t] = startLocal.split('T');
  const [y, mo, da] = d.split('-').map(Number);
  const [h, mi] = t.split(':').map(Number);
  const start = new Date(y, mo - 1, da, h, mi);
  const end = new Date(start.getTime() + (cal.minutes || 120) * 60000);
  const pad = (n) => String(n).padStart(2, '0');
  // Ohne Zeitzone („floating“): gilt zur gleichen Uhrzeit, egal ob in Edinburgh oder zu Hause
  const local = (x) => `${x.getFullYear()}${pad(x.getMonth() + 1)}${pad(x.getDate())}T${pad(x.getHours())}${pad(x.getMinutes())}00`;
  const now = new Date();
  const utc = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;
  const esc = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Die Akte Dezember//Advent//DE', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${C.id}-gutschein-${utc}@akte-dezember`,
    `DTSTAMP:${utc}`,
    `DTSTART:${local(start)}`,
    `DTEND:${local(end)}`,
    `SUMMARY:${esc(cal.title)}`,
    cal.location ? `LOCATION:${esc(cal.location)}` : null,
    `DESCRIPTION:${esc(`${text}\n\nEingelöst mit dem Gutschein aus „${C.title}“ – Die Akte Dezember.`)}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(cal.title)}`, 'TRIGGER:-PT2H', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR',
  ].filter(Boolean);
  // Zeilen nach RFC 5545 auf höchstens 75 Byte falten, ohne Zeichen (Umlaute, Emoji) zu zerteilen
  const enc = new TextEncoder();
  const fold = (line) => {
    const out = [];
    let cur = '', bytes = 0;
    for (const ch of line) {
      const n = enc.encode(ch).length;
      if (bytes + n > (out.length ? 74 : 75)) { out.push(cur); cur = ''; bytes = 0; }
      cur += ch; bytes += n;
    }
    out.push(cur);
    return out.join('\r\n ');
  };
  return lines.map(fold).join('\r\n') + '\r\n';
}

// ---------- Konfetti ----------
function confetti(n = 70) {
  if (reduceMotion()) return;
  const colors = ['#e2b65c', '#9b2f2b', '#2f5d46', '#fff8ec', '#2d4478'];
  for (let i = 0; i < n; i++) {
    const p = el('i', 'confetti');
    p.style.left = `${50 + (Math.random() - 0.5) * 40}vw`;
    p.style.background = colors[i % colors.length];
    p.style.setProperty('--dx', `${(Math.random() - 0.5) * 70}vw`);
    p.style.setProperty('--rot', `${Math.random() * 720 - 360}deg`);
    p.style.animationDelay = `${Math.random() * 0.15}s`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1800);
  }
}

// ---------- Ereignisse ----------
closeBtn.addEventListener('click', closeSheet);
modal.addEventListener('click', (e) => { if (e.target === modal) closeSheet(); });
document.addEventListener('keydown', (e) => {
  if (modal.getAttribute('aria-hidden') !== 'false') return;
  if (e.key === 'Escape') closeSheet();
  if (e.target.matches('input, textarea')) return;
  const navs = foot.querySelectorAll('.nav-btn');
  if (e.key === 'ArrowLeft' && navs[0] && !navs[0].disabled) navs[0].click();
  if (e.key === 'ArrowRight' && navs[2] && !navs[2].disabled) navs[2].click();
});

$('fileBtn').addEventListener('click', showFile);
$('notesBtn').addEventListener('click', () => { lastFocus = $('notesBtn'); showNotes(false); });
$('helpBtn').addEventListener('click', showHelp);
const prologBtn = $('prologBtn');
if (!C.prologue || unlockedDay() < C.days[0].day) prologBtn.hidden = true;
else prologBtn.addEventListener('click', showPrologue);

const resetBtn = $('resetBtn');
if (resetBtn) {
  if (!TEST_MODE) resetBtn.hidden = true;
  resetBtn.addEventListener('click', () => {
    if (!confirm('Fortschritt in diesem Fall wirklich zurücksetzen? (Notizen bleiben erhalten)')) return;
    state = fresh(); save(); renderHeader(); renderDoors();
  });
}

// ---------- Start ----------
renderHeader();
renderDoors();
setInterval(renderNextOpen, 60000);

// Direktlink vom Kalender: case.html?tag=N öffnet die Akte des Tages
const params = new URLSearchParams(location.search);
const back = $('backLink');
if (back && params.get('preview') === '1') back.href = 'index.html?preview=1';
const deepDay = C.days.find((d) => String(d.day) === params.get('tag'));
const wantsPrologue = C.prologue && unlockedDay() >= C.days[0].day && !state.prologueSeen;
if (wantsPrologue && (!deepDay || deepDay === C.days[0])) setTimeout(showPrologue, 400);
else if (deepDay && isUnlocked(deepDay)) setTimeout(() => openDay(deepDay), 300);

if ('serviceWorker' in navigator) {
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
