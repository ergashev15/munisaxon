// Makes the "Secret Key" that Supabase needs for Apple sign-in and copies it to the clipboard (macOS).
// Apple accepts it for at most 6 months, so run this again before the printed date:
//   node scripts/apple_secret.mjs gizli/AuthKey_96WLZ64J49.p8
import { execFileSync } from 'node:child_process';
import { sign } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';

const file = process.argv[2];
const keyId = file && basename(file).match(/^AuthKey_(\w+)\.p8$/)?.[1];
if (!keyId) throw new Error('Give the path of the AuthKey_….p8 file');
const now = Math.floor(Date.now() / 1000);
const expires = now + 180 * 24 * 60 * 60;
const encode = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');
const body = `${encode({ alg: 'ES256', kid: keyId })}.${encode({
  iss: '2B2SGK6UD7', iat: now, exp: expires, aud: 'https://appleid.apple.com', sub: 'uz.jajjienglish.web',
})}`;
const signature = sign('sha256', Buffer.from(body), { key: readFileSync(file, 'utf8'), dsaEncoding: 'ieee-p1363' });
execFileSync('pbcopy', { input: `${body}.${signature.toString('base64url')}` });
const until = new Date(expires * 1000).toISOString().slice(0, 10);
// The account notes keep the date, so nobody has to remember it.
const notes = new URL('../docs/HESAPLAR.md', import.meta.url);
if (existsSync(notes)) {
  writeFileSync(notes, readFileSync(notes, 'utf8').replace(/^- \*\*Secret'ın bittiği tarih:.*$/m, `- **Secret'ın bittiği tarih: ${until}.** Yenilenmezse Apple girişi durur.`));
}
console.log(`Copied. Paste it into Supabase. Valid until ${until}.`);
