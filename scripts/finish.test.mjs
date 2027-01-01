import './app-source.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';

const { finishSession } = await import('../src/data/finish.ts');
const { emptySnapshot, initialStats, mergeSnapshots } = await import('../src/data/merge.ts');
const { goods, isWall, starsLeft, thing, wallOf } = await import('../src/data/cat-home.ts');
const { gameOpens, levelEndedBy, levelOf, levelProgress, levels, openGames } = await import('../src/data/levels.ts');
const { gameList } = await import('../src/data/session.ts');
const { buildSession, levelQuestions, plain } = await import('../src/data/session.ts');
const { dailyGoal, gradeOf, hardness } = await import('../src/data/styles.ts');
const { firstNode, isNodeDone, isOpen, nextNode, pathNodes, reachedStage, stageOf, stages, styleOf } = await import('../src/data/curriculum.ts');
const { readSnapshot } = await import('../src/data/move.ts');
const { getLesson, lessons } = await import('../src/data/lessons.ts');
const { todayTasks } = await import('../src/data/tasks.ts');
const { readLevel } = await import('../src/data/level.ts');
const { examState } = await import('../src/data/exam.ts');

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
const older = ({ stats: { extraDay, extraCount, gameDay, home: { wall, ...home }, ...stats }, ...rest }) => ({ ...rest, stats: { ...stats, home } });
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

test('a level is made of whole stages and ends with an exam; stars do not change it', () => {
  assert.deepEqual(levels.flatMap((level) => level.stages), [...stages.keys()]);
  assert.deepEqual([...stages.keys()].map(levelOf), [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2]);
  assert.deepEqual(['exam-1', 'exam-5', 'exam-6', 'exam-10', 'exam-15'].map(levelEndedBy), [undefined, 1, undefined, 2, 3]);
  const rich = { progress: {}, stats: { ...initialStats, xp: 9000 } };
  assert.equal(levelProgress(0, rich).have, 0);
  assert.equal(openGames(rich), 1);
});

test('the games open one after another with the lessons, and the lesson that opens one says so', () => {
  assert.equal(gameOpens.length, gameList.length);
  let state = { progress: {}, stats: initialStats };
  const opened = [];
  for (const node of pathNodes.filter((item) => item.kind === 'letters' || item.kind === 'words').slice(0, 20)) {
    const session = buildSession(node.id, 0, { progress: {}, difficult: [], schedule: {} });
    state = finishSession({ ...state, session, missed: [], goal: 1000, now: day(1) });
    if (state.earned.game !== undefined) opened.push(state.earned.game);
  }
  assert.deepEqual(opened, gameList.slice(1).map((_, index) => index + 1));
});

test('an exam that was not passed does not count as the game of the day', () => {
  const exam = buildSession('exam-1', 0, { progress: {}, difficult: [], schedule: {} });
  const { stats } = finishSession({ progress: {}, stats: initialStats, session: exam, missed: exam.keys, goal: 1000, now: day(1) });
  assert.equal(todayTasks(undefined, { progress: {}, stats }, day(1)).find((task) => task.kind === 'game').done, false);
});

test('the kitten plays with the ball only when the ball was asked for', () => {
  const met = Object.fromEntries(['Ball', 'Car', 'Clock', 'Phone', 'Book', 'Apple'].map((name) => [`things:${name}`, true]));
  for (let round = 0; round < 20; round++) for (const { target, held } of catHome.careRequests('play', 'easy', met, 0)) assert.equal(!!held, target.key !== 'things:Ball', target.key);
});

const nothing = { stories: {}, dialogues: {} };
const moved = (age, progress, start) => readSnapshot({ progress, stats: initialStats, age, start });
const did = (...ids) => Object.fromEntries(ids.map((id) => [id, 8]));

test('the path has every topic once, and its lessons open one after another', () => {
  const ids = pathNodes.map((node) => node.id);
  assert.equal(new Set(ids).size, ids.length);
  const topics = new Set(pathNodes.filter((node) => node.kind === 'words').map((node) => node.id.split('~')[0]));
  assert.deepEqual(lessons.map((lesson) => lesson.id).filter((id) => !topics.has(id)), []);
  for (const [kind, count] of [['phrases', 82], ['story', 32], ['talk', 19]]) assert.equal(pathNodes.filter((node) => node.kind === kind).length, count);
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
  assert.equal(stageOf(firstNode(0), done), stages.length - 1);
});

