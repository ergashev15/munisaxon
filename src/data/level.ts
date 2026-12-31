/** The check asks one question for each unit of a stage, on the five stages of the first level. */
export const CHECKED_STAGES = 5;
export const UNITS = 5;

/**
 * Reads the answers given so far and finds the place to start: a stage and a unit in it, both from 0. One slip in a stage is forgiven;
 * the second one ends the check, and the learner starts with the first unit that went wrong.
 */
export function readLevel(answers: boolean[]): { finished: boolean; stage: number; unit: number } {
  for (let stage = 0; stage < CHECKED_STAGES; stage++) {
    const given = answers.slice(stage * UNITS, (stage + 1) * UNITS);
    if (given.filter((right) => !right).length > 1) return { finished: true, stage, unit: given.indexOf(false) };
    if (given.length < UNITS) return { finished: false, stage, unit: 0 };
  }
  return { finished: true, stage: CHECKED_STAGES, unit: 0 };
}
