// Gemeinsame Helfer für die Push-Funktionen (Dateien mit _ am Anfang sind bei Vercel keine eigene Route).
import webpush from 'web-push';
import { Redis } from '@upstash/redis';
import { createHash } from 'node:crypto';

// Muss zu html/season.js passen (Tage und Seiten der Fälle)
export const CASES = [
  { n: 1, title: 'Die Mary Celeste', from: 1, to: 6, page: 'fall1.html' },
  { n: 2, title: 'Das Verschwinden der Agatha Christie', from: 7, to: 13, page: 'fall2.html' },
  { n: 3, title: 'Der Santa-Claus-Bankraub', from: 14, to: 20, page: 'fall3.html' },
  { n: 4, title: 'Chaplins verschwundener Sarg', from: 21, to: 24, page: 'fall4.html' },
];

export const TIMEZONE = 'Europe/Berlin';
const SUBS = 'push:subs';

// Die Nachricht für einen Dezembertag
export function messageFor(day) {
  const c = CASES.find((x) => day >= x.from && day <= x.to);
  if (!c) return null;
  const title = day === 24 ? '🎄 Akte 24 ist offen – das Finale'
    : day === c.from ? `🗂️ Akte ${day} ist offen – Fall ${c.n} beginnt`
      : `🗂️ Akte ${day} ist offen`;
  const body = day === 24 ? `${c.title}: Heute wird der letzte Fall abgeschlossen.`
    : `Fall ${c.n}: ${c.title}. Eine neue Spur liegt auf dem Tisch.`;
  return { title, body, url: `${c.page}?tag=${day}`, tag: `akte-${day}` };
}

// Heutiges Datum in deutscher Zeit (Vercel rechnet in UTC)
export function todayBerlin(now = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
    timeZone: TIMEZONE, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23',
  }).formatToParts(now).map((x) => [x.type, x.value]));
  return { year: +p.year, month: +p.month, day: +p.day, hour: +p.hour, iso: `${p.year}-${p.month}-${p.day}` };
}

let redis;
export function db() {
  if (redis) return redis;
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw new HttpError(503, 'Datenbank ist noch nicht verbunden (Upstash Redis in Vercel hinzufügen).');
  redis = new Redis({ url, token });
  return redis;
}

// Nur für lokale Tests: Datenbank ersetzen
export function setDbForTests(client) { redis = client; }

let vapidReady = false;
export function push() {
  if (!vapidReady) {
    const { VAPID_PUBLIC_KEY: pub, VAPID_PRIVATE_KEY: priv, VAPID_SUBJECT: subject } = process.env;
    if (!pub || !priv) throw new HttpError(503, 'Push-Schlüssel fehlen (VAPID_PUBLIC_KEY / VAPID_PRIVATE_KEY in Vercel eintragen).');
    webpush.setVapidDetails(subject || 'https://vercel.app', pub, priv);
    vapidReady = true;
  }
  return webpush;
}

export class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

const idOf = (endpoint) => createHash('sha256').update(endpoint).digest('hex').slice(0, 32);

export function checkSubscription(sub) {
  const ok = sub && typeof sub.endpoint === 'string' && /^https:\/\//.test(sub.endpoint)
    && sub.keys && typeof sub.keys.p256dh === 'string' && typeof sub.keys.auth === 'string';
  if (!ok) throw new HttpError(400, 'Ungültiges Abo');
  return { endpoint: sub.endpoint, keys: { p256dh: sub.keys.p256dh, auth: sub.keys.auth } };
}

export async function saveSubscription(sub) {
  await db().hset(SUBS, { [idOf(sub.endpoint)]: JSON.stringify(sub) });
}

export async function removeSubscription(endpoint) {
  await db().hdel(SUBS, idOf(endpoint));
}

export async function allSubscriptions() {
  const all = (await db().hgetall(SUBS)) || {};
  // @upstash/redis wandelt JSON teils schon selbst um
  return Object.values(all).map((v) => (typeof v === 'string' ? JSON.parse(v) : v));
}

// Schickt eine Nachricht an ein Abo. Abgelaufene Abos (404/410) werden gelöscht.
export async function sendTo(sub, message) {
  try {
    await push().sendNotification(sub, JSON.stringify(message), { TTL: 6 * 3600, urgency: 'high' });
    return 'ok';
  } catch (e) {
    if (e.statusCode === 404 || e.statusCode === 410) {
      await removeSubscription(sub.endpoint);
      return 'gone';
    }
    return `error ${e.statusCode || e.message}`;
  }
}

export async function readJson(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body);
  const chunks = [];
  for await (const ch of req) chunks.push(ch);
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}

// Einheitliche Antworten und Fehler
export function handler(fn) {
  return async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    try {
      const out = await fn(req, res);
      if (!res.headersSent) res.status(200).json(out ?? { ok: true });
    } catch (e) {
      const status = e.status || 500;
      if (status === 500) console.error(e);
      res.status(status).json({ ok: false, error: status === 500 ? 'Serverfehler' : e.message });
    }
  };
}
