import { live } from '../server/live.mjs';

/** Runs once a day by the Vercel timer, which sends the secret by itself. */
export default async function handler(req, res) {
  const { CRON_SECRET } = process.env;
  if (!CRON_SECRET || req.headers.authorization !== `Bearer ${CRON_SECRET}`) return res.status(401).end();
  try { return res.status(200).json({ removed: await live().db.dropUnconfirmed() }); } catch (error) {
    console.error('cleanup', error?.code ?? error?.message);
    return res.status(500).end();
  }
}
