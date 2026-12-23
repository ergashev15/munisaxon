import type { AgeGroup } from '@/state/progress';

export type ExerciseKind = 'picture' | 'listenWord' | 'translateEnglish' | 'translateUzbek' | 'listenPicture' | 'spell' | 'listenSpell';

const exerciseOrders: Record<AgeGroup, ExerciseKind[]> = {
  '7-9': ['picture', 'listenWord', 'translateEnglish', 'translateUzbek', 'listenPicture'],
  '10-12': ['picture', 'listenWord', 'translateUzbek', 'spell', 'listenPicture', 'translateEnglish'],
  '13-15': ['translateUzbek', 'listenWord', 'spell', 'listenPicture', 'translateEnglish', 'listenSpell'],
};

export function getExerciseKind(ageGroup: AgeGroup, index: number): ExerciseKind {
  const order = exerciseOrders[ageGroup];
  return order[index % order.length];
}

export function getLetterTiles(word: string, distractor: string, withDistractors: boolean) {
  const letters = word.toUpperCase().replace(/[^A-Z]/g, '').split('');
  const extras = withDistractors ? distractor.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 2).split('') : [];
  return { letters, tiles: [...letters, ...extras].reverse().map((letter, tileIndex) => ({ letter, tileIndex })) };
}
