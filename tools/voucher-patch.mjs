// Ersetzt den Gutschein eines fertig gebauten Falls, ohne den Fall neu zu bauen.
// Der neue Gutschein wird mit dem Auflösungstext des Finales verschlüsselt: Lesbar wird er erst,
// wenn das Finale mit irgendeiner richtigen Antwortvariante gelöst ist.
//
//   node tools/voucher-patch.mjs <fall> "<eine richtige Finalantwort>" <gutschein.json>
//
// Gibt das Objekt für `window.CASES[<fall>].voucherPatch` aus (gehört in html/cases/<fall>-extra.js).
// gutschein.json: { "title", "text", "calendar": { "title", "location", "start", "minutes" } }
import { readFileSync } from 'node:fs';
import { webcrypto as crypto } from 'node:crypto';

const [id, answer, file] = process.argv.slice(2);
if (!id || !answer || !file) {
  console.error('Aufruf: node tools/voucher-patch.mjs <fall> "<Finalantwort>" <gutschein.json>');
  process.exit(1);
}

globalThis.window = {};
await import(new URL(`../html/cases/${id}.js`, import.meta.url));
const lock = window.CASES[id].finale.lock;

const b64 = (u) => Buffer.from(u).toString('base64');
const unb64 = (s) => Uint8Array.from(Buffer.from(s, 'base64'));
const normalize = (s) => String(s).toLowerCase()
  .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .normalize('NFKD').replace(/[̀-ͯ]/g, '')
  .replace(/[^a-z0-9]/g, '');

const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(normalize(answer)), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey(
  { name: 'PBKDF2', salt: unb64(lock.salt), iterations: lock.iterations, hash: 'SHA-256' },
  base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
let reveal = null;
for (const l of lock.locks) {
  try {
    reveal = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(l.iv) }, key, unb64(l.ct))));
    break;
  } catch { /* andere Variante */ }
}
if (!reveal) { console.error('Diese Antwort öffnet das Finale nicht.'); process.exit(1); }

const voucher = JSON.parse(readFileSync(file, 'utf8'));
const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(reveal.text));
const vkey = await crypto.subtle.importKey('raw', digest, 'AES-GCM', false, ['encrypt']);
const iv = crypto.getRandomValues(new Uint8Array(12));
const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, vkey, new TextEncoder().encode(JSON.stringify(voucher)));
console.log(JSON.stringify({ iv: b64(iv), ct: b64(new Uint8Array(ct)) }, null, 1));
