// The real database and mailbox behind consent.mjs. The values live only in the Vercel project.
import { createClient } from '@supabase/supabase-js';
import nodemailer from 'nodemailer';

export function live() {
  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY: secret, MAIL_USER, MAIL_APP_PASSWORD } = process.env;
  if (!SUPABASE_URL || !secret || !MAIL_USER || !MAIL_APP_PASSWORD) throw new Error('Server settings are missing');
  const admin = createClient(SUPABASE_URL, secret, { auth: { persistSession: false, autoRefreshToken: false } });
  const mail = nodemailer.createTransport({ host: 'smtp.gmail.com', port: 465, secure: true, auth: { user: MAIL_USER, pass: MAIL_APP_PASSWORD } });
  const must = ({ data, error }) => { if (error) throw error; return data; };
  return {
    secret,
    send: (to, { subject, html, text }) => mail.sendMail({ from: { name: 'Jajji English', address: MAIL_USER }, to, subject, html, text }),
    db: {
      userOf: async (jwt) => (await admin.auth.getUser(jwt)).data.user,
      emailOf: async (id) => {
        const { data, error } = await admin.auth.admin.getUserById(id);
        if (error && error.status !== 404) throw error;
        return data.user?.email ?? null;
      },
      claim: async (id, notice, lang) => must(await admin.rpc('claim_consent_mail', { p_user: id, p_notice: notice, p_lang: lang })),
      release: async (id) => must(await admin.from('consents').update({ sent_at: null }).eq('user_id', id)),
      confirm: async (id) => must(await admin.rpc('confirm_consent', { p_user: id })),
      unconfirm: async (id) => must(await admin.from('consents').update({ confirmed_at: null }).eq('user_id', id)),
      remove: async (id) => must(await admin.auth.admin.deleteUser(id)),
      dropUnconfirmed: async () => must(await admin.rpc('drop_unconfirmed')),
    },
  };
}
