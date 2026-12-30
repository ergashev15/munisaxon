import { answerPermission, errorPage } from '../server/consent.mjs';
import { live } from '../server/live.mjs';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  if (req.method !== 'GET' && req.method !== 'HEAD' && req.method !== 'POST') return res.status(405).send(errorPage());
  try {
    const { status, html } = await answerPermission(req.method, req.method === 'POST' ? req.body?.t : req.query.t, live());
    return res.status(status).send(html);
  } catch (error) {
    console.error('permission', error?.code ?? error?.message);
    return res.status(500).send(errorPage());
  }
}
