import assert from 'node:assert/strict';
import test from 'node:test';
import { accountName, isDisplayName, normalizeDisplayName } from '../src/state/account-name.ts';

test('a nickname accepts Cyrillic, Uzbek and normalized Unicode', () => {
  for (const name of ['Миша', 'O‘tkir', '小明', 'Mimi_7', 'Éva', 'Е\u0308жик']) assert.equal(isDisplayName(name), true, name);
  assert.equal(normalizeDisplayName('  Алиса   7 \u200B'), 'Алиса 7');
  assert.equal(normalizeDisplayName('E\u0301va'), 'Éva');
});

test('empty, invisible, punctuation-only and oversized names cannot bypass the required step', () => {
  for (const name of [null, undefined, 42, {}, '', ' ', '\u200B\u200D', 'A', '--', '🐱🐱', 'a'.repeat(33)]) assert.equal(isDisplayName(name), false);
  assert.equal(isDisplayName('a'.repeat(32)), true);
  // Supplementary-plane letters count as characters, not UTF-16 code units.
  assert.equal(isDisplayName('𐐀'.repeat(32)), true);
  assert.equal(isDisplayName('𐐀'.repeat(33)), false);
});

test('the chosen nickname takes precedence over Google or Apple provider names', () => {
  assert.equal(accountName({ display_name: '  Mimi  ', full_name: 'Parent Name' }), 'Mimi');
  assert.equal(accountName({ full_name: 'Google Name' }), 'Google Name');
  assert.equal(accountName({ full_name: '', name: 'Apple Name' }), 'Apple Name');
  assert.equal(accountName({ full_name: 123, name: {} }), null);
  assert.equal(accountName({ email: 'hidden@privaterelay.example.com' }), null);
});
