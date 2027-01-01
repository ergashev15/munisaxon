/** `easy`: four words at a time, with pictures and sounds. `full`: a whole topic, with writing and longer sentences. */
export type Style = 'easy' | 'full';

/** How hard the exercises of each stage are: its place in `hardness`. */
const grades = [0, 1, 2, 2, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4];
export const gradeOf = (stage: number) => grades[stage] ?? hardness.length - 1;

/** The steps of difficulty, from the easiest to the hardest. */
export const hardness: {
  /** Words written letter by letter in one lesson. */ spell: number;
  /** Letters too many among those to choose from. */ letters: number;
  /** Words too many in a sentence to put in order. */ words: number;
  /** Of every four sentences, so many are only heard. */ heard: number;
  /** Stars more for a new lesson, story or talk. */ stars: number;
}[] = [
  { spell: 2, letters: 0, words: 1, heard: 0, stars: 0 },
  { spell: 3, letters: 1, words: 1, heard: 1, stars: 0 },
  { spell: 4, letters: 1, words: 1, heard: 2, stars: 2 },
  { spell: 5, letters: 2, words: 2, heard: 3, stars: 4 },
  { spell: 6, letters: 2, words: 2, heard: 3, stars: 6 },
];

/** Stars of the daily goal. */
export const dailyGoal: Record<Style, number> = { easy: 20, full: 25 };
/** New lessons in a day; after them the app suggests a rest. */
export const DAILY_LESSONS = 3;
