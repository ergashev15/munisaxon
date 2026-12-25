import type { ReviewSchedule } from './review';

export type Progress = Record<string, number>;
export type Stats = {
  xp: number;
  streak: number;
  bestStreak: number;
  lastDay: string | null;
  matched: Record<string, boolean>;
  games: Record<string, number>;
  difficult: string[];
  todayDay: string | null;
  todayXp: number;
  practiceDay: string | null;
  reviewCount: number;
  reviewSchedule: ReviewSchedule;
  dialogues: Record<string, boolean>;
  stories: Record<string, boolean>;
  perfect: boolean;
};
export const initialStats: Stats = {
  xp: 0, streak: 0, bestStreak: 0, lastDay: null, matched: {}, games: {}, difficult: [],
  todayDay: null, todayXp: 0, practiceDay: null, reviewCount: 0,
  reviewSchedule: {}, dialogues: {}, stories: {}, perfect: false,
};

/** Everything that is kept in the account. */
export type Snapshot = { progress: Progress; stats: Stats; age: number | null };
export const emptySnapshot: Snapshot = { progress: {}, stats: initialStats, age: null };

const dayNumber = (day: string) => {
  const [year, month, date] = day.split('-').map(Number);
  return Math.round(Date.UTC(year, month - 1, date) / 86400000);
};
const later = (a: string | null, b: string | null) => ((a ?? '') >= (b ?? '') ? a : b);

/** Lesson days on two devices form one streak when they overlap or follow each other. */
function mergeStreak(a: Stats, b: Stats) {
  if (!a.lastDay || !b.lastDay) return a.lastDay ? a.streak : b.streak;
  const [newer, older] = a.lastDay >= b.lastDay ? [a, b] : [b, a];
  const [end, olderEnd] = [dayNumber(newer.lastDay!), dayNumber(older.lastDay!)];
  const [start, olderStart] = [end - newer.streak + 1, olderEnd - older.streak + 1];
  return olderEnd >= start - 1 ? end - Math.min(start, olderStart) + 1 : newer.streak;
}

/**
 * Joins the saved copy of the account with this device. `base` is what both had after the last sync:
 * only what the device earned since then is added, so nothing is lost and nothing is counted twice.
 */
export function mergeSnapshots(remote: Snapshot, local: Snapshot, base: Snapshot = emptySnapshot): Snapshot {
  const [r, l, b] = [remote.stats, local.stats, base.stats];
  const added = (now: number, before: number) => Math.max(0, now - before);

  const progress = { ...remote.progress };
  for (const [id, score] of Object.entries(local.progress)) progress[id] = Math.max(progress[id] ?? 0, score);
  const games = { ...r.games };
  for (const [id, count] of Object.entries(l.games)) games[id] = (games[id] ?? 0) + added(count, b.games[id] ?? 0);

  const difficult = new Set(r.difficult);
  for (const key of b.difficult) if (!l.difficult.includes(key)) difficult.delete(key);
  for (const key of l.difficult) if (!b.difficult.includes(key)) difficult.add(key);

  const reviewSchedule = { ...r.reviewSchedule };
  const same = (x?: { due: string; level: number }, y?: { due: string; level: number }) => x?.due === y?.due && x?.level === y?.level;
  for (const [key, entry] of Object.entries(l.reviewSchedule)) {
    const saved = reviewSchedule[key];
    if (same(entry, b.reviewSchedule[key]) && saved) continue;
    if (!saved || same(saved, b.reviewSchedule[key]) || entry.due > saved.due) reviewSchedule[key] = entry;
  }

  const todayDay = later(l.todayDay, r.todayDay);
  const todayXp = l.todayDay === r.todayDay
    ? r.todayXp + added(l.todayXp, b.todayDay === l.todayDay ? b.todayXp : 0)
    : todayDay === l.todayDay ? l.todayXp : r.todayXp;
  const streak = mergeStreak(l, r);

  return {
    progress,
    age: local.age !== null && base.age !== null && local.age !== base.age ? local.age : remote.age ?? local.age,
    stats: {
      xp: r.xp + added(l.xp, b.xp),
      streak, bestStreak: Math.max(streak, l.bestStreak, r.bestStreak), lastDay: later(l.lastDay, r.lastDay),
      matched: { ...r.matched, ...l.matched }, games, difficult: [...difficult], todayDay, todayXp,
      practiceDay: later(l.practiceDay, r.practiceDay), reviewCount: r.reviewCount + added(l.reviewCount, b.reviewCount),
      reviewSchedule, dialogues: { ...r.dialogues, ...l.dialogues }, stories: { ...r.stories, ...l.stories }, perfect: r.perfect || l.perfect,
    },
  };
}
