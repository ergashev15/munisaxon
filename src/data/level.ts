import type { AgeGroup } from './ages';

/** Two questions on one level; whoever does not manage them starts at `start`. */
type Stage = { start: string; questions: [string, string] };
type Check = { stages: Stage[]; /** The start when every level was passed. */ top: string };

/** From easy to hard. The youngest have no check: they start with letters and first words. */
export const levelChecks: Partial<Record<AgeGroup, Check>> = {
  '9-12': {
    stages: [
      { start: 'greetings', questions: ['animals:Dog', 'family:Grandmother'] },
      { start: 'school', questions: ['g-to-be:0', 'school:Scissors'] },
      { start: 'days', questions: ['g-present-simple:1', 'g-time:1'] },
      { start: 'places', questions: ['places:Library', 'g-there-is:1'] },
      { start: 'sports', questions: ['g-wh:0', 'g-was:1'] },
      { start: 'seasons', questions: ['g-now:0', 'g-past:1'] },
    ],
    top: 'space',
  },
};

/**
 * Reads the answers given so far. One slip is forgiven when the next, harder level goes well;
 * two wrong answers on a level, or a slip on two levels in a row, end the check.
 */
export function readLevel({ stages, top }: Check, answers: boolean[]): { finished: boolean; start: string } {
  let slipped: string | null = null;
  for (const [index, stage] of stages.entries()) {
    const given = answers.slice(index * 2, index * 2 + 2);
    if (given.length < 2) return { finished: false, start: slipped ?? stage.start };
    const right = given.filter(Boolean).length;
    if (right === 0 || (right === 1 && slipped)) return { finished: true, start: slipped ?? stage.start };
    slipped = right === 1 ? stage.start : null;
  }
  return { finished: true, start: slipped ?? top };
}
