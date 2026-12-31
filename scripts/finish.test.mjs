import './app-source.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';

const { finishSession } = await import('../src/data/finish.ts');
const { emptySnapshot, initialStats, mergeSnapshots } = await import('../src/data/merge.ts');
const { goods, isWall, starsLeft, thing, wallOf } = await import('../src/data/cat-home.ts');
const { levelGifts, nextGift } = await import('../src/data/level-gifts.ts');
const { buildSession } = await import('../src/data/session.ts');
const { dailyGoal } = await import('../src/data/styles.ts');
const { firstNode, isNodeDone, isOpen, nextNode, pathNodes, stageOf, stages, styleOf } = await import('../src/data/curriculum.ts');
const { readSnapshot } = await import('../src/data/move.ts');
const { lessons } = await import('../src/data/lessons.ts');
const { levelCheck, readLevel } = await import('../src/data/level.ts');

const day = (number) => new Date(2026, 0, number, 17);
const lesson = (id = 'colors', count = 8) => ({ id, kind: 'words', keys: buildSession(id, 4, { progress: {}, difficult: [], schedule: {} }).keys.slice(0, count) });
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
  const { stats } = play([[lesson()], ...Array(19).fill([lesson()])], { goal: dailyGoal.full });
  assert.ok(stats.xp - 36 < 36, `${stats.xp}`);
});

test('later reviews of a day count the words that were remembered', () => {
  const review = { ...lesson(), id: 'review', kind: 'review' };
  assert.deepEqual(play([[review, 8], [review], [review, 6]]).parts, ['review+10', 'review+10', 'review+4']);
});