test('a higher stage opens only by lessons or by the level check', () => {
  const none = { progress: {}, stats: initialStats };
  assert.equal(reachedStage(undefined, none), 0);
  assert.equal(reachedStage(firstNode(0), none), 0);
  // The level check stores its result as the start.
  assert.equal(reachedStage(firstNode(3), none), 3);
  // Going back to an easier stage keeps the ones where something was learned.
  const lesson = pathNodes[pathNodes.findIndex((node) => node.id === firstNode(2))];
  assert.equal(reachedStage(firstNode(0), { progress: { [lesson.id]: 8 }, stats: initialStats }), 2);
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

test('the level check finds the stage and the unit, and guessing does not pass it', () => {
  for (const stage of [0, 1, 2, 3, 4, 5]) assert.deepEqual(readLevel(Array.from({ length: 25 }, (_, i) => i < stage * 5)), { finished: true, stage, unit: 0 });
  // One slip is forgiven; the next one in the same stage ends the check at the first unit that went wrong.
  assert.deepEqual(readLevel([true, false, true, true, true, true, true, false, false]), { finished: true, stage: 1, unit: 2 });
  assert.equal(readLevel([true, false, true]).finished, false);
  for (let round = 0; round < 40; round++) {
    const questions = levelQuestions();
    assert.equal(questions.length, 25);
    assert.ok(questions.filter((step) => step.kind === 'build' && step.tiles.length > 3).length >= 14);
    for (const step of questions) if (step.kind === 'choice') assert.ok(step.options.length >= 5 && step.options.some((option) => option.id === step.answer), step.key);
  }
});

test('an exam that failed opens again after its mistakes were repeated and an hour has passed', () => {
  const exam = buildSession('exam-3', 2, { progress: {}, difficult: [], schedule: {} });
  const at = (hour, minute = 0) => new Date(2026, 0, 3, hour, minute);
  const run = (state, session, missed, now) => finishSession({ ...state, session, missed, goal: 1000, now });
  const failed = run({ progress: {}, stats: initialStats }, exam, exam.keys.slice(0, 7), at(10));
  assert.deepEqual(examState(failed.stats, 'exam-3', at(10, 5)), { open: false, repeat: true, minutes: 55 });
  const fix = buildSession('fix-exam', 2, { progress: {}, difficult: [], schedule: {}, missed: failed.stats.exam.missed });
  assert.deepEqual(new Set(fix.keys), new Set(exam.keys.slice(0, 7)));
  // Mistakes in the repeat come back in it until they are right, so any way through it is enough.
  const slow = run(failed, fix, fix.keys, at(10, 20));
  assert.equal(slow.earned.exam, undefined);
  assert.equal(slow.stats.exam.ready, true);
  const fixed = run(failed, fix, [], at(10, 20));
  assert.deepEqual(fixed.stats.games, {});
  assert.deepEqual(examState(fixed.stats, 'exam-3', at(10, 20)), { open: false, repeat: false, minutes: 40 });
  assert.equal(examState(fixed.stats, 'exam-3', at(11)).open, true);
  // An hour alone is not enough.
  assert.equal(examState(failed.stats, 'exam-3', at(15)).open, false);
  const snap = (state) => ({ progress: state.progress, stats: state.stats, start: {} });
  assert.equal(mergeSnapshots(snap(fixed), snap(failed), snap(failed)).stats.exam.ready, true);
  const passed = run(fixed, exam, [], at(12));
  assert.equal(passed.stats.exam, null);
  // The prize stands in the house at once and is never for sale.
  assert.deepEqual(passed.stats.home.owned, ['prize:3']);
  assert.equal(prizeOf('exam-3').piece.key, 'prize:3');
  assert.equal(goods.some((item) => item.key.startsWith('prize')), false);
  assert.equal(mergeSnapshots(snap(fixed), snap(passed), snap(fixed)).stats.exam, null);
});

const { boxOf, fit, placedIn, placeOf, prices, prizeOf, rooms, settle } = await import('../src/data/house.ts');
const { goodsFor, isRoomOpen } = await import('../src/data/cat-home.ts');

test('every room keeps its things inside, with a price and a known word', () => {
  const all = rooms.flatMap((room) => room.pieces).filter((piece) => !piece.care && !piece.prize);
  assert.equal(rooms.length, 6);
  for (const piece of all) { assert.ok(prices[piece.key] > 0); assert.ok(thing(piece.key).english, piece.key); assert.ok(piece.at ? piece.at.every((n) => n > 0 && n < 1) : piece.layer === 'wall'); }
  assert.deepEqual(Object.keys(prices).filter((key) => !all.some((piece) => piece.key === key)), []);
  for (const [width, height] of [[320, 488], [390, 764], [600, 1000]]) for (const room of rooms) for (const piece of room.pieces) for (const here of [room.pieces, [piece]]) {
    const box = boxOf(piece, here, width, height);
    assert.ok(box.left >= -width * 0.07 && box.left + box.width <= width * 1.07 && box.top >= -height * 0.1 && box.top + box.height <= height, `${room.id} ${piece.key} ${width}`);
  }
  // Things sold before the house had rooms still have their place.
  for (const key of ['things:Ball', 'farm:Duck', 'school:Chair', 'home:Lamp', 'things:Clock', 'home:Table', 'animals:Rabbit', 'transport:Train', 'home:Sofa', 'home:Bed']) assert.ok(prices[key], key);
});

/** The words a learner has met in English after each step of the path, by the place of the step. */
const { phraseLessons } = await import('../src/data/phrases.ts');
const { sentences } = await import('../src/data/sentences.ts');
const { conversations, stories } = await import('../src/data/conversations.ts');
const catHome = await import('../src/data/cat-home.ts');
const { cares, isNamed, knownCares, lessonFor, lineOf, nextCare } = catHome;
const { metWords } = await import('../src/data/review.ts');
const tokens = (text) => text.toLowerCase().match(/[a-z]+/g) ?? [];
const taughtAt = new Map();
pathNodes.forEach((node, place) => {
  const [id, half] = node.id.split('~');
  const part = (list, which) => (which === '1' ? list.slice(0, 4) : which === '2' ? list.slice(4) : list);
  const [, sayHalf, topic] = node.id.match(/^say([12]?)-(.+)$/) ?? [];
  const texts = [
    ...part(lessons.find((item) => item.id === id)?.words ?? [], half).map((word) => word.english),
    ...(phraseLessons.find((item) => item.id === id)?.items ?? []).map((item) => item.en),
    ...(topic ? part(sentences[topic], sayHalf).map((item) => item.en) : []),
    ...(node.kind === 'story' ? stories.find((item) => `story-${item.id}` === node.id).lines.map((line) => line.english) : []),
    // The right answer of a talk is read, heard and chosen by the learner.
    ...(node.kind === 'talk' ? conversations.filter((item) => `talk-${item.id}` === node.id) : []).flatMap((item) => [...item.lines.map((line) => line.english), item.answer]),
  ];
  for (const token of texts.flatMap(tokens)) if (!taughtAt.has(token)) taughtAt.set(token, place);
});
const placeOfLesson = (id) => { const place = pathNodes.findIndex((node) => node.id === id); assert.ok(place >= 0, id); return place; };
const unknown = (text, place) => tokens(text).filter((token) => !(taughtAt.get(token) <= place));

test('the kitten never says a word that has not been taught yet', () => {
  const bad = [];
  const check = (name, text, after) => { const late = unknown(text, placeOfLesson(after)); if (late.length) bad.push(`${name}: "${text}" after ${after}: ${late}`); };
  const firstOf = (care) => care.lessons.flatMap((id) => pathNodes.filter((node) => node.id.split('~')[0] === id)).map((node) => node.id).sort((a, b) => placeOfLesson(a) - placeOfLesson(b))[0];
  for (const care of cares) {
    check(care.id, care.ask, firstOf(care));
    if (care.later) check(care.id, care.later.ask, care.later.after);
    check(care.id, care.english, care.named);
    check(care.id, 'I am happy, thanks!', firstOf(care));
  }
  for (const room of rooms) {
    if (room.named) check(room.id, room.english, room.named);
    for (const piece of room.pieces) {
      const from = piece.care ? firstOf(cares.find((care) => care.id === piece.care)) : piece.prize ? piece.key.replace('prize:', 'exam-') : lessonFor(piece.key);
      for (const line of [piece, piece.turn, piece.empty]) if (line) check(piece.key, line.say, from);
      if (piece.later) { check(piece.key, piece.later.say, piece.later.after); assert.ok(placeOfLesson(piece.later.after) >= placeOfLesson(from), piece.key); }
    }
  }
  assert.deepEqual(bad, []);
});

test('the house grows with the path, and nothing in it runs ahead', () => {
  const home = { spent: 0, owned: [], care: {}, careCount: 0 };
  const done = { progress: {}, stats: { ...initialStats, stories: {}, dialogues: {} } };
  const look = () => { const met = metWords(done.progress, done.stats.reviewSchedule); return { met, rooms: rooms.filter((room) => isRoomOpen(room, met, home)).map((room) => room.id), cares: knownCares(met).map((care) => care.id) }; };
  assert.deepEqual(look().rooms, ['living']);
  assert.equal(nextCare(home, {}), undefined);
  assert.equal(isNamed(rooms[0], done), false);
  const seen = {};
  let before = look();
  for (const node of pathNodes) {
    if (node.kind === 'story') done.stats.stories[node.id.slice(6)] = true;
    else if (node.kind === 'talk') done.stats.dialogues[node.id.slice(5)] = true;
    else {
      done.progress[node.id] = 8;
      const session = node.kind === 'words' ? buildSession(node.id, 4, { progress: {}, difficult: [], schedule: {} }) : null;
      done.stats.reviewSchedule = { ...done.stats.reviewSchedule, ...Object.fromEntries((session?.keys ?? []).map((key) => [key, { level: 1, due: '2099-01-01' }])) };
    }
    const now = look();
    for (const id of before.rooms) assert.ok(now.rooms.includes(id));
    for (const id of [...now.rooms, ...now.cares]) seen[id] ??= node.id;
    // Whatever can be bought now belongs to a lesson that is done.
    for (const item of goods) if (now.met[item.key]) assert.ok(isNodeDone(pathNodes[placeOfLesson(lessonFor(item.key))], done), `${item.key} at ${node.id}`);
    before = now;
  }
  assert.deepEqual(before.rooms, rooms.map((room) => room.id));
  assert.equal(before.cares.length, 5);
  assert.equal(seen.doctor, 'health');
  assert.equal(seen.sleep, 'home');
  assert.equal(seen.food, 'fruits~1');
  assert.equal(seen.wash, 'body~1');
  assert.equal(seen.play, 'things~1');
  assert.equal(lineOf(cares[0], done).ask, 'I am hungry.');
  // Things bought in an older version keep their room.
  assert.ok(isRoomOpen(rooms.find((room) => room.id === 'garden'), {}, { ...home, owned: ['toys:Kite'] }));
  assert.deepEqual(new Set(rooms.flatMap(goodsFor).map((item) => item.key)).size, goods.length);
});

test('a dragged thing stays where it was put, and takes along what stands on it', () => {
  const kitchen = rooms.find((room) => room.id === 'kitchen');
  const spots = { 'kitchen/home:Table': [0.6, 0.9] };
  const at = (list, key) => boxOf(list.find((piece) => piece.key === key), list, 390, 764);
  const moved = settle(kitchen, kitchen.pieces, spots);
  assert.ok(at(moved, 'things:Apple').left > at(kitchen.pieces, 'things:Apple').left + 80);
  assert.ok(at(moved, 'things:Apple').top < at(moved, 'home:Table').top + at(moved, 'home:Table').height / 2);
  // Off the table the apple stands on the floor.
  const alone = settle(kitchen, kitchen.pieces, { 'kitchen/things:Apple': [0.5, 0.95] });
  assert.equal(Math.round(at(alone, 'things:Apple').top + at(alone, 'things:Apple').height), Math.round(0.95 * 764));
  for (const [x, y] of [[-3, -3], [9, 9]]) for (const room of rooms) for (const piece of room.pieces) {
    const put = settle(room, room.pieces, { [placeOf(room, piece.key)]: fit(piece.layer, x, y) });
    const box = at(put, piece.key);
    assert.ok(box.left + box.width > 20 && box.left < 370 && box.top > -10 && box.top + box.height <= 764, `${room.id} ${piece.key}`);
  }
  const snap = (value) => ({ progress: {}, stats: { ...initialStats, home: { spent: 0, owned: [], care: {}, careCount: 0, ...(value && { spots: value }) } }, start: {} });
  const joined = (r, l, b) => mergeSnapshots(snap(r), snap(l), snap(b)).stats.home.spots;
  const [one, two] = [[0.1, 0.7], [0.5, 0.8]];
  assert.deepEqual(joined({ a: one }, { b: two }, undefined), { a: one, b: two });
  assert.deepEqual(joined({ a: one }, { a: two }, { a: one }), { a: two });
  assert.deepEqual(joined({ a: two }, { a: one }, { a: one }), { a: two });
  assert.deepEqual(joined({ a: one }, {}, { a: one }), {});
  assert.deepEqual(joined({}, { a: one }, { a: one }), {});
  assert.equal(joined(undefined, undefined, undefined), undefined);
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

test('every stage asks for more writing than the one before it, and pays at least as much', () => {
  const written = stages.map((stage, index) => {
    const steps = stage.units.flatMap((unit) => unit.nodes).flatMap((node) => buildSession(node.id, index, { progress: {}, difficult: [], schedule: {} }).steps);
    const [build, choice] = ['build', 'choice'].map((kind) => steps.filter((step) => step.kind === kind).length);
    return build / (build + choice);
  });
  // Two stages of the same grade differ only by their topics.
  const text = written.map((value) => value.toFixed(2)).join(' ');
  written.forEach((share, index) => written.slice(index + 1).forEach((next, more) => assert.ok(gradeOf(index) === gradeOf(index + 1 + more) || next > share + 0.02, text)));
  hardness.slice(1).forEach((item, index) => assert.ok(item.stars >= hardness[index].stars));
  assert.deepEqual([gradeOf(0), gradeOf(stages.length - 1)], [0, hardness.length - 1]);
  stages.slice(1).forEach((_, index) => assert.ok(gradeOf(index + 1) - gradeOf(index) <= 1 && gradeOf(index + 1) >= gradeOf(index)));
});

test('every word or sentence can be put together from the pieces that are given', () => {
  for (const [index, stage] of stages.entries()) for (const node of stage.units.flatMap((unit) => unit.nodes)) {
    for (const step of buildSession(node.id, index, { progress: {}, difficult: [], schedule: {} }).steps) if (step.kind === 'build') {
      const left = step.tiles.map(plain);
      const needed = step.joiner ? plain(step.solution).split(' ') : plain(step.say).split('');
      for (const piece of needed) { const at = left.indexOf(piece); assert.ok(at >= 0, `${node.id}: ${step.solution} (${piece})`); left.splice(at, 1); }
    }
  }
});

test('the pieces that do not belong are never words of a later lesson', () => {
  const met = new Set();
  const wordsOf = (node) => { const [id, part] = node.id.split('~'); const { words } = getLesson(id); return (part ? words.slice((part - 1) * 4, part * 4) : words).map((word) => plain(word.english)); };
  const all = new Set(pathNodes.filter((node) => node.kind === 'words').flatMap(wordsOf));
  let extra = 0;
  for (const node of pathNodes) {
    if (node.kind === 'words') wordsOf(node).forEach((word) => met.add(word));
    for (const step of buildSession(node.id, 0, { progress: {}, difficult: [], schedule: {} }).steps) if (step.kind === 'build' && step.joiner) {
      const needed = plain(step.solution).split(' ');
      for (const tile of step.tiles.map(plain)) if (!needed.includes(tile)) { extra++; assert.ok(!all.has(tile) || met.has(tile), `${node.id}: ${tile}`); }
    }
  }
  assert.ok(extra > 200);
});

test('games use only words from finished lessons', () => {
  const words = getLesson('colors').words.concat(getLesson('greetings').words);
  const memory = { progress: { colors: 8, greetings: 8 }, difficult: [], schedule: {} };
  const known = new Set(words.map((word) => word.english));
  for (const id of ['voice', 'pairs', 'listen', 'memory']) for (const step of buildSession(`game-${id}`, 4, memory).steps) {
    const shown = step.kind === 'voice' ? [step.word.english] : step.kind === 'pairs' ? step.pairs.map((pair) => pair.english) : step.options.map((option) => option.id);
    for (const word of shown) assert.ok(known.has(word), `${id}: ${word}`);
  }
});

test('the tasks of a day are a new lesson, the words whose day has come and one game', () => {
  const at = (stats, progress = {}) => todayTasks(undefined, { progress, stats: { ...initialStats, ...stats } }, day(1)).map((task) => `${task.kind}${task.done ? '+' : ''}`).join(' ');
  assert.equal(at({}), 'lesson game');
  const after = play([[lesson('colors~1', 4)]]);
  assert.equal(at(after.stats, after.progress), 'lesson+ game');
  const played = play([[lesson('colors~1', 4)], [game]]);
  assert.equal(at(played.stats, played.progress), 'lesson+ game+');
  // The next day everything begins again, with the words of yesterday.
  assert.deepEqual(todayTasks(undefined, played, day(9)).map((task) => task.done), [false, false, false]);
});

test('an exam ends every stage: passing it opens the next one, failing it costs nothing', () => {
  const exam = buildSession('exam-1', 0, { progress: {}, difficult: [], schedule: {} });
  assert.ok(exam.keys.length >= 18, `${exam.keys.length}`);
  const before = { progress: Object.fromEntries(stages[0].units.flatMap((unit) => unit.nodes).filter((node) => node.kind !== 'exam').map((node) => [node.id, 8])), stats: { ...initialStats, stories: { meeting: true, 'school-day': true }, dialogues: { greeting: true, family: true } } };
  assert.equal(nextNode(undefined, before).id, 'exam-1');
  assert.equal(reachedStage(undefined, before), 0);
  const failed = play([[exam, 6]], { from: before });
  assert.equal(failed.earned.exam, 'failed');
  assert.deepEqual(failed.progress, before.progress);
  assert.equal(isOpen(undefined, failed, firstNode(1)), false);
  const passed = play([[exam, 2]], { from: before });
  assert.equal(passed.earned.exam, 'passed');
  assert.match(passed.parts[0], /exam\+40/);
  assert.equal(reachedStage(undefined, passed), 1);
  assert.equal(isOpen(undefined, passed, firstNode(1)), true);
  // Whoever was further on before there were exams is not sent back.
  assert.equal(nextNode(undefined, { ...before, progress: { ...before.progress, 'body~1': 4 } }).id, 'body~2');
  // The big reward comes once.
  assert.doesNotMatch(play([[exam], [exam]], { from: before }).parts[1], /exam/);
});

test('three meals a day, each with other food, and only the first one makes the kitten older', () => {
  const { withCare, withFood, isCaredFor, careRequests, wantedCares } = catHome;
  const names = ['Banana', 'Cherry', 'Grape', 'Orange', 'Peach', 'Pear', 'Strawberry', 'Watermelon'];
  const met = Object.fromEntries(names.map((name) => [`fruits:${name}`, true]));
  let home = { spent: 0, owned: [], care: {}, careCount: 0 };
  let before = [];
  for (const hour of [8, 13, 19]) {
    const now = new Date(2026, 0, 5, hour);
    assert.equal(wantedCares(home, met, now)[0]?.id, 'food', `${hour}`);
    const meal = careRequests('food', 'easy', met, 100, home.fed?.keys).map((item) => item.target.key);
    assert.equal(meal.length, 3);
    assert.equal(meal.filter((key) => before.includes(key)).length, 0);
    for (const key of meal) home = withFood(home, key, now);
    home = withCare(home, 'food', now);
    assert.equal(isCaredFor(home, 'food', now), true);
    before = meal;
  }
  assert.equal(home.careCount, 1);
  // A copy of an older version knows only the day.
  assert.equal(isCaredFor({ spent: 0, owned: [], careCount: 1, care: { food: '2026-01-05' } }, 'food', new Date(2026, 0, 5, 19)), true);
});

test('the kitten falls ill after the health lesson, at most once a week, whatever care it had', () => {
  const { wantedCares, withCare, careRequests, WELL_DAYS } = catHome;
  const names = ['Headache', 'Toothache', 'Stomach ache', 'Cough', 'Temperature', 'Medicine', 'Plaster', 'Nurse'];
  const met = { 'fruits:Banana': true, ...Object.fromEntries(names.map((name) => [`health:${name}`, true])) };
  const at = (date) => new Date(2026, 0, date, 9);
  const first = (home, date, words = met) => wantedCares(home, words, at(date))[0]?.id;
  let home = { spent: 0, owned: [], care: {}, careCount: 0 };
  assert.equal(first(home, 1, { 'fruits:Banana': true }), 'food');
  assert.equal(first(home, 1), 'doctor');
  home = withCare(home, 'doctor', at(1));
  for (let date = 1; date <= WELL_DAYS; date++) assert.equal(first(home, date), 'food', `${date}`);
  assert.equal(first(home, 1 + WELL_DAYS), 'doctor');
  for (let round = 0; round < 20; round++) {
    const visit = careRequests('doctor', 'easy', met, 0);
    assert.deepEqual(visit.slice(1).map((item) => item.target.english), ['Medicine', 'Nurse']);
    for (const { target, options } of visit) { assert.equal(options.length, 3); assert.ok(options.includes(target)); }
  }
});

test('words that a picture cannot tell apart are never asked with a picture', () => {
  const unclear = ['greetings', 'family', 'days'].flatMap((id) => getLesson(id).words.map((word) => `${id}:${word.english}`)).concat('weather:Hot', 'weather:Cold', 'feelings:Sad', 'feelings:Tired', 'feelings:Scared', 'music:Song', 'people:Kind');
  let pictures = 0;
  for (const { id } of pathNodes) for (let round = 0; round < 4; round++) for (const step of buildSession(id, 0, { progress: {}, difficult: [], schedule: {} })?.steps ?? []) {
    if (step.kind !== 'choice') continue;
    if (step.layout === 'picture') {
      pictures++;
      assert.ok(step.options.length >= 3, `${id} ${step.key} ${step.options.length}`);
      for (const option of step.options) assert.ok(!unclear.includes(option.imageKey), `${id} ${option.imageKey}`);
    }
    if (step.layout === 'text' && step.prompt.imageKey && !step.prompt.text) assert.ok(!unclear.includes(step.prompt.imageKey), `${id} ${step.prompt.imageKey}`);
  }
  assert.ok(pictures > 100);
});

test('the kitten asks for other things in the morning, by day and in the evening, never for more than two', () => {
  const { wantedCares } = catHome;
  const met = Object.fromEntries(['fruits:Banana', 'body:Nose', 'things:Ball', 'home:Bed'].map((key) => [key, true]));
  const at = (hour) => new Date(2026, 0, 5, hour);
  const ask = (hour, ...done) => wantedCares({ spent: 0, owned: [], careCount: 0, care: Object.fromEntries(done.map((id) => [id, '2026-01-05'])) }, met, at(hour)).map((care) => care.id).join(' ');
  assert.equal(ask(8), 'food play');
  assert.equal(ask(8, 'food', 'play'), '');
  assert.equal(ask(14, 'food'), 'play wash');
  assert.equal(ask(20), 'food wash');
  assert.equal(ask(20, 'food', 'wash'), 'sleep');
  assert.equal(ask(1, 'food', 'wash', 'sleep'), '');
  // Food is asked for at any time of a day without it.
  for (let hour = 0; hour < 24; hour++) assert.ok(ask(hour).startsWith('food'), `${hour}`);
  assert.deepEqual(wantedCares({ spent: 0, owned: [], careCount: 0, care: {} }, {}, at(20)), []);
});

test('everything the kitten can hold has a picture without white paper', async () => {
  const { heldImages } = await import('../src/data/held-images.ts');
  const { wordImages } = await import('../src/data/word-images.ts');
  const wanted = catHome.cares.filter((care) => care.first).flatMap((care) => Object.keys(wordImages).filter((key) => care.lessons.includes(key.split(':')[0]) && key !== care.first));
  assert.ok(wanted.length > 0);
  assert.deepEqual(wanted.filter((key) => !(key in heldImages)), []);
});

test('every picture that stands beside a sentence exists, and the scenes are used', async () => {
  const { wordImages } = await import('../src/data/word-images.ts');
  const { sentencePicture } = await import('../src/data/sentence-pictures.ts');
  const { sentences } = await import('../src/data/sentences.ts');
  const shown = Object.entries(sentences).flatMap(([id, list]) => list.map((_, index) => sentencePicture(id, index, undefined))).filter(Boolean);
  assert.deepEqual(shown.filter((key) => !wordImages[key]), []);
  assert.deepEqual(Object.keys(wordImages).filter((key) => key.startsWith('scene:') && !shown.includes(key)), []);
});

test('where things are: heard, and found among drawings that differ only in the place', () => {
  const steps = buildSession('g-where', 0, { progress: {}, difficult: [], schedule: {} }).steps;
  const seen = steps.filter((step) => step.layout === 'picture');
  assert.equal(seen.length, 4);
  for (const step of seen) { assert.equal(step.options.length, 3); assert.ok(step.options.some((option) => option.id === step.answer)); }
  for (const step of steps) if (step.layout === 'text') for (const option of step.options) assert.ok(['in', 'on', 'under'].includes(option.id), option.id);
});

test('a repeated lesson is not the game of the day, a game is', () => {
  const memory = { progress: {}, difficult: [], schedule: {} };
  const colors = buildSession('colors~1', 0, memory);
  const again = finishSession({ progress: { 'colors~1': 3 }, stats: initialStats, session: colors, missed: [], goal: 1000, now: day(1) });
  const isDone = (stats) => todayTasks(undefined, { progress: {}, stats }, day(1)).find((task) => task.kind === 'game').done;
  assert.equal(isDone(again.stats), false);
  const game = finishSession({ progress: {}, stats: again.stats, session: buildSession('game-voice', 0, memory), missed: [], goal: 1000, now: day(1) });
  assert.equal(isDone(game.stats), true);
});

test('for sleeping the kitten asks for a bed, a sofa or a lamp, never for a door', () => {
  const met = Object.fromEntries(['Door', 'Window', 'Bed', 'Table', 'Lamp', 'Sofa', 'Mirror', 'Kitchen'].map((name) => [`home:${name}`, true]));
  for (let round = 0; round < 20; round++) assert.deepEqual(catHome.careRequests('sleep', 'easy', met, 0).map(({ target }) => target.english).sort(), ['Bed', 'Lamp', 'Sofa']);
});

test('the kitten never eats grapes or onions, which are bad for cats', () => {
  const met = Object.fromEntries(['fruits:Grape', 'fruits:Banana', 'vegetables:Onion', 'vegetables:Carrot', 'food:Milk'].map((key) => [key, true]));
  for (let round = 0; round < 30; round++) for (const { target } of catHome.careRequests('food', 'easy', met, 900)) assert.ok(!['Grape', 'Onion'].includes(target.english), target.english);
});

test('everything on the menu of the kitten has a price', () => {
  const { careRequests, foodPrice, lessonFor } = catHome;
  const met = Object.fromEntries(lessons.flatMap((lesson) => lesson.words.map((word) => [`${lesson.id}:${word.english}`, true])));
  for (let round = 0; round < 60; round++) for (const { options } of careRequests('food', 'full', met, 999)) for (const { key } of options) assert.ok(foodPrice(key) > 0, `${key} ${lessonFor(key)}`);
});
