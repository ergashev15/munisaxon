import assert from 'node:assert/strict';
import test from 'node:test';
import { answerPermission, askLetter, makeToken, readToken, requestPermission } from '../server/consent.mjs';

const secret = 'test';
function world({ claim = 'send', broken = false } = {}) {
  const w = { mails: [], confirmed: false, removed: false, released: false, secret,
    send: async (to, letter) => { if (w.broken) throw new Error('mail'); w.mails.push({ to, ...letter }); }, broken,
    db: {
      userOf: async (jwt) => (jwt === 'ok' ? { id: 'u1', email: 'parent@example.com' } : jwt === 'none' ? { id: 'u2' } : null),
      emailOf: async (id) => (id === 'u1' && !w.removed ? 'parent@example.com' : null),
      claim: async () => claim, release: async () => { w.released = true; },
      confirm: async () => { const first = !w.confirmed; w.confirmed = true; return first; },
      unconfirm: async () => { w.confirmed = false; }, remove: async () => { w.removed = true; },
    } };
  return w;
}
const linkIn = (mail) => /permission\?t=([\w.-]+)/.exec(mail.text)[1];

test('permission is given only by the button, and the second letter goes out once', async () => {
  const w = world();
  assert.equal((await requestPermission({ authorization: 'Bearer ok', lang: 'ru' }, w)).body.state, 'sent');
  const token = linkIn(w.mails[0]);
  assert.equal((await answerPermission('GET', token, w)).status, 200);
  assert.equal(w.confirmed, false);
  await answerPermission('POST', token, w);
  await answerPermission('POST', token, w);
  assert.equal(w.confirmed, true);
  assert.equal(w.mails.length, 2);
  const back = linkIn(w.mails[1]);
  await answerPermission('GET', back, w);
  assert.equal(w.removed, false);
  await answerPermission('POST', back, w);
  assert.equal(w.removed, true);
  assert.equal((await answerPermission('POST', token, w)).status, 404);
});

test('strangers, limits and missing addresses send nothing', async () => {
  for (const [authorization, claim, state] of [[undefined, 'send', 'signed-out'], ['Bearer bad', 'send', 'signed-out'], ['Bearer none', 'send', 'no-email'], ['Bearer ok', 'wait', 'wait'], ['Bearer ok', 'confirmed', 'confirmed']]) {
    const w = world({ claim });
    assert.equal((await requestPermission({ authorization }, w)).body.state, state);
    assert.equal(w.mails.length, 0);
  }
});

test('a letter that fails leaves no permission behind', async () => {
  const w = world({ broken: true });
  await assert.rejects(requestPermission({ authorization: 'Bearer ok' }, w));
  assert.equal(w.released, true);
  await assert.rejects(answerPermission('POST', makeToken('u1', 'allow', 'uz', secret), w));
  assert.equal(w.confirmed, false);
});

test('changed, foreign and old links do not work', async () => {
  const good = makeToken('u1', 'allow', 'uz', secret);
  assert.equal(readToken(good, secret).user, 'u1');
  assert.equal(readToken(good, 'other'), null);
  const [body, mark] = good.split('.');
  assert.equal(readToken(`${Buffer.from('{"u":"u2","a":"withdraw","l":"uz"}').toString('base64url')}.${mark}`, secret), null);
  for (const bad of [undefined, '', 'x', `${body}.`, `${good}.x`, ['a', 'b'], '%%%.%%%']) assert.equal((await answerPermission('POST', bad, world())).status, 400);
  assert.equal((await answerPermission('POST', makeToken('u1', 'allow', 'uz', secret, Date.now() - 8 * 864e5), world())).status, 400);
});

test('the first letter tells the parent everything in both languages', () => {
  for (const [lang, needs] of [['uz', ['taxallusi', 'natijalari', 'ilova egasi', '7 kun', 'privacy.html#uz', 'Google']], ['ru', ['псевдоним', 'результаты', 'владелец приложения', '7 дней', 'privacy.html#ru', 'Google']]]) {
    const { text, html } = askLetter(lang, 'x.y');
    for (const need of needs) { assert.ok(text.includes(need), need); assert.ok(html.includes(need), need); }
  }
});
