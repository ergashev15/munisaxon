import './app-source.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
const { initialStats } = await import('../src/data/merge.ts');
const { buildSession, fresh, gameList } = await import('../src/data/session.ts');
const { pathNodes, stageOf, isOpen, nextNode } = await import('../src/data/curriculum.ts');
const { lessons } = await import('../src/data/lessons.ts');
const { phraseLessons } = await import('../src/data/phrases.ts');
const { sentences } = await import('../src/data/sentences.ts');
const { newWords } = await import('../src/data/new-words.ts');
const { ru } = await import('../src/i18n/ru.ts');
const { conversations, stories } = await import('../src/data/conversations.ts');
const { todayTasks } = await import('../src/data/tasks.ts');
const { openGames } = await import('../src/data/levels.ts');
const { metWords } = await import('../src/data/review.ts');
const home = await import('../src/data/cat-home.ts');
const { rooms } = await import('../src/data/house.ts');

const wordsIn = (text) => (text ?? '').toLowerCase().replace(/[‘’]/g, "'").match(/[a-z]+(?:'[a-z]+)?/g) ?? [];
/** "likes" and "liking" are no other word than "like". */
const stem = (word) => {
  const cut = word.replace(/'s$/, '').replace(/(ing|ed|es|s|e)$/, '');
  return cut.length > 1 && /[aeiouy]/.test(cut) ? cut : word.replace(/'s$/, '');
};
const roots = { "can't": 'can', went: 'go', ran: 'run', saw: 'see', came: 'come', said: 'say', ate: 'eat', was: 'is', were: 'are', had: 'have', gave: 'give', took: 'take', found: 'find', got: 'get', made: 'make', thought: 'think', felt: 'feel', sat: 'sit', brought: 'bring', fell: 'fall', blew: 'blow', told: 'tell', left: 'leave', put: 'put', won: 'win', built: 'build', flew: 'fly', drank: 'drink', slept: 'sleep', knew: 'know', began: 'begin', heard: 'hear', met: 'meet', swam: 'swim', children: 'child', mice: 'mouse', feet: 'foot', teeth: 'tooth', bought: 'buy', spent: 'spend', better: 'good' };
/** Names, and the letters that are spelled in a talk. */
const names = new Set(['mimi', 'anna', 'ben', 'lola', 'laylo', 'madina', 'rex', 'jasur', 'kamila', 'khiva', 'london', 'brown']);
/** For reading, "ran" and "running" belong to "run", and "didn't" to "did". */
const root = (word) => {
  const whole = word.replace(/'(s|m|re|ll|d)$/, '').replace(/n't$/, '');
  const cut = stem(roots[word] ?? roots[whole] ?? whole);
  return cut.length > 3 && cut.at(-1) === cut.at(-2) ? cut.slice(0, -1) : cut;
};
const half = (list, part) => (part === '1' ? list.slice(0, 4) : part === '2' ? list.slice(4) : list);
const talkOf = (node) => conversations.find((item) => `talk-${item.id}` === node.id);
/** Every English line that a step of the path teaches. */
const taughtBy = (node) => {
  const [id, part] = node.id.split('~');
  const [, said, topic] = node.id.match(/^say([12]?)-(.+)$/) ?? [];
  const talk = talkOf(node);
  return [
    ...half(lessons.find((item) => item.id === id)?.words ?? [], part).map((word) => word.english),
    ...(phraseLessons.find((item) => item.id === id)?.items ?? []).map((item) => item.en),
    ...(topic ? half(sentences[topic], said).map((item) => item.en) : []),
    ...(stories.find((item) => `story-${item.id}` === node.id)?.lines ?? []).map((line) => line.english),
    ...(talk ? [...talk.lines.map((line) => line.english), talk.answer] : []),
  ];
};
const linesOf = (session) => session.steps.flatMap((step) => [
  step.word?.english, step.prompt?.say, step.say, ...(step.lines ?? []).map((line) => line.english), ...(step.pairs ?? []).map((pair) => pair.english),
  ...(step.kind === 'choice' && step.layout !== 'letter' ? step.options.map((option) => option.id).filter((option) => /^[\x00-\x7f’]+$/.test(option)) : []),
  ...(step.kind === 'build' && step.joiner ? step.tiles : []),
].filter(Boolean));
/** Other forms of a word belong to the exercises of its rule: child and children, buy and bought. */
const forms = new Set(["haven't", "isn't", "doesn't", "wasn't", "don't", 'child', 'childs', 'flies', 'bought', 'wrote', 'did', 'seen', 'cities', 'gooder', 'fastest', 'taller', 'does', 'getting', 'preferring', 'winning', 'longer', 'longest']);

test('after every step of the path the tasks, games, care and rooms open in order and say only what was taught', () => {
  const known = new Set(['mimi']);
  const done = { progress: {}, stats: { ...initialStats, stories: {}, dialogues: {} } };
  const start = pathNodes[0].id;
  const problems = new Set();
  pathNodes.forEach((node, at) => {
    assert.equal(nextNode(start, done)?.id, node.id);
    assert.equal(todayTasks(start, done)[0].id, node.id, 'the first task is the next lesson');
    const early = pathNodes.slice(at + 1).find((later) => isOpen(start, done, later.id));
    assert.equal(early, undefined, `${early?.id} is open at ${node.id}`);
    taughtBy(node).flatMap(wordsIn).forEach((word) => known.add(stem(word)));
    if (node.kind === 'story') done.stats.stories[node.id.slice('story-'.length)] = true;
    else if (node.kind === 'talk') done.stats.dialogues[node.id.slice('talk-'.length)] = true;
    else {
      done.progress[node.id] = 8;
      assert.ok(buildSession(node.id, 0, { progress: done.progress, difficult: [], schedule: {} }).steps.length, node.id);
    }
    const see = (where, lines) => lines.forEach((line) => wordsIn(line).filter((word) => !known.has(stem(word)) && !forms.has(word)).forEach((word) => problems.add(`${where} at ${node.id}: ${word} (${line})`)));
    for (const item of phraseLessons.find((lesson) => lesson.id === node.id)?.items ?? []) see('wrong answer', item.wrong);
    if (node.kind === 'talk') see('talk', talkOf(node).choices.map((choice) => choice.english));
    const stage = stageOf(start, done);
    const met = metWords(done.progress, done.stats.reviewSchedule);
    if (Object.keys(met).length) {
      const memory = { progress: done.progress, difficult: [], schedule: done.stats.reviewSchedule };
      for (const id of ['review', ...gameList.slice(0, openGames(done)).filter((game) => game.id !== 'letters').map((game) => `game-${game.id}`)]) {
        const session = buildSession(id, stage, memory);
        assert.ok(session.steps.length, `${id} is empty at ${node.id}`);
        see(id, linesOf(session));
      }
    }
    for (const care of home.knownCares(met)) {
      see(care.id, [home.lineOf(care, done).ask, ...home.careRequests(care.id, stage < 2 ? 'easy' : 'full', met, 50).flatMap((request) => [request.say ?? home.requestText(care.id, request.target.english), ...request.options.map((option) => option.english)])]);
    }
    for (const room of rooms) for (const piece of room.pieces) if (piece.care && home.isRoomOpen(room, met, done.stats.home)) see(`${room.id}, ${piece.key}`, [home.lineOf(piece, done).say, piece.empty?.say, piece.turn?.say]);
    for (const room of rooms) for (const piece of room.pieces) if (met[piece.key]) see(room.id, [home.lineOf(piece, done).say, piece.turn?.say]);
  });
  assert.deepEqual([...problems], []);
});

test('a story or talk shows every word that no lesson has taught before its text', () => {
  const known = new Set();
  const problems = [];
  const learn = (texts) => texts.flatMap(wordsIn).forEach((word) => known.add(root(word)));
  for (const node of pathNodes) {
    const item = stories.find(({ id }) => `story-${id}` === node.id) ?? talkOf(node);
    if (item) {
      learn((newWords[node.id] ?? []).map((word) => word.english));
      const english = (item.questions ?? []).filter(({ prompt }) => /^(Why|What|How|Where|When|Who|Which|Were) /.test(prompt)).flatMap(({ prompt, choices }) => [prompt, ...choices]);
      for (const word of [...item.lines.map((line) => line.english), ...english].flatMap(wordsIn)) {
        if (word.length > 1 && !known.has(root(word)) && !names.has(word.replace(/'s$/, ''))) problems.push(`${node.id}: ${word}`);
      }
    }
    learn(taughtBy(node));
  }
  assert.deepEqual([...new Set(problems)], []);
  assert.deepEqual(Object.keys(newWords).filter((id) => !pathNodes.some((node) => node.id === id)), []);
});

test('new words come in small groups, and no two words of a round of pairs mean the same', () => {
  const problems = [];
  for (const [id, words] of Object.entries(newWords)) {
    const steps = fresh(id);
    assert.equal(steps.filter(({ kind }) => kind === 'new').flatMap((step) => step.words).length, words.length, id);
    for (const step of steps) {
      if (step.kind === 'new' && (step.words.length > 5 || (words.length > 1 && step.words.length < 2))) problems.push(`${id}: ${step.words.length} words`);
      if (step.kind === 'pairs') for (const text of [(pair) => pair.uzbek, (pair) => ru[pair.uzbek]]) if (new Set(step.pairs.map(text)).size < step.pairs.length || step.pairs.some((pair) => !text(pair))) problems.push(`${id}: same meaning`);
    }
  }
  assert.deepEqual(problems, []);
});

test('the store page asks for no build that does not exist yet', () => {
  const { android } = JSON.parse(readFileSync('public/version.json', 'utf8'));
  const { versionCode } = JSON.parse(readFileSync('app.json', 'utf8')).expo.android;
  assert.ok(Number.isInteger(android) && android >= 1 && android <= versionCode);
});
