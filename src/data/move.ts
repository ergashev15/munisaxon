import { firstNode, isNodeDone, stages } from './curriculum';
import { initialStats, type Progress, type Snapshot, type Stats } from './merge';

/** Where the two older paths, by age, began their parts, as a stage of the path of today. */
const oldStarts: Record<string, number> = {
  greetings: 0, family: 0, toys: 0, school: 2, days: 2, people: 2, places: 3, food: 3, sports: 3, seasons: 5, animals: 4, music: 3, space: 9, city: 7,
};

/**
 * A learner of an older version, who had picked an age, goes on in the first stage that is less than half done;
 * the older ones had started with school words. Whoever has done nothing yet is asked anew.
 */
function startOf(start: Snapshot['start'], age: number | null, progress: Progress, stats: Stats) {
  if (start.path || !Object.keys(progress).length) return start.path;
  const from = age !== null && age > 8 ? oldStarts[start['9-12'] ?? 'school'] ?? 0 : 0;
  const half = (index: number) => {
    const nodes = stages[index].units.flatMap((unit) => unit.nodes).filter((node) => node.kind === 'words');
    return nodes.filter((node) => isNodeDone(node, { progress, stats })).length * 2 >= nodes.length;
  };
  let stage = from;
  while (stage < stages.length - 1 && half(stage)) stage += 1;
  return firstNode(stage);
}

/** Reads what any version has saved, on the device or in the account. The age of older versions is used once and not kept. */
export function readSnapshot({ progress, stats, start = {}, age = null, saves }: Omit<Snapshot, 'start'> & { start?: Snapshot['start']; age?: number | null }): Snapshot {
  const path = startOf(start, age, progress, { ...initialStats, ...stats });
  return { progress, stats, start: path ? { ...start, path } : start, ...(saves && { saves }) };
}
