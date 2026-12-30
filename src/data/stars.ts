/** Stars are counted for good; spending them on the kitten never lowers the level. */
export type StarPart = { from: 'lesson' | 'review' | 'game' | 'perfect' | 'goal' | 'streak'; stars: number };
/** What one finished session brought. `level` is set only when a new level was reached. */
export type Earned = { stars: number; parts: StarPart[]; level?: number; /** The day streak grew with this session. */ streakGrew?: true };

/** 50 stars for the second level, and 20 more for each one after it: 50, 120, 210, 320... */
export const levelStart = (level: number) => 10 * (level - 1) * (level + 3);
export function learnerLevel(stars: number) {
  let level = 1;
  while (stars >= levelStart(level + 1)) level += 1;
  return { level, have: stars - levelStart(level), need: levelStart(level + 1) - levelStart(level) };
}

export function earn({ from, stars, perfect, today, goal, total, streak, newDay }: {
  from: 'lesson' | 'review' | 'game'; stars: number;
  /** All answers were right in this lesson for the first time. */ perfect: boolean;
  /** Stars of this day and of all days before the session. */ today: number; total: number; goal: number;
  /** Days in a row with this one; `newDay` is the first session of the day. */ streak: number; newDay: boolean;
}): Earned {
  const parts: StarPart[] = [{ from, stars }];
  if (perfect) parts.push({ from: 'perfect', stars: 5 });
  const sum = () => parts.reduce((all, part) => all + part.stars, 0);
  if (today < goal && today + sum() >= goal) parts.push({ from: 'goal', stars: 5 });
  if (newDay && streak === 3) parts.push({ from: 'streak', stars: 10 });
  if (newDay && streak % 7 === 0) parts.push({ from: 'streak', stars: 20 });
  const { level } = learnerLevel(total + sum());
  return { stars: sum(), parts, ...(level > learnerLevel(total).level ? { level } : null), ...(newDay && streak > 1 ? { streakGrew: true as const } : null) };
}
