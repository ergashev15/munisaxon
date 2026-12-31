import { nextNode, type Done } from './curriculum';
import { newToday } from './finish';
import type { Stats } from './merge';
import { countDueReviews, dateKey } from './review';
import { gameList } from './session';
import { learnerLevel } from './stars';

/** `id` is the address of the session that does the task; a finished task may have none. */
export type Task = { kind: 'lesson' | 'review' | 'game'; id?: string; count?: number; done: boolean };

/** What belongs to this day: a new lesson, the words whose day has come, and one game with the learned words. */
export function todayTasks(start: string | undefined, { progress, stats }: Done & { stats: Stats }, now = new Date()): Task[] {
  const today = dateKey(now);
  const learned = newToday(stats, now) > 0;
  const next = nextNode(start, { progress, stats });
  const due = countDueReviews(progress, stats.reviewSchedule, today);
  const open = gameList.slice(0, learnerLevel(stats.xp).level);
  // Another game every day, of those that are open.
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000);
  return [
    ...(next || learned ? [{ kind: 'lesson' as const, id: next?.id, done: learned }] : []),
    ...(due || stats.practiceDay === today ? [{ kind: 'review' as const, id: 'review', count: due, done: !due }] : []),
    { kind: 'game', id: `game-${open[day % open.length].id}`, done: stats.extraDay === today && stats.extraCount > 0 },
  ];
}
