// Startseite: 24 Türchen über die vier Fälle der Staffel.
// Ein Türchen führt zur passenden Fallseite und öffnet dort direkt die Akte des Tages.
// Testen: ?preview=1 an die Adresse hängen (alle Türchen offen).

const S = window.SEASON;

// Reihenfolge im Raster (gemischt wie bei einem echten Kalender) und Sonderformate
const ORDER = [7, 18, 3, 12, 22, 1, 15, 9, 24, 5, 20, 11, 2, 16, 13, 8, 21, 4, 19, 10, 14, 6, 23, 17];
const SIZES = { 24: 'big', 6: 'wide', 13: 'wide', 18: 'wide', 3: 'tall', 16: 'tall' };

const $ = (id) => document.getElementById(id);
const modal = $('modal'), modalContent = $('modalContent'), modalDay = $('modalDay'), closeBtn = $('closeBtn');
const now = new Date();
const YEAR = now.getFullYear();
let lastFocus = null;

const isPreview = () => new URLSearchParams(location.search).get('preview') === '1';
function todayDay() {
  if (isPreview()) return 31;
  return now.getMonth() === 11 ? now.getDate() : 0;
}
const caseIndex = (c) => S.cases.indexOf(c);

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

function caseUrl(c, day) {
  const p = new URLSearchParams();
  if (day) p.set('tag', day);
  if (isPreview()) p.set('preview', '1');
  const q = p.toString();
  return c.page + (q ? `?${q}` : '');
}

// ---------- Türchen ----------
function loadCalendar() {
  const unlocked = todayDay();
  const progress = Object.fromEntries(S.cases.map((c) => [c.id, S.progress(c.id)]));

  ORDER.forEach((day) => {
    const c = S.caseForDay(day);
    const p = progress[c.id];
    const door = el('button', 'door');
    door.type = 'button';
    if (SIZES[day]) door.classList.add(SIZES[day]);
    door.dataset.day = day;
    door.dataset.tone = String(caseIndex(c));

    const canOpen = day <= unlocked;
    const solved = p.solved.includes(day);
    door.innerHTML = `
      <span class="door-back">
        <span class="peek">${solved ? '✅' : c.icon}</span>
        <span class="peek-case">Fall ${caseIndex(c) + 1}</span>
        <span class="peek-num">${day}</span>
      </span>
      <span class="door-front">
        ${day === 24 ? '<span class="star">★</span>' : ''}
        ${canOpen ? '' : '<span class="lock" aria-hidden="true">🔒</span>'}
        <span class="num">${day}</span>
      </span>
      ${!isPreview() && day === unlocked ? '<span class="today-tag">Heute</span>' : ''}`;
    door.setAttribute('aria-label', `Türchen ${day}, Fall ${caseIndex(c) + 1}: ${c.title}${solved ? ' (gelöst)' : canOpen ? '' : ' (noch verschlossen)'}`);

    if (p.opened.includes(day) || solved) door.classList.add('opened');
    if (solved) door.classList.add('solved');
    if (day === unlocked && !isPreview()) door.classList.add('today');

    if (!canOpen) {
      door.classList.add('locked');
      door.setAttribute('aria-disabled', 'true');
      door.addEventListener('click', () => {
        door.classList.remove('shake');
        void door.offsetWidth;
        door.classList.add('shake');
      });
    } else {
      door.addEventListener('click', () => openDoor(day, c, door));
    }
    $('calendar').appendChild(door);
  });
}

function openDoor(day, c, door) {
  lastFocus = door;
  if (!c.ready) return showNotReady(day, c);
  const alreadyOpen = door.classList.contains('opened');
  door.classList.add('opened');
  const delay = alreadyOpen || matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 700;
  setTimeout(() => { location.href = caseUrl(c, day); }, delay);
}

function showNotReady(day, c) {
  modalContent.innerHTML = '';
  modalDay.textContent = `${day}. Dezember`;
  const h = el('h2', null, `Fall ${caseIndex(c) + 1}: ${c.title}`);
  h.id = 'modalTitle';
  modalContent.append(h, el('p', 'note', 'Diese Akte wird gerade noch geschrieben. Schaut bald wieder vorbei 🕵️'));
  openModal();
}

