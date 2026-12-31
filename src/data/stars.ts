/** Stars pay for the kitten's things and food. They say nothing about how good the English is: that is the level (levels.ts). */
export type StarPart = { from: 'lesson' | 'review' | 'game' | 'fixed' | 'perfect' | 'exam' | 'goal' | 'streak'; stars: number };
/** What one finished session brought. */
export type Earned = {
  stars: number; parts: StarPart[];
  /** The game that has opened with this lesson, by its place in the list. */ game?: number;
  /** The games and repeats of today have already brought their stars. */ tired?: boolean;
  /** The result of a stage exam. */ exam?: 'passed' | 'failed';
  /** The day streak grew with this session. */ streakGrew?: true;
};

/** Games and lessons done again bring 5 stars this many times a day, then 1: enough to play, not enough to replace a lesson. */
export const FULL_EXTRAS = 3;
export const extraStars = (playedToday: number) => (playedToday < FULL_EXTRAS ? 5 : 1);
/** An exam is passed with this share of right first answers, and brings this many stars more. */
export const EXAM_PASS = 0.8;
export const EXAM_STARS = 40;
/** A long lesson at the end of a unit is worth as much as the largest topic. */
const counted = (right: number) => Math.min(right, 8);
/**
 * A new lesson brings 10 stars, 2 for each right word and 1 for each mistake that was put right.
 * Doing it again brings the star that a mistake had cost, so in the end everybody can earn the same.
 */
export function lessonStars(right: number, words: number, best: number | undefined, playedToday: number) {
  return best === undefined ? { stars: 10 + counted(right) * 2, fixed: counted(words) - counted(right) }
    : { stars: extraStars(playedToday), fixed: Math.max(0, counted(right) - counted(best)) };
}
/** The first review of a day brings 10 stars; the next ones count the words that were remembered. */
export const reviewStars = (right: number, first: boolean) => (first ? 10 : Math.min(10, 2 + right));

export function earn({ from, stars, fixed = 0, perfect, exam = false, today, goal, streak, newDay }: {
  from: 'lesson' | 'review' | 'game'; stars: number; /** Stars for mistakes that were put right. */ fixed?: number;
  /** All answers were right in this lesson for the first time. */ perfect: boolean;
  /** An exam was passed for the first time. */ exam?: boolean;
  /** Stars of this day before the session. */ today: number; goal: number;
  /** Days in a row with this one; `newDay` is the first session of the day. */ streak: number; newDay: boolean;
}): Earned {
  const parts: StarPart[] = [{ from, stars }];
  if (fixed) parts.push({ from: 'fixed', stars: fixed });
  if (perfect) parts.push({ from: 'perfect', stars: 5 });
  if (exam) parts.push({ from: 'exam', stars: EXAM_STARS });
  const sum = () => parts.reduce((all, part) => all + part.stars, 0);
  if (today < goal && today + sum() >= goal) parts.push({ from: 'goal', stars: 5 });
  if (newDay && streak === 3) parts.push({ from: 'streak', stars: 10 });
  if (newDay && streak % 7 === 0) parts.push({ from: 'streak', stars: 20 });
  return { stars: sum(), parts, ...(newDay && streak > 1 ? { streakGrew: true as const } : null) };
}
