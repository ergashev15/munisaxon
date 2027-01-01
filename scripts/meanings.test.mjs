import './app-source.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
const { conversations, stories } = await import('../src/data/conversations.ts');
const { meaningsOf } = await import('../src/data/meanings.ts');
const { wordMeanings } = await import('../src/data/word-meanings.ts');
const { wordTimes } = await import('../src/data/word-times.ts');
const lines = [...new Set([...conversations, ...stories].flatMap((item) => item.lines.map((line) => line.english)))];

test('every word of every story and talk can be pressed for its meaning', () => {
  const missing = lines.flatMap((line) => meaningsOf(line).flatMap((meaning, index) => (meaning ? [] : [`${line.split(' ')[index]} (${line})`])));
  assert.deepEqual(missing, []);
  const used = new Set(lines.flatMap((line) => meaningsOf(line).map((meaning) => meaning?.text)));
  assert.deepEqual(Object.keys(wordMeanings).filter((word) => !used.has(word)), []);
});

test('the mark moves word by word through every line', () => {
  for (const line of lines) {
    const times = wordTimes[line];
    assert.equal(times?.length, line.split(' ').length, line);
    assert.ok(times.every((time, index) => time > (times[index - 1] ?? 0)), line);
  }
  assert.deepEqual(Object.keys(wordTimes).filter((line) => !lines.includes(line)), []);
});
