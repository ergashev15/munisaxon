import { lessons, wordKey, type Word } from './lessons';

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

export function countDueReviews(progress: Record<string, number>, schedule: ReviewSchedule, today = dateKey(new Date())) {
  return lessons.flatMap((lesson) => progress[lesson.id] === undefined ? [] : lesson.words.map((word) => wordKey(lesson.id, word.english)))
    .filter((key) => !schedule[key] || schedule[key].due <= today).length;
}

function rotate<T>(items: T[], offset: number): T[] {
  if (items.length === 0) return items;
  const start = offset % items.length;
  return [...items.slice(start), ...items.slice(0, start)];
}

export function getReviewCards(progress: Record<string, number>, difficult: string[], schedule: ReviewSchedule, round = 0, count = 5): ReviewCard[] {
  const all = lessons.flatMap((lesson) => lesson.words.map((word) => ({ lessonId: lesson.id, word })));
  const studied = all.filter((card) => progress[card.lessonId] !== undefined);
  const due = studied.filter((card) => {
    const entry = schedule[wordKey(card.lessonId, card.word.english)];
    return !entry || entry.due <= dateKey(new Date());
  });
  const hard = due.filter((card) => difficult.includes(wordKey(card.lessonId, card.word.english)));
  const easy = due.filter((card) => !difficult.includes(wordKey(card.lessonId, card.word.english)));
  return [...rotate(hard, round * count), ...rotate(easy, round * count)].slice(0, count);
}
