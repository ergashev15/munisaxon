export type Letter = { letter: string; word: string; uzbek: string; /** Missing for the two words that are drawn in code. */ imageKey?: string };

/** The English alphabet; every word starts with its letter, only X stands at the end. */
export const alphabet: Letter[] = [
  { letter: 'A', word: 'Apple', uzbek: 'Olma', imageKey: 'things:Apple' },
  { letter: 'B', word: 'Ball', uzbek: 'To‘p', imageKey: 'things:Ball' },
  { letter: 'C', word: 'Cat', uzbek: 'Mushuk', imageKey: 'animals:Cat' },
  { letter: 'D', word: 'Dog', uzbek: 'It', imageKey: 'animals:Dog' },
  { letter: 'E', word: 'Elephant', uzbek: 'Fil', imageKey: 'animals:Elephant' },
  { letter: 'F', word: 'Fish', uzbek: 'Baliq', imageKey: 'animals:Fish' },
  { letter: 'G', word: 'Grape', uzbek: 'Uzum', imageKey: 'fruits:Grape' },
  { letter: 'H', word: 'House', uzbek: 'Uy', imageKey: 'things:House' },
  { letter: 'I', word: 'Ice cream', uzbek: 'Muzqaymoq' },
  { letter: 'J', word: 'Jellyfish', uzbek: 'Meduza', imageKey: 'sea:Jellyfish' },
  { letter: 'K', word: 'Key', uzbek: 'Kalit', imageKey: 'things:Key' },
  { letter: 'L', word: 'Lion', uzbek: 'Sher', imageKey: 'animals:Lion' },
  { letter: 'M', word: 'Moon', uzbek: 'Oy', imageKey: 'nature:Moon' },
  { letter: 'N', word: 'Nose', uzbek: 'Burun', imageKey: 'body:Nose' },
  { letter: 'O', word: 'Octopus', uzbek: 'Sakkizoyoq', imageKey: 'sea:Octopus' },
  { letter: 'P', word: 'Pencil', uzbek: 'Qalam', imageKey: 'school:Pencil' },
  { letter: 'Q', word: 'Queen', uzbek: 'Qirolicha' },
  { letter: 'R', word: 'Rabbit', uzbek: 'Quyon', imageKey: 'animals:Rabbit' },
  { letter: 'S', word: 'Sun', uzbek: 'Quyosh', imageKey: 'nature:Sun' },
  { letter: 'T', word: 'Tree', uzbek: 'Daraxt', imageKey: 'nature:Tree' },
  { letter: 'U', word: 'Up', uzbek: 'Yuqori', imageKey: 'opposites:Up' },
  { letter: 'V', word: 'Violin', uzbek: 'Skripka', imageKey: 'music:Violin' },
  { letter: 'W', word: 'Whale', uzbek: 'Kit', imageKey: 'sea:Whale' },
  { letter: 'X', word: 'Six', uzbek: 'Olti', imageKey: 'numbers:Six' },
  { letter: 'Y', word: 'Yellow', uzbek: 'Sariq', imageKey: 'colors:Yellow' },
  { letter: 'Z', word: 'Zoo', uzbek: 'Hayvonot bog‘i', imageKey: 'places:Zoo' },
];

/** The letters of one lesson on the path: `abc-1` holds A–E, `abc-5` the last six. */
export function letterGroup(id: string): Letter[] {
  const part = Number(id.slice('abc-'.length));
  return part >= 1 && part <= 5 ? alphabet.slice((part - 1) * 5, part === 5 ? undefined : part * 5) : [];
}

/** `A-E`, the first and last letter of a lesson. */
export const letterRange = (group: Letter[]) => `${group[0].letter}-${group[group.length - 1].letter}`;

/** Letters whose names sound alike are not put side by side in the listening game. */
const alike = ['BCDEGPTVZ', 'AHJK', 'FLMNSX', 'IY', 'QUW'];
export const soundsLike = (a: string, b: string) => alike.some((group) => group.includes(a) && group.includes(b));
