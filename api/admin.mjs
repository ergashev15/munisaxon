import { listAccounts } from '../server/admin.mjs';
import { live } from '../server/live.mjs';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') return res.status(405).json({ state: 'error' });
  try {
    const { status, body } = await listAccounts({ authorization: req.headers.authorization, page: req.query?.page }, live());
    return res.status(status).json(body);
  } catch (error) {
    console.error('admin', error?.code ?? error?.message);
    return res.status(500).json({ state: 'error' });
  }
}
