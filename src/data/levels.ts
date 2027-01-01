import { isNodeDone, pathNodes, stages, type Done } from './curriculum';
import { pass } from './pass';

/**
 * How good the learner's English is. A level holds several stages of the path and ends with the exam of its last one;
 * topics come back in a higher level with harder language. Stars have nothing to do with it.
 */
// What belongs to each level: docs/mufredat-denetimi.md, after the Cambridge lists for ages 6-12.
export const levels = [
  { title: 'Boshlang‘ich', cefr: 'Pre-A1', stages: [0, 1, 2, 3, 4] },
  { title: 'Asosiy', cefr: 'A1', stages: [5, 6, 7, 8, 9] },
  { title: 'Mustaqil', cefr: 'A2', stages: [10, 11, 12, 13, 14] },
];
/** The level a stage belongs to, from 0. */
export const levelOf = (stage: number) => Math.max(0, levels.findIndex((level) => level.stages.includes(stage)));
/** The level that this exam ends, from 1; nothing for the other exams. */
export const levelEndedBy = (exam: string) => levels.findIndex((level) => `exam-${level.stages.at(-1)! + 1}` === exam) + 1 || undefined;
export function levelProgress(level: number, done: Done) {
  const nodes = levels[level].stages.flatMap((stage) => stages[stage].units).flatMap((unit) => unit.nodes);
  return { have: nodes.filter((node) => isNodeDone(node, done)).length, need: nodes.length };
}

/** After this many lessons each game opens, in the order of the list of games. */
export const gameOpens = [0, 1, 3, 6, 9, 13, 18];
export const lessonsDone = (done: Done) => pathNodes.filter((node) => isNodeDone(node, done)).length;
export const openGames = (done: Done) => { if (pass.all) return gameOpens.length; const count = lessonsDone(done); return gameOpens.filter((after) => after <= count).length; };
