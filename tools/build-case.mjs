// Baut aus einer Quelldatei (mit Klartext-Lösungen) die veröffentlichbare Fall-Datei.
// Lösungen und Auflösungen werden mit der richtigen Antwort als Schlüssel verschlüsselt (PBKDF2 + AES-GCM).
// Ohne die richtige Antwort lassen sie sich nicht lesen – auch nicht im Quellcode der Website.
//
// Aufruf:  node tools/build-case.mjs faelle-quelle/testfall.mjs
// Ergebnis: html/cases/<id>.js

import { webcrypto as crypto } from 'node:crypto';
import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const ITERATIONS = 50000;
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// MUSS identisch zu normalize() in html/case.js sein
export function normalize(s) {
  return String(s).toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]/g, '');
}

const b64 = (buf) => Buffer.from(buf).toString('base64');

async function deriveKey(answer, salt) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(normalize(answer)), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256' },
    base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
}

async function lock(answers, payload) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const variants = [...new Set(answers.map(normalize))];
  const plain = new TextEncoder().encode(JSON.stringify(payload));
  const locks = [];
  for (const v of variants) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveKey(v, salt);
    const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plain);
    locks.push({ iv: b64(iv), ct: b64(ct) });
  }
  // Reihenfolge mischen, damit man nicht an der Position erkennt, welche Variante "die eigentliche" ist
  locks.sort(() => Math.random() - 0.5);
  return { salt: b64(salt), iterations: ITERATIONS, locks };
}

const src = process.argv[2];
if (!src) { console.error('Aufruf: node tools/build-case.mjs <quelldatei>'); process.exit(1); }
const { default: c } = await import(pathToFileURL(resolve(src)).href);
const { default: CALENDAR } = await import(pathToFileURL(resolve(dirname(resolve(src)), 'gutscheine-kalender.mjs')).href).catch(() => ({ default: {} }));

for (const d of c.days) {
  if (d.task.type === 'choice' && !d.task.answers.every(a => d.task.choices.includes(a))) {
    throw new Error(`Tag ${d.day}: Antwort ist keine der Auswahlmöglichkeiten`);
  }
}

const out = {
  id: c.id, title: c.title, subtitle: c.subtitle, intro: c.intro,
  prologue: c.prologue, cast: c.cast,
  days: await Promise.all(c.days.map(async (d) => ({
    day: d.day, title: d.title, story: d.story, evidence: d.evidence,
    task: {
      type: d.task.type, question: d.task.question, placeholder: d.task.placeholder,
      choices: d.task.choices, hints: d.task.hints, hasLetter: !!d.task.solution.letter,
      lock: await lock(d.task.answers, d.task.solution),
    },
  }))),
  finale: { question: c.finale.question, lock: await lock(c.finale.answers, withCalendar(c.id, c.finale.reveal)) },
};

// Kalendereintrag aus faelle-quelle/gutscheine-kalender.mjs in den (verschlüsselten) Gutschein legen
function withCalendar(id, reveal) {
  const cal = CALENDAR[id];
  if (!reveal.voucher || !cal) return reveal;
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(cal.start)) throw new Error(`Kalender ${id}: start muss JJJJ-MM-TTTHH:MM sein`);
  return { ...reveal, voucher: { ...reveal.voucher, calendar: cal } };
}

mkdirSync(resolve(root, 'html/cases'), { recursive: true });
const target = resolve(root, `html/cases/${c.id}.js`);
writeFileSync(target,
  `// Automatisch erzeugt aus ${src} – nicht von Hand bearbeiten.\n` +
  `window.CASES = window.CASES || {};\nwindow.CASES[${JSON.stringify(c.id)}] = ${JSON.stringify(out, null, 1)};\n`);
console.log(`✓ ${target} (${c.days.length} Tage)`);
