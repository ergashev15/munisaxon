import './app-source.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';

const { finishSession } = await import('../src/data/finish.ts');
const { emptySnapshot, initialStats, mergeSnapshots } = await import('../src/data/merge.ts');
const { goods, isWall, starsLeft, thing, wallOf } = await import('../src/data/cat-home.ts');
const { levelGifts, nextGift } = await import('../src/data/level-gifts.ts');
const { buildSession } = await import('../src/data/session.ts');
const { ageInfo } = await import('../src/data/ages.ts');

const day = (number) => new Date(2026, 0, number, 17);
const lesson = (id = 'colors', count = 8) => ({ id, kind: 'words', keys: buildSession(id, '9-12', { progress: {}, difficult: [], schedule: {} }).keys.slice(0, count) });
const game = { id: 'game-voice', kind: 'game', keys: [] };
/** Finishes the sessions one after another and gives back the parts of each. */
function play(list, { goal = 1000, from = { progress: {}, stats: initialStats } } = {}) {
  let state = from;
  const parts = list.map(([session, wrong = 0, date = 1]) => {
    const result = finishSession({ ...state, session, missed: session.keys.slice(0, wrong), goal, now: day(date) });
    state = result;
    return result.earned.parts.map((part) => `${part.from}+${part.stars}`).join(' ');
  });
  return { parts, ...state };
}

test('a mistake that is put right brings a star, and a right answer still brings more', () => {
  assert.deepEqual(play([[lesson()]]).parts, ['lesson+26 perfect+5']);
  assert.deepEqual(play([[lesson(), 3]]).parts, ['lesson+20 fixed+3']);
  assert.deepEqual(play([[lesson(), 8]]).parts, ['lesson+10 fixed+8']);
});

test('whoever comes back to a hard lesson earns what the mistakes had cost, once', () => {
  assert.deepEqual(play([[lesson(), 3], [lesson(), 1, 2], [lesson(), 0, 3], [lesson(), 0, 4]]).parts,
    ['lesson+20 fixed+3', 'lesson+5 fixed+2', 'lesson+5 fixed+1 perfect+5 streak+10', 'lesson+5']);
});

test('games and repeated lessons bring full stars three times a day, then one', () => {
  const first = play([[lesson()], [lesson()], [game], [game], [game], [lesson()], [game, 0, 2]]);
  assert.deepEqual(first.parts.slice(1), ['lesson+5', 'game+5', 'game+5', 'game+1', 'lesson+1', 'game+5']);
  // The limit never touches a new lesson.
  assert.deepEqual(play([[game], [game], [game], [game], [lesson()]]).parts.at(-1), 'lesson+26 perfect+5');
  const last = finishSession({ ...play([[game], [game], [game]]), session: game, missed: [], goal: 1000, now: day(1) });
  assert.equal(last.earned.tired, true);
});

test('twenty easy sessions in a day are worth less than two new lessons', () => {
  const { stats } = play([[lesson()], ...Array(19).fill([lesson()])], { goal: ageInfo['9-12'].dailyXp });
  assert.ok(stats.xp - 36 < 36, `${stats.xp}`);
});

test('later reviews of a day count the words that were remembered', () => {
  const review = { ...lesson(), id: 'review', kind: 'review' };
  assert.deepEqual(play([[review, 8], [review], [review, 6]]).parts, ['review+10', 'review+10', 'review+4']);
});

test('one lesson with many mistakes and one game reach the goal of the day', () => {
  for (const [group, id, count, wrong] of [['6-8', 'colors~1', 4, 3], ['9-12', 'colors', 8, 5]]) {
    const { stats } = play([[lesson(id, count), wrong], [game]], { goal: ageInfo[group].dailyXp });
    assert.ok(stats.todayXp >= ageInfo[group].dailyXp, `${group}: ${stats.todayXp}`);
  }
});

test('a half of a finished topic is not new again', () => {
  const { stats, parts } = play([[lesson('colors~1', 4)]], { from: { progress: { colors: 8 }, stats: initialStats } });
  assert.deepEqual(parts, ['lesson+5']);
  assert.equal(stats.newCount, 0);
});

/** What a version without the new fields keeps. */
const older = ({ stats: { extraDay, extraCount, home: { wall, ...home }, ...stats }, ...rest }) => ({ ...rest, stats: { ...stats, home } });
const learner = (change) => ({ ...emptySnapshot, age: 10, stats: { ...initialStats, xp: 900, ...change } });

test('results saved by an older version still load, count and sync', () => {
  const saved = older(learner({ todayDay: '2026-01-01', todayXp: 12 }));
  const loaded = { ...saved, stats: { ...initialStats, ...saved.stats } };
  const { stats } = play([[game]], { from: loaded });
  assert.equal(stats.xp, 905);
  const merged = mergeSnapshots(loaded, { ...loaded, stats }, saved);
  assert.equal(merged.stats.xp, 905);
  assert.equal(merged.stats.extraCount, 1);
  // The app compares both as text, so the order of the fields matters too.
  assert.equal(JSON.stringify(merged.stats), JSON.stringify(stats));
});

test('extras of two devices add up, and nothing turns into NaN', () => {
  const base = learner({ extraDay: '2026-01-01', extraCount: 1 });
  const [a, b] = [2, 3].map((extraCount) => learner({ extraDay: '2026-01-01', extraCount }));
  assert.equal(mergeSnapshots(a, b, base).stats.extraCount, 4);
  assert.equal(mergeSnapshots(a, learner({ extraDay: '2026-01-02', extraCount: 1 }), base).stats.extraCount, 1);
  assert.ok(!JSON.stringify(mergeSnapshots(learner({}), b, older(base))).includes('null,"extraCount":null'));
});

test('the colour of the room follows the last choice and survives an older version', () => {
  const home = (wall) => ({ home: { spent: 100, owned: ['colors:Blue', 'colors:Yellow'], care: {}, careCount: 0, ...(wall && { wall }) } });
  const [blue, yellow] = ['colors:Blue', 'colors:Yellow'].map((key) => learner(home(key)));
  assert.equal(mergeSnapshots(blue, yellow, blue).stats.home.wall, 'colors:Yellow');
  assert.equal(mergeSnapshots(yellow, blue, blue).stats.home.wall, 'colors:Yellow');
  assert.equal(mergeSnapshots({ ...older(blue), stats: { ...initialStats, ...older(blue).stats } }, blue, blue).stats.home.wall, 'colors:Blue');
  assert.equal(wallOf(learner(home()).stats.home).key, 'colors:Green');
  assert.equal(starsLeft(900, blue.stats.home), 800);
});

test('everything for sale has a known word and a price, the cheapest first', () => {
  for (const item of goods) { assert.ok(thing(item.key).english); assert.ok(item.price > 0); }
  assert.deepEqual(goods.map((item) => item.price), goods.map((item) => item.price).sort((a, b) => a - b));
  assert.equal(goods.filter((item) => isWall(item.key)).length, 5);
});

test('each of the first ten levels opens something for a new learner', () => {
  for (const group of ['6-8', '9-12']) {
    const start = { group, progress: {}, stats: { stories: {}, dialogues: {} } };
    for (let level = 2; level <= 10; level++) assert.ok(levelGifts(level, start).length, `${group} ${level}`);
    assert.equal(nextGift(1, start).level, 2);
    assert.equal(nextGift(25, start).gift.kind, 'badge');
    assert.equal(nextGift(30, start), undefined);
  }
});
