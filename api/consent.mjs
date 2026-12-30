import { requestPermission } from '../server/consent.mjs';
import { live } from '../server/live.mjs';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ state: 'error' });
  try {
    const { status, body } = await requestPermission({ authorization: req.headers.authorization, lang: req.body?.lang }, live());
    return res.status(status).json(body);
  } catch (error) {
    console.error('consent', error?.code ?? error?.message);
    return res.status(500).json({ state: 'error' });
  }
}
