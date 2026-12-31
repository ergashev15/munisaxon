import assert from 'node:assert/strict';
import test from 'node:test';
import './app-source.mjs';
import { listAccounts, PAGE } from '../server/admin.mjs';

const people = [
  { id: 'a', email: 'a@example.com', created_at: '2026-12-30T10:00:00Z', app_metadata: { provider: 'google' }, user_metadata: { full_name: 'Full Name', display_name: 'Nick' } },
  { id: 'b', email: 'b@example.com', created_at: '2026-12-31T10:00:00Z', app_metadata: { provider: 'apple' }, user_metadata: {} },
];
function world(role, total = 2) {
  const calls = [];
  return { calls, db: {
    // A name the learner can write must not make anybody an owner.
    userOf: async (jwt) => (jwt === 'ok' ? { id: 'x', app_metadata: role ? { role } : {}, user_metadata: { role: 'admin' } } : null),
    accounts: async (page, size) => { calls.push(['accounts', page, size]); return { users: people, total }; },
    activeSince: async (time) => { calls.push(['active', time]); return 1; },
    results: async (ids) => { calls.push(['results', ids]); return [{ user_id: 'a', xp: 5, progress: { 'abc-1': 5 } }]; },
    permissions: async () => [{ user_id: 'a', confirmed_at: '2026-12-30' }, { user_id: 'b', confirmed_at: null }],
  } };
}

test('only the owner gets the list, and nothing is read for anybody else', async () => {
  for (const [authorization, role, status] of [[undefined, 'admin', 401], ['Bearer bad', 'admin', 401], ['Bearer ok', undefined, 403], ['Bearer ok', 'user', 403]]) {
    const w = world(role);
    const answer = await listAccounts({ authorization }, w);
    assert.equal(answer.status, status);
    assert.equal(answer.body.accounts, undefined);
    assert.deepEqual(w.calls, []);
  }
});

test('an account is shown with its own result, and without one while there is none', async () => {
  const { status, body } = await listAccounts({ authorization: 'Bearer ok' }, world('admin'));
  assert.equal(status, 200);
  assert.deepEqual(body.accounts.map(({ name, allowed, result }) => [name, allowed, result?.xp]), [['Nick', true, 5], [null, false, undefined]]);
  assert.equal(body.more, false);
  assert.equal(JSON.stringify(body).includes('user_id'), false);
});

test('pages: a wrong number means the first one, and `more` says when there is another', async () => {
  for (const [page, wanted] of [[undefined, 1], ['x', 1], ['-3', 1], ['2', 2], [['2', '3'], 1]]) {
    const w = world('admin', PAGE + 1);
    const { body } = await listAccounts({ authorization: 'Bearer ok', page }, w);
    assert.equal(w.calls[0][1], wanted);
    assert.equal(body.more, wanted === 1);
  }
});

test('for the owner everything is open, for others nothing changes', async () => {
  const { pass } = await import('../src/data/pass.ts');
  const { isOpen, pathNodes, reachedStage, stages } = await import('../src/data/curriculum.ts');
  const { lessons } = await import('../src/data/lessons.ts');
  const { metWords } = await import('../src/data/review.ts');
  const done = { progress: {}, stats: { stories: {}, dialogues: {} } };
  const last = pathNodes.at(-1).id;
  assert.equal(isOpen(undefined, done, last), false);
  assert.equal(Object.keys(metWords({}, {})).length, 0);
  pass.all = true;
  try {
    assert.ok(pathNodes.every((node) => isOpen(undefined, done, node.id)));
    assert.equal(reachedStage(undefined, done), stages.length - 1);
    assert.equal(Object.keys(metWords({}, {})).length, lessons.length * 8);
  } finally { pass.all = false; }
});
