import { emptyHome, type CareId, type CatHome } from './cat-home';
import type { Failed } from './exam';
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
  /** Lessons finished for the first time on `newDay`. */
  newDay: string | null;
  newCount: number;
  /** Games and repeated lessons finished on `extraDay`; a copy saved by an older version has none. */
  extraDay: string | null;
  /** The last day with a finished game; a copy saved by an older version has none. */
  gameDay: string | null;
  extraCount: number;
  /** The last exam, while it is not passed. */
  exam: Failed | null;
  home: CatHome;
};
export const initialStats: Stats = {
  xp: 0, streak: 0, bestStreak: 0, lastDay: null, matched: {}, games: {}, difficult: [],
  todayDay: null, todayXp: 0, practiceDay: null, reviewCount: 0,
  reviewSchedule: {}, dialogues: {}, stories: {}, perfect: false, newDay: null, newCount: 0, extraDay: null, extraCount: 0, gameDay: null, exam: null, home: emptyHome,
};

/** `path` is the lesson this learner starts from. Older versions had one start for each age; theirs are kept as they are. */
export type Start = Partial<Record<string, string>>;

/** Everything that is kept in the account. */
export type Snapshot = {
  progress: Progress; stats: Stats;
  start: Start;
  /** Marks of the last saves, only in the saved copy: they tell a device that a save arrived although its answer was lost. */
  saves?: string[];
};
export const emptySnapshot: Snapshot = { progress: {}, stats: initialStats, start: {} };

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

/** The later try counts; an exam that one device has passed is over for all. */
function mergeExam(r: Failed | null, l: Failed | null, b: Failed | null, progress: Progress): Failed | null {
  const last = !r || (l && l.at > r.at) ? l : r;
  if (!last || progress[last.id] !== undefined || (last.at === b?.at && (!l || !r))) return null;
  return { ...last, ready: [r, l].some((item) => item?.at === last.at && item.ready) };
}

/** Everything bought on either device stays; only stars spent since the last sync are added. */
function mergeHome(r: CatHome = emptyHome, l: CatHome = emptyHome, b: CatHome = emptyHome): CatHome {
  const care = { ...r.care };
  for (const [id, day] of Object.entries(l.care) as [CareId, string][]) if (day > (care[id] ?? '')) care[id] = day;
  // An older version drops the wall from the saved copy; it stays on the device that chose it.
  const wall = l.wall !== b.wall ? l.wall : r.wall ?? l.wall;
  // What this device put away or back since the last sync is done to the saved copy as well.
  const [mine, before] = [l.away ?? [], b.away ?? []];
  // The same for every thing that was dragged somewhere.
  const spots = { ...b.spots, ...r.spots };
  for (const [place, spot] of Object.entries(l.spots ?? {})) if (String(spot) !== String(b.spots?.[place])) spots[place] = spot;
  for (const place of Object.keys(b.spots ?? {})) if ((l.spots && !l.spots[place]) || (r.spots && !r.spots[place] && String(l.spots?.[place]) === String(b.spots?.[place]))) delete spots[place];
  const away = [...new Set([...(r.away ?? before).filter((place) => mine.includes(place) || !before.includes(place)), ...mine.filter((place) => !before.includes(place) || !r.away)])];
  const fed = !r.fed || (l.fed && l.fed.day > r.fed.day) ? l.fed : !l.fed || r.fed.day > l.fed.day ? r.fed : { ...l.fed, parts: [...new Set([...r.fed.parts, ...l.fed.parts])] };
  return {
    spent: r.spent + Math.max(0, l.spent - b.spent), owned: [...new Set([...r.owned, ...l.owned])], care,
    careCount: r.careCount + Math.max(0, l.careCount - b.careCount),
    ...(wall ? { wall } : null), ...(away.length || r.away || l.away ? { away } : null), ...(Object.keys(spots).length || r.spots || l.spots ? { spots } : null), ...(fed ? { fed } : null),
  };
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
  const newDay = later(l.newDay, r.newDay);
  const newCount = l.newDay === r.newDay
    ? r.newCount + added(l.newCount, b.newDay === l.newDay ? b.newCount : 0)
    : newDay === l.newDay ? l.newCount : r.newCount;
  const extraDay = later(l.extraDay, r.extraDay);
  const extraCount = l.extraDay === r.extraDay
    ? r.extraCount + added(l.extraCount, b.extraDay === l.extraDay ? b.extraCount : 0)
    : extraDay === l.extraDay ? l.extraCount : r.extraCount;
  const streak = mergeStreak(l, r);

  const start = { ...local.start, ...remote.start };
  for (const [group, id] of Object.entries(local.start) as [string, string][]) if (id !== base.start?.[group]) start[group] = id;

  // The same order of keys as on the device: the two are compared as text.
  return {
    progress,
    stats: {
      xp: r.xp + added(l.xp, b.xp),
      streak, bestStreak: Math.max(streak, l.bestStreak, r.bestStreak), lastDay: later(l.lastDay, r.lastDay),
      matched: { ...r.matched, ...l.matched }, games, difficult: [...difficult], todayDay, todayXp,
      practiceDay: later(l.practiceDay, r.practiceDay), reviewCount: r.reviewCount + added(l.reviewCount, b.reviewCount),
      reviewSchedule, dialogues: { ...r.dialogues, ...l.dialogues }, stories: { ...r.stories, ...l.stories }, perfect: r.perfect || l.perfect, newDay, newCount, extraDay, extraCount, gameDay: later(l.gameDay ?? null, r.gameDay ?? null),
      exam: mergeExam(r.exam ?? null, l.exam ?? null, b.exam ?? null, progress),
      home: mergeHome(r.home, l.home, b.home),
    },
    start,
  };
}
