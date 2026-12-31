/** Two questions on one stage; whoever does not manage them starts there. */
type Check = { questions: [string, string] }[];

/** From easy to hard, one pair for every stage but the last. */
export const levelCheck: Check = [
  { questions: ['animals:Dog', 'family:Grandmother'] },
  { questions: ['clothes:Gloves', 'g-i-have:0'] },
  { questions: ['g-to-be:0', 'school:Scissors'] },
  { questions: ['places:Library', 'g-wh:0'] },
];

/**
 * Reads the answers given so far and finds the stage, from 0. One slip is forgiven when the next, harder stage goes well;
 * two wrong answers on a stage, or a slip on two stages in a row, end the check.
 */
export function readLevel(answers: boolean[]): { finished: boolean; stage: number } {
  let slipped: number | null = null;
  for (const index of levelCheck.keys()) {
    const given = answers.slice(index * 2, index * 2 + 2);
    if (given.length < 2) return { finished: false, stage: slipped ?? index };
    const right = given.filter(Boolean).length;
    if (right === 0 || (right === 1 && slipped !== null)) return { finished: true, stage: slipped ?? index };
    slipped = right === 1 ? index : null;
  }
  return { finished: true, stage: slipped ?? levelCheck.length };
}
