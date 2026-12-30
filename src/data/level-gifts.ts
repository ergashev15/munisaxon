import type { AgeGroup } from './ages';
import { conversations, stories } from './conversations';
import { isReached, pathNodes } from './curriculum';
import { gameList } from './session';

/** The stories or talks of an age, from easy to hard: a new one opens with every level. */
export function tales(kind: 'story' | 'talk', group: AgeGroup) {
  const order = pathNodes(group).map((node) => node.id);
  const all: { id: string; age: AgeGroup; title: string; coverKey: string; lines: unknown[] }[] = kind === 'story' ? stories : conversations;
  return all.filter((item) => item.age === group).map((item) => ({ item, id: `${kind}-${item.id}` })).sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
}

/** Levels that bring a badge on the profile. */
export const levelBadges = [5, 10, 20, 30];

type Learner = { group: AgeGroup; start?: string } & Parameters<typeof isReached>[2];
/** `id` is the address of the lesson, `title` is written in Uzbek; a badge has neither. */
export type Gift = { kind: 'game' | 'story' | 'talk'; id: string; title: string; coverKey: string } | { kind: 'badge' };

/** What a level opens. Stories that the path has opened already are nothing new. */
export function levelGifts(level: number, { group, start, progress, stats }: Learner): Gift[] {
  const game = gameList[group][level - 1];
  const story = tales('story', group)[level - 1];
  const talk = tales('talk', group)[level - 1];
  const fresh = (id: string, done: Record<string, boolean>, key: string) => !done[key] && !isReached(group, start, { progress, stats }, id);
  return [
    ...(game ? [{ kind: 'game' as const, id: `game-${game.id}`, title: game.title, coverKey: game.coverKey }] : []),
    ...(story && fresh(story.id, stats.stories, story.item.id) ? [{ kind: 'story' as const, id: story.id, title: story.item.title, coverKey: story.item.coverKey }] : []),
    ...(talk && fresh(talk.id, stats.dialogues, talk.item.id) ? [{ kind: 'talk' as const, id: talk.id, title: talk.item.title, coverKey: talk.item.coverKey }] : []),
    ...(levelBadges.includes(level) ? [{ kind: 'badge' as const }] : []),
  ];
}

/** The nearest level that opens something; nothing after the last badge. */
export function nextGift(level: number, learner: Learner): { level: number; gift: Gift } | undefined {
  for (let next = level + 1; next <= levelBadges.at(-1)!; next++) {
    const [gift] = levelGifts(next, learner);
    if (gift) return { level: next, gift };
  }
}
