import { nextNode, type Done } from './curriculum';
import { examState, FIX } from './exam';
import { newToday } from './finish';
import type { Stats } from './merge';
import { countDueReviews, dateKey } from './review';
import { gameList } from './session';
import { openGames } from './levels';

/** `id` is the address of the session that does the task; a finished task may have none. */
export type Task = { kind: 'lesson' | 'exam' | 'fix' | 'review' | 'game'; id?: string; count?: number; done: boolean };

/** What belongs to this day: a new lesson, the words whose day has come, and one game with the learned words. */
export function todayTasks(start: string | undefined, { progress, stats }: Done & { stats: Stats }, now = new Date()): Task[] {
  const today = dateKey(now);
  const learned = newToday(stats, now) > 0;
  const next = nextNode(start, { progress, stats });
  // An exam that waits is no lesson for now.
  const exam = next?.kind === 'exam' ? examState(stats, next.id, now) : undefined;
  const waits = !!exam && !exam.open;
  const due = countDueReviews(progress, stats.reviewSchedule, today);
  const open = gameList.slice(0, openGames({ progress, stats }));
  // Another game every day, of those that are open.
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000);
  return [
    ...((next && !waits) || learned ? [{ kind: exam?.open && !learned ? 'exam' as const : 'lesson' as const, id: waits ? undefined : next?.id, done: learned }] : []),
    ...(waits ? [{ kind: 'fix' as const, id: FIX, done: !exam.repeat }] : []),
    ...(due || stats.practiceDay === today ? [{ kind: 'review' as const, id: 'review', count: due, done: !due }] : []),
    { kind: 'game', id: `game-${open[day % open.length].id}`, done: stats.gameDay === today },
  ];
}
