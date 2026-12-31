import { stageOfLesson, stages } from './curriculum';
import { FIX } from './exam';
import { openGames } from './levels';
import { getLesson } from './lessons';
import type { Progress, Stats } from './merge';
import { dateKey, nextReview } from './review';
import type { Session } from './session';
import { gradeOf, hardness } from './styles';
import { earn, EXAM_PASS, extraStars, FULL_EXTRAS, lessonStars, reviewStars, type Earned } from './stars';

function yesterday(now: Date) {
  return dateKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1));
}

/** A streak is alive if the last lesson was today or yesterday. */
export function currentStreak(stats: Stats, now = new Date()) {
  return stats.lastDay === dateKey(now) || stats.lastDay === yesterday(now) ? stats.streak : 0;
}

export function xpToday(stats: Stats, now = new Date()) {
  return stats.todayDay === dateKey(now) ? stats.todayXp : 0;
}

/** How many lessons were finished for the first time today. */
export function newToday(stats: Stats, now = new Date()) {
  return stats.newDay === dateKey(now) ? stats.newCount : 0;
}

/** How many games and repeated lessons were finished today. */
const extrasToday = (stats: Stats, now: Date) => (stats.extraDay === dateKey(now) ? stats.extraCount : 0);

/** What a finished session changes: the results, the words to repeat, the days in a row and the stars. */
export function finishSession({ progress, stats: before, session: { id, kind, keys }, missed, goal, now }: {
  progress: Progress; stats: Stats; session: Pick<Session, 'id' | 'kind' | 'keys'>; missed: string[]; /** Stars of the daily goal. */ goal: number; now: Date;
}): { progress: Progress; stats: Stats; earned: Earned } {
  const today = dateKey(now);
  const next: Stats = { ...before };
  let updated = progress;
  const played = extrasToday(before, now);
  const right = keys.filter((key) => !missed.includes(key)).length;
  let xp = extraStars(played);
  let fixed = 0;
  let isNew = false;
  let perfect = false;
  /** A harder stage brings more for something new. */
  const more = stageOfLesson(id) < stages.length ? hardness[gradeOf(stageOfLesson(id))].stars : 0;

  const exam = !id.startsWith('exam-') ? undefined : right >= keys.length * EXAM_PASS ? 'passed' as const : 'failed' as const;

  // An exam that was not passed leaves no progress: first its mistakes are repeated, then it opens again.
  const fix = id === FIX;
  if (exam === 'failed') next.exam = { id, at: now.toISOString(), missed: missed.slice(0, 10), ready: false };
  if (exam === 'passed') {
    next.exam = null;
    next.home = { ...before.home, owned: [...new Set([...before.home.owned, id.replace('exam-', 'prize:')])] };
  }
  if (fix) { xp = 10; next.exam = before.exam && { ...before.exam, ready: true }; }
  if (exam !== 'failed' && (kind === 'words' || kind === 'phrases' || kind === 'letters')) {
    const [lessonId, part] = id.split('~');
    // Whoever has finished the whole topic knows its halves too.
    const whole = part ? progress[lessonId] : undefined;
    const best = progress[id] ?? (whole === undefined ? undefined : Math.min(whole, keys.length));
    perfect = right === keys.length && (best ?? 0) < right;
    updated = { ...progress, [id]: Math.max(progress[id] ?? 0, right) };
    // Both halves together finish the whole topic.
    if (part && updated[`${lessonId}~1`] !== undefined && updated[`${lessonId}~2`] !== undefined) {
      updated[lessonId] = Math.min(getLesson(lessonId)!.words.length,
        Math.max(updated[lessonId] ?? 0, updated[`${lessonId}~1`] + updated[`${lessonId}~2`]));
    }
    isNew = best === undefined;
    ({ stars: xp, fixed } = lessonStars(right, keys.length, best, played));
    if (isNew) xp += more;
    next.perfect = before.perfect || right === keys.length;
  } else if (kind === 'story') {
    const story = id.slice('story-'.length);
    isNew = !before.stories[story];
    if (isNew) xp = 15 + more;
    next.stories = { ...before.stories, [story]: true };
  } else if (kind === 'talk') {
    const talk = id.slice('talk-'.length);
    isNew = !before.dialogues[talk];
    if (isNew) xp = 15 + more;
    next.dialogues = { ...before.dialogues, [talk]: true };
  } else if (kind === 'review') {
    xp = reviewStars(right, before.practiceDay !== today);
    next.practiceDay = today;
    next.reviewCount = before.reviewCount + 1;
  } else if (kind === 'game' && !fix) {
    next.gameDay = today;
    next.games = { ...before.games, [id]: (before.games[id] ?? 0) + 1 };
  }

  if (kind === 'words' || kind === 'review') {
    const schedule = { ...before.reviewSchedule };
    const difficult = new Set(before.difficult);
    for (const key of keys) {
      const wrong = missed.includes(key);
      if (wrong) difficult.add(key); else difficult.delete(key);
      if (kind === 'review' || wrong || !schedule[key]) schedule[key] = nextReview(schedule[key], !wrong, now);
    }
    next.reviewSchedule = schedule;
    next.difficult = [...difficult];
  }

  // An exam that was not passed is no practice.
  const extra = !isNew && kind !== 'review' && !fix && !exam;
  if (extra) { next.extraCount = played + 1; next.extraDay = today; }
  if (isNew) { next.newCount = newToday(before, now) + 1; next.newDay = today; }
  next.streak = before.lastDay === today ? before.streak : before.lastDay === yesterday(now) ? before.streak + 1 : 1;
  next.bestStreak = Math.max(before.bestStreak, next.streak);
  const earned: Earned = earn({
    from: kind === 'review' || kind === 'game' ? kind : 'lesson', stars: xp, fixed, perfect, exam: exam === 'passed' && isNew, today: xpToday(before, now),
    goal, streak: next.streak, newDay: before.lastDay !== today,
  });
  if (extra && played >= FULL_EXTRAS) earned.tired = true;
  if (exam) earned.exam = exam;
  const [games, after] = [openGames({ progress, stats: before }), openGames({ progress: updated, stats: next })];
  if (after > games) earned.game = after - 1;
  next.xp = before.xp + earned.stars;
  next.todayXp = xpToday(before, now) + earned.stars;
  next.todayDay = today;
  next.lastDay = today;
  return { progress: updated, stats: next, earned };
}
