// POST   /api/subscribe  { subscription }  – Handy für die tägliche Nachricht anmelden
// DELETE /api/subscribe  { endpoint }      – wieder abmelden
import { handler, HttpError, readJson, checkSubscription, saveSubscription, removeSubscription } from './_lib.js';

export default handler(async (req) => {
  const body = await readJson(req);
  if (req.method === 'POST') {
    await saveSubscription(checkSubscription(body.subscription));
    return { ok: true };
  }
  if (req.method === 'DELETE') {
    if (typeof body.endpoint !== 'string') throw new HttpError(400, 'endpoint fehlt');
    await removeSubscription(body.endpoint);
    return { ok: true };
  }
  throw new HttpError(405, 'Nur POST oder DELETE');
});