// ---------- Kopfbereich ----------
function updateStatus() {
  const all = S.cases.map((c) => S.progress(c.id));
  const solved = all.reduce((n, p) => n + p.solved.length, 0);
  const casesDone = all.filter((p) => p.finale).length;
  $('year').textContent = YEAR;
  $('progressBar').style.width = `${(solved / 24) * 100}%`;
  document.querySelector('.progress').setAttribute('aria-valuenow', solved);
  $('progressLabel').textContent = `${solved} von 24 Akten gelöst · ${casesDone} von 4 Fällen abgeschlossen`;

  const cd = $('countdown');
  const msPerDay = 86400000;
  const today = new Date(YEAR, now.getMonth(), now.getDate());
  if (isPreview()) cd.textContent = 'Vorschau – alle Türchen sind offen';
  else if (now.getMonth() < 11) {
    const n = Math.round((new Date(YEAR, 11, 1) - today) / msPerDay);
    cd.textContent = n === 1 ? 'Morgen beginnt die Ermittlung ✨' : `Noch ${n} Tage bis zur ersten Akte`;
  } else if (now.getDate() < 24) {
    const n = 24 - now.getDate();
    cd.textContent = n === 1 ? 'Morgen ist Heiligabend 🎄' : `Noch ${n} Tage bis Heiligabend`;
  } else cd.textContent = 'Frohe Weihnachten 🎄';
}

// „Heute“-Karte: direkter Einstieg in die Akte des Tages
function renderToday() {
  const box = $('today');
  box.innerHTML = '';
  const day = todayDay();
  if (isPreview() || day < 1 || day > 24) { box.hidden = true; return; }
  const c = S.caseForDay(day);
  const p = S.progress(c.id);
  const solved = p.solved.includes(day);
  box.hidden = false;
  box.appendChild(el('span', 'today-icon', c.icon));
  const txt = el('div', 'today-text');
  txt.appendChild(el('span', 'eyebrow', `Heute · ${day}. Dezember`));
  txt.appendChild(el('strong', null, `Akte ${day} · Fall ${caseIndex(c) + 1}: ${c.title}`));
  txt.appendChild(el('span', 'today-sub', solved ? 'Gelöst ✓ – gut gemacht, Ermittler.' : day === c.from ? 'Ein neuer Fall beginnt.' : 'Eine neue Akte liegt auf dem Tisch.'));
  box.appendChild(txt);
  const a = el('a', 'btn', solved ? 'Ansehen' : 'Akte öffnen →');
  a.href = c.ready ? caseUrl(c, day) : '#';
  if (!c.ready) a.addEventListener('click', (e) => { e.preventDefault(); showNotReady(day, c); });
  box.appendChild(a);
}

// Fallübersicht
function renderSeason() {
  const wrap = $('seasonCases');
  const unlocked = todayDay();
  S.cases.forEach((c, i) => {
    const p = S.progress(c.id);
    const total = c.to - c.from + 1;
    const started = unlocked >= c.from;
    const card = el(started && c.ready ? 'a' : 'div', 'case-card');
    card.dataset.tone = String(i);
    if (started && c.ready) card.href = caseUrl(c);
    card.appendChild(el('span', 'case-icon', c.icon));
    const t = el('div', 'case-text');
    t.appendChild(el('span', 'case-week', `Fall ${i + 1} · ${c.from}.–${c.to}. Dezember`));
    t.appendChild(el('strong', null, c.title));
    t.appendChild(el('span', 'case-place', c.place));
    const bar = el('div', 'case-bar');
    const fill = el('span');
    fill.style.width = `${(p.solved.length / total) * 100}%`;
    bar.appendChild(fill);
    t.appendChild(bar);
    t.appendChild(el('span', 'case-state', p.finale ? 'Fall gelöst ✓'
      : !started ? `Beginnt am ${c.from}. Dezember`
        : !c.ready ? 'In Vorbereitung'
          : `${p.solved.length} von ${total} Akten gelöst`));
    card.appendChild(t);
    if (p.finale) card.appendChild(el('span', 'mini-stamp case-stamp', 'Gelöst'));
    wrap.appendChild(card);
  });
}

// ---------- Tägliche Erinnerung um 9 Uhr ----------
// Echte Push-Nachrichten bräuchten einen Server. Stattdessen: ein Kalender mit je einem Termin
// pro Türchen um 9:00 mit Hinweis. Das iPhone meldet sich dann jeden Morgen, auch offline.
const REMIND_KEY = 'reminders-added';
const REMIND_HOUR = 9;