test('one lesson with many mistakes and one game reach the goal of the day', () => {
  for (const [group, id, count, wrong] of [['easy', 'colors~1', 4, 3], ['full', 'school', 8, 5]]) {
    const { stats } = play([[lesson(id, count), wrong], [game]], { goal: dailyGoal[group] });
    assert.ok(stats.todayXp >= dailyGoal[group], `${group}: ${stats.todayXp}`);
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

test('each of the first levels opens something, wherever a learner starts', () => {
  for (const first of stages.keys()) {
    const start = { start: firstNode(first), progress: {}, stats: { stories: {}, dialogues: {} } };
    for (let level = 2; level <= (first ? 7 : 10); level++) assert.ok(levelGifts(level, start).length, `${first} ${level}`);
    assert.equal(nextGift(1, start).level, 2);
    assert.equal(nextGift(25, start).gift.kind, 'badge');
    assert.equal(nextGift(30, start), undefined);
  }
});

const nothing = { stories: {}, dialogues: {} };
const moved = (age, progress, start) => readSnapshot({ progress, stats: initialStats, age, start });
const did = (...ids) => Object.fromEntries(ids.map((id) => [id, 8]));

test('the path has every topic once, and its lessons open one after another', () => {
  const ids = pathNodes.map((node) => node.id);
  assert.equal(new Set(ids).size, ids.length);
  const topics = new Set(pathNodes.filter((node) => node.kind === 'words').map((node) => node.id.split('~')[0]));
  assert.deepEqual(lessons.map((lesson) => lesson.id).filter((id) => !topics.has(id)), []);
  for (const [kind, count] of [['phrases', 24], ['story', 24], ['talk', 14]]) assert.equal(pathNodes.filter((node) => node.kind === kind).length, count);
  assert.equal(styleOf('colors~1'), 'easy');
  assert.equal(styleOf('school'), 'full');
  const done = { progress: {}, stats: { stories: {}, dialogues: {} } };
  for (const node of pathNodes) {
    assert.equal(nextNode(firstNode(0), done).id, node.id);
    assert.ok(isOpen(firstNode(0), done, node.id));
    if (node.kind === 'story') done.stats.stories[node.id.slice(6)] = true;
    else if (node.kind === 'talk') done.stats.dialogues[node.id.slice(5)] = true;
    else done.progress[node.id] = 1;
  }
  assert.equal(nextNode(firstNode(0), done), undefined);
  assert.equal(stageOf(firstNode(0), done), 4);
});

test('a learner of an older version keeps the results and goes on at the right stage', () => {
  assert.equal(moved(7, {}).start.path, undefined);
  assert.equal(moved(7, did('letters-1')).start.path, firstNode(0));
  assert.equal(moved(11, did('school')).start.path, firstNode(2));
  assert.equal(moved(11, did('food'), { '9-12': 'food' }).start.path, firstNode(3));
  const first = stages[0].units.flatMap((unit) => unit.nodes).filter((node) => node.kind === 'words').map((node) => node.id.split('~')[0]);
  const later = moved(8, did(...first));
  assert.equal(later.start.path, firstNode(1));
  assert.equal(Object.keys(later.progress).length, new Set(first).size);
  assert.ok(!('age' in later));
  assert.deepEqual(readSnapshot(later), later);
});

test('sentences and halves done in an older version count on the new path', () => {
  const done = (id, ...ids) => isNodeDone({ id, kind: id.startsWith('say') ? 'sentences' : 'words' }, { progress: did(...ids), stats: nothing });
  assert.ok(done('colors~1', 'colors'));
  assert.ok(done('say1-colors', 'say-colors'));
  assert.ok(done('say-home', 'say1-home', 'say2-home'));
  assert.ok(!done('say-home', 'say1-home'));
  assert.ok(done('home', 'home~1', 'home~2'));
  assert.ok(!done('home', 'home~1'));
});

test('the check finds every stage', () => {
  const answers = (right) => Array.from({ length: levelCheck.length * 2 }, (_, i) => i < right * 2);
  for (const stage of stages.keys()) assert.deepEqual(readLevel(answers(stage)), { finished: true, stage });
  assert.deepEqual(readLevel([true, false, true, true, true, false, true, false]), { finished: true, stage: 2 });
  assert.equal(readLevel([true]).finished, false);
});

const { boxOf, placedIn, placeOf, prices, rooms } = await import('../src/data/house.ts');
const { goodsFor, isRoomOpen } = await import('../src/data/cat-home.ts');

test('every room keeps its things inside, with a price and a known word', () => {
  const all = rooms.flatMap((room) => room.pieces).filter((piece) => !piece.care);
  assert.equal(rooms.length, 6);
  for (const piece of all) { assert.ok(prices[piece.key] > 0); assert.ok(thing(piece.key).english, piece.key); assert.ok(piece.at ? piece.at.every((n) => n > 0 && n < 1) : piece.layer === 'wall'); }
  assert.deepEqual(Object.keys(prices).filter((key) => !all.some((piece) => piece.key === key)), []);
  for (const [width, height] of [[320, 488], [390, 764], [600, 1000]]) for (const room of rooms) for (const piece of room.pieces) for (const owned of [Object.keys(prices), [piece.key]]) {
    const box = boxOf(piece, owned, width, height);
    assert.ok(box.left >= -width * 0.07 && box.left + box.width <= width * 1.07 && box.top >= -height * 0.1 && box.top + box.height <= height, `${room.id} ${piece.key} ${width}`);
  }
  // Things sold before the house had rooms still have their place.
  for (const key of ['things:Ball', 'farm:Duck', 'school:Chair', 'home:Lamp', 'things:Clock', 'home:Table', 'animals:Rabbit', 'transport:Train', 'home:Sofa', 'home:Bed']) assert.ok(prices[key], key);
});

test('rooms for daily care are open from the start, the others with their first word', () => {
  const home = { spent: 0, owned: [], care: {}, careCount: 0 };
  assert.deepEqual(rooms.filter((room) => isRoomOpen(room, {}, home)).map((room) => room.id), ['living', 'kitchen', 'bedroom', 'bathroom']);
  const garden = rooms.find((room) => room.id === 'garden');
  assert.ok(isRoomOpen(garden, { 'things:Ball': 1 }, home));
  assert.ok(isRoomOpen(garden, {}, { ...home, owned: ['toys:Kite'] }));
  assert.deepEqual(new Set(rooms.flatMap(goodsFor).map((item) => item.key)).size, goods.length);
});

test('a thing put away stays bought, in its own room, on every device', () => {
  const living = rooms.find((room) => room.id === 'living'); const bedroom = rooms.find((room) => room.id === 'bedroom');
  const place = placeOf(living, 'home:Lamp');
  const has = (room, home) => placedIn(room, home).some((piece) => piece.key === 'home:Lamp');
  const home = (away) => ({ spent: 40, owned: ['home:Lamp'], care: {}, careCount: 0, ...(away && { away }) });
  assert.ok(has(living, home()) && !has(living, home([place])) && has(bedroom, home([place])));
  const snap = (value) => ({ progress: {}, stats: { ...initialStats, home: value }, start: {} });
  const joined = (r, l, b) => mergeSnapshots(snap(home(r)), snap(home(l)), snap(home(b))).stats.home;
  assert.deepEqual(joined([], [place], []).away, [place]);
  assert.deepEqual(joined([place], [], [place]).away, []);
  assert.deepEqual(joined([place], [], []).away, [place]);
  assert.deepEqual(joined([], [place], [place]).away, []);
  assert.deepEqual(joined(undefined, [place], [place]).away, [place]);
  assert.equal(joined(undefined, undefined, undefined).away, undefined);
});
