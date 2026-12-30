import assert from 'node:assert/strict';
import test from 'node:test';
import { earn, learnerLevel, levelStart } from '../src/data/stars.ts';

const base = { from: 'lesson', stars: 22, perfect: false, today: 0, total: 0, goal: 30, streak: 1, newDay: true };
const parts = (change) => earn({ ...base, ...change }).parts.map((part) => `${part.from}+${part.stars}`).join(' ');

test('levels start at 50, 120, 210 and 320 stars', () => {
  assert.deepEqual([1, 2, 3, 4, 5].map(levelStart), [0, 50, 120, 210, 320]);
  assert.deepEqual([0, 49, 50, 119, 120].map((stars) => learnerLevel(stars).level), [1, 1, 2, 2, 3]);
  assert.deepEqual(learnerLevel(60), { level: 2, have: 10, need: 70 });
});

test('no level takes more than 200 stars, and nobody has a lower level than before', () => {
  const before = (stars) => { let level = 1; while (stars >= 10 * level * (level + 4)) level += 1; return level; };
  for (let level = 1; level < 60; level++) assert.ok(levelStart(level + 1) - levelStart(level) <= 200);
  for (let stars = 0; stars < 12000; stars++) assert.ok(learnerLevel(stars).level >= before(stars), `${stars}`);
  assert.deepEqual([9, 10, 11].map(levelStart), [960, 1160, 1360]);
});

test('each extra comes only when it is earned', () => {
  assert.equal(parts({}), 'lesson+22');
  assert.equal(parts({ perfect: true }), 'lesson+22 perfect+5');
  assert.equal(parts({ perfect: true, stars: 26 }), 'lesson+26 perfect+5 goal+5');
  assert.equal(parts({ today: 10 }), 'lesson+22 goal+5');
  assert.equal(parts({ today: 30 }), 'lesson+22');
  assert.equal(parts({ streak: 3 }), 'lesson+22 streak+10');
  assert.equal(parts({ streak: 3, newDay: false }), 'lesson+22');
  assert.equal(parts({ streak: 14 }), 'lesson+22 streak+20');
});

test('the streak grows only with the first session of a next day', () => {
  assert.equal(earn(base).streakGrew, undefined);
  assert.equal(earn({ ...base, streak: 2 }).streakGrew, true);
  assert.equal(earn({ ...base, streak: 2, newDay: false }).streakGrew, undefined);
});

test('a new level is reported once, with the extras counted', () => {
  assert.equal(earn({ ...base, total: 24 }).level, undefined);
  assert.equal(earn({ ...base, total: 24, perfect: true }).level, 2);
  assert.equal(earn({ ...base, total: 51 }).level, undefined);
});