function renderRemind() {
  const box = $('remind');
  const lastDay = new Date(YEAR, 11, 24, REMIND_HOUR);
  if (now > lastDay) { box.hidden = true; return; }
  box.hidden = false;
  box.innerHTML = '';
  box.appendChild(el('strong', 'remind-title', '⏰ Jeden Morgen um 9 Uhr an die neue Akte erinnert werden'));
  // Push-Zeile nur, wenn es den Push-Server gibt (Vercel). Auf GitHub Pages bleibt nur der Kalender.
  const pushRow = el('div', 'remind-row');
  pushRow.hidden = true;
  box.appendChild(pushRow);

  let added = false;
  try { added = localStorage.getItem(REMIND_KEY) === String(YEAR); } catch { /* ohne Speicher weiter */ }
  const calRow = el('div', 'remind-row');
  const calText = el('p', null, added
    ? '📅 Kalender-Erinnerungen sind eingetragen (funktionieren auch offline).'
    : '📅 Trägt 24 Termine um 9 Uhr mit Hinweis in den Kalender ein – das Handy meldet sich jeden Morgen, auch offline.');
  calRow.appendChild(calText);
  pushAvailable().then((ok) => {
    if (!ok) return;
    pushRow.hidden = false;
    renderPush(pushRow);
    if (!added) calText.textContent = '📅 Oder als Kalendertermine: 24 Termine um 9 Uhr mit Hinweis, funktioniert auch offline.';
  });
  const btn = el('button', added ? 'link-btn' : 'btn btn-quiet', added ? 'Erneut eintragen' : 'In den Kalender');
  btn.type = 'button';
  btn.addEventListener('click', () => {
    openIcs(buildReminderIcs(), 'akte-dezember-erinnerungen.ics');
    try { localStorage.setItem(REMIND_KEY, String(YEAR)); } catch { /* egal */ }
    setTimeout(renderRemind, 1500);
  });
  calRow.appendChild(btn);
  box.appendChild(calRow);
}

// ---------- Echte Push-Mitteilungen (über die Vercel-Funktionen in /api) ----------
const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;

