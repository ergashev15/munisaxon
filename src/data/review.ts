import { lessons, wordKey, type Word } from './lessons';
import { pass } from './pass';

export type ReviewCard = { lessonId: string; word: Word };
export type ReviewSchedule = Record<string, { due: string; level: number }>;

export function dateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function nextReview(current: { due: string; level: number } | undefined, remembered: boolean, today = new Date()) {
  const level = remembered ? Math.min((current?.level ?? 0) + 1, 5) : 0;
  const days = remembered ? [1, 1, 3, 7, 14, 30][level] : 1;
  const due = new Date(today.getFullYear(), today.getMonth(), today.getDate() + days);
  return { due: dateKey(due), level };
}

/** A word counts as studied once it has a review date, or when its whole topic was finished in an older version. */
function studiedCards(progress: Record<string, number>, schedule: ReviewSchedule): ReviewCard[] {
  return lessons.flatMap((lesson) => lesson.words
    .filter((word) => schedule[wordKey(lesson.id, word.english)] || progress[lesson.id] !== undefined)
    .map((word) => ({ lessonId: lesson.id, word })));
}

/** The words this learner knows from lessons, by their key. */
export const metWords = (progress: Record<string, number>, schedule: ReviewSchedule): Record<string, true> =>
  Object.fromEntries((pass.all ? lessons.flatMap((lesson) => lesson.words.map((word) => ({ lessonId: lesson.id, word }))) : studiedCards(progress, schedule)).map(({ lessonId, word }) => [wordKey(lessonId, word.english), true]));

export function hasStudiedWords(progress: Record<string, number>, schedule: ReviewSchedule) {
  return studiedCards(progress, schedule).length > 0;
}

function dueCards(progress: Record<string, number>, schedule: ReviewSchedule, today: string) {
  return studiedCards(progress, schedule).filter((card) => {
    const entry = schedule[wordKey(card.lessonId, card.word.english)];
    return !entry || entry.due <= today;
  });
}

export function countDueReviews(progress: Record<string, number>, schedule: ReviewSchedule, today = dateKey(new Date())) {
  return dueCards(progress, schedule, today).length;
}

/** Due words, the ones with mistakes first, then the longest overdue. */
export function getReviewCards(progress: Record<string, number>, difficult: string[], schedule: ReviewSchedule, count = 10, today = dateKey(new Date())): ReviewCard[] {
  const rank = (card: ReviewCard) => {
    const key = wordKey(card.lessonId, card.word.english);
    return `${difficult.includes(key) ? 0 : 1}${schedule[key]?.due ?? ''}`;
  };
  return dueCards(progress, schedule, today).sort((a, b) => rank(a).localeCompare(rank(b))).slice(0, count);
}

/** Words answered wrongly, available at once instead of waiting for the review date. */
export function getMistakeCards(difficult: string[], count = 10): ReviewCard[] {
  return lessons.flatMap((lesson) => lesson.words
    .filter((word) => difficult.includes(wordKey(lesson.id, word.english)))
    .map((word) => ({ lessonId: lesson.id, word }))).slice(0, count);
}
