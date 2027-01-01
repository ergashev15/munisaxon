import { wordMeanings } from './word-meanings';

export type Meaning = { /** The first and the last word it covers. */ from: number; to: number; text: string; uz: string; ru: string };

const bare = (word: string) => word.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '');
const longest = Math.max(...Object.keys(wordMeanings).map((key) => key.split(' ').length));

/** What each word of a story line means there; words that belong together, such as "went away", share one meaning. */
export function meaningsOf(line: string): (Meaning | null)[] {
  const words = line.split(' ').map(bare);
  const result: (Meaning | null)[] = [];
  while (result.length < words.length) {
    const from = result.length;
    let size = Math.min(longest, words.length - from);
    while (size > 1 && !wordMeanings[words.slice(from, from + size).join(' ')]) size--;
    const text = words.slice(from, from + size).join(' ');
    const found = wordMeanings[text];
    const meaning = found ? { from, to: from + size - 1, text, uz: found[0], ru: found[1] } : null;
    for (let index = 0; index < size; index++) result.push(meaning);
  }
  return result;
}
