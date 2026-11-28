// POST /api/push-test { subscription } – schickt sofort eine Testnachricht, aber nur an dieses eine Handy
import { handler, HttpError, readJson, checkSubscription, sendTo } from './_lib.js';

export default handler(async (req) => {
  if (req.method !== 'POST') throw new HttpError(405, 'Nur POST');
  const sub = checkSubscription((await readJson(req)).subscription);
  const result = await sendTo(sub, {
    title: '🔔 Mitteilungen sind an',
    body: 'Ab dem 1. Dezember meldet sich hier jeden Morgen um 9 Uhr die neue Akte.',
    url: 'index.html',
    tag: 'akte-test',
  });
  if (result !== 'ok') throw new HttpError(502, `Senden fehlgeschlagen (${result})`);
  return { ok: true };
});
