// GET /api/push-key – öffentlicher Schlüssel, mit dem sich das Handy für Push-Mitteilungen anmeldet
import { handler, HttpError } from './_lib.js';

export default handler(async () => {
  const key = process.env.VAPID_PUBLIC_KEY;
  if (!key) throw new HttpError(503, 'Push ist noch nicht eingerichtet.');
  return { ok: true, key };
});