async function api(path, method = 'GET', body) {
  const res = await fetch(`api/${path}`, {
    method, headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = {};
  try { data = await res.json(); } catch { /* keine JSON-Antwort */ }
  if (!res.ok || data.ok === false) throw new Error(data.error || (res.status === 404 ? 'Push-Server nicht erreichbar (nur in der Vercel-Version).' : `Fehler ${res.status}`));
  return data;
}

// Gibt es den Push-Server? (Nur bei Vercel. Ergebnis wird für den Seitenaufruf gemerkt.)
let pushCheck;
function pushAvailable() {
  if (!pushCheck) {
    pushCheck = fetch('api/push-key', { cache: 'no-store' })
      .then(async (r) => r.ok && (await r.json()).ok === true)
      .catch(() => false);
  }
  return pushCheck;
}

function keyToBytes(b64) {
  const s = atob((b64 + '='.repeat((4 - (b64.length % 4)) % 4)).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(s, (c) => c.charCodeAt(0));
}

async function currentSubscription() {
  const reg = await navigator.serviceWorker.ready;
  return reg.pushManager.getSubscription();
}

async function renderPush(row) {
  row.innerHTML = '';
  const text = el('p');
  const msg = el('p', 'remind-msg');
  row.append(text);
  const add = (label, cls, fn) => {
    const b = el('button', cls, label);
    b.type = 'button';
    b.addEventListener('click', async () => {
      b.disabled = true;
      msg.textContent = '…';
      try { await fn(); } catch (e) { msg.textContent = `⚠️ ${e.message}`; b.disabled = false; return; }
      b.disabled = false;
    });
    row.appendChild(b);
    return b;
  };
  row.after(msg);

  if (!pushSupported()) {
    text.textContent = isIOS() && !isStandalone()
      ? '🔔 Für Mitteilungen aufs Handy: In Safari auf Teilen → „Zum Home-Bildschirm“ tippen und den Kalender dann von dort öffnen.'
      : '🔔 Dieser Browser kann keine Mitteilungen empfangen. Nehmt die Kalender-Erinnerung.';
    return;
  }
  if (Notification.permission === 'denied') {
    text.textContent = '🔕 Mitteilungen sind blockiert. Erlauben unter Einstellungen → Mitteilungen → Advent.';
    return;
  }

  const sub = Notification.permission === 'granted' ? await currentSubscription().catch(() => null) : null;
  if (sub) {
    text.textContent = '🔔 Mitteilungen sind an. Ab dem 1. Dezember meldet sich das Handy um 9 Uhr.';
    add('Testnachricht', 'btn btn-quiet', async () => {
      await api('push-test', 'POST', { subscription: sub.toJSON() });
      msg.textContent = 'Gesendet – gleich sollte sie ankommen.';
    });
    add('Ausschalten', 'link-btn', async () => {
      await api('subscribe', 'DELETE', { endpoint: sub.endpoint }).catch(() => {});
      await sub.unsubscribe();
      msg.textContent = '';
      renderPush(row);
    });
    return;
  }

  text.textContent = '🔔 Als Mitteilung aufs Handy – jeden Tag mit direktem Link zur Akte.';
  add('Mitteilungen aktivieren', 'btn', async () => {
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') throw new Error('Ohne Erlaubnis geht es nicht. Ihr könnt es später erneut versuchen.');
    const { key } = await api('push-key');
    const reg = await navigator.serviceWorker.ready;
    const s = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyToBytes(key) });
    await api('subscribe', 'POST', { subscription: s.toJSON() });
    msg.textContent = 'Fertig! Tippt auf „Testnachricht“, um es auszuprobieren.';
    renderPush(row);
  });
}

function buildReminderIcs() {
  const pad = (n) => String(n).padStart(2, '0');
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const today = new Date(YEAR, now.getMonth(), now.getDate());
  const ev = [];
  for (let day = 1; day <= 24; day++) {
    const date = new Date(YEAR, 11, day);
    if (now.getMonth() === 11 && date < today) continue; // vergangene Tage weglassen
    const c = S.caseForDay(day);
    const i = caseIndex(c);
    const ymd = `${YEAR}12${pad(day)}`;
    const url = new URL(`${c.page}?tag=${day}`, location.href).href;
    const title = day === 24 ? '🎄 Akte 24 ist offen – das Finale'
      : day === c.from ? `🗂️ Akte ${day} ist offen – Fall ${i + 1} beginnt`
        : `🗂️ Akte ${day} ist offen – Fall ${i + 1}`;
    ev.push(
      'BEGIN:VEVENT',
      `UID:akte-dezember-${YEAR}-tag-${day}@akte-dezember`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${ymd}T${pad(REMIND_HOUR)}0000`,
      `DTEND:${ymd}T${pad(REMIND_HOUR)}1500`,
      `SUMMARY:${title}`,
      `DESCRIPTION:${icsEsc(`${c.title}\n${url}`)}`,
      `URL:${url}`,
      'TRANSP:TRANSPARENT',
      'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${icsEsc(title)}`, 'TRIGGER:PT0M', 'END:VALARM',
      'END:VEVENT');
  }
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Die Akte Dezember//Advent//DE', 'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH', 'X-WR-CALNAME:Die Akte Dezember', ...ev, 'END:VCALENDAR'];
  return lines.map(icsFold).join('\r\n') + '\r\n';
}

// Zeilen nach RFC 5545 auf höchstens 75 Byte falten, ohne Zeichen (Umlaute, Emoji) zu zerteilen
function icsFold(line) {
  const enc = new TextEncoder();
  const out = [];
  let cur = '', bytes = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    if (bytes + n > (out.length ? 74 : 75)) { out.push(cur); cur = ''; bytes = 0; }
    cur += ch; bytes += n;
  }
  out.push(cur);
  return out.join('\r\n ');
}

const icsEsc = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

function openIcs(ics, name) {
  // iPhone/iPad: Kalender-Daten direkt öffnen → iOS zeigt „Zum Kalender hinzufügen“
  if (/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
    location.href = `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
    return;
  }
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  const a = el('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

// ---------- Modal ----------
function openModal() {
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  closeBtn.focus();
}
function closeModal() {
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  if (lastFocus) lastFocus.focus();
}
closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal();
});

// Beim Zurückkommen von einer Fallseite (Zurück-Taste, bfcache) Stand neu zeichnen
addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });

loadCalendar();
updateStatus();
renderToday();
renderRemind();
renderSeason();

// Offline-Modus (Web-App): lädt alles einmal vor, damit der Kalender auch ohne Netz läuft
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => { /* ohne Offline-Modus weiter */ });
  });
}
