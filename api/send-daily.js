// GET /api/send-daily – schickt die Nachricht des Tages an alle angemeldeten Handys.
//
// Aufgerufen von
//  - Vercel Cron (vercel.json), der automatisch "Authorization: Bearer <CRON_SECRET>" mitschickt,
//  - optional cron-job.org um genau 9:00 mit ?key=<CRON_SECRET> (Vercel Hobby feuert nur irgendwann in der Stunde).
// Wer zuerst kommt, sendet. Eine Sperre in der Datenbank verhindert doppelte Nachrichten am selben Tag.
//
// Zum Testen: ?key=<CRON_SECRET>&day=7 schickt die Nachricht von Tag 7 sofort (ohne Sperre).
import { handler, HttpError, todayBerlin, messageFor, allSubscriptions, sendTo, db } from './_lib.js';

export default handler(async (req) => {
  const secret = process.env.CRON_SECRET;
  if (!secret) throw new HttpError(503, 'CRON_SECRET fehlt');
  const url = new URL(req.url, 'http://x');
  const given = (req.headers.authorization || '').replace(/^Bearer\s+/i, '') || url.searchParams.get('key');
  if (given !== secret) throw new HttpError(401, 'Nicht erlaubt');

  const t = todayBerlin();
  const forced = url.searchParams.get('day');
  const day = forced ? Number(forced) : t.month === 12 ? t.day : 0;
  const message = messageFor(day);
  if (!message) return { ok: true, skipped: `Heute (${t.iso}) ist kein Türchen-Tag` };

  if (!forced) {
    const fresh = await db().set(`push:sent:${t.iso}`, '1', { nx: true, ex: 3 * 86400 });
    if (!fresh) return { ok: true, skipped: 'Heute schon gesendet' };
  }

  const subs = await allSubscriptions();
  const results = await Promise.all(subs.map((s) => sendTo(s, message)));
  const count = (r) => results.filter((x) => x === r).length;
  return { ok: true, day, sent: count('ok'), removed: count('gone'), failed: results.length - count('ok') - count('gone') };
});
