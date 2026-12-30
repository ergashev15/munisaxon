export const MIN_AGE = 6;
export const MAX_AGE = 12;
export const ages = Array.from({ length: MAX_AGE - MIN_AGE + 1 }, (_, index) => MIN_AGE + index);

/** Older versions went up to 15; those learners go on as the oldest age there is now. */
export const readAge = (age: number) => Math.min(age, MAX_AGE);

export type AgeGroup = '6-8' | '9-12';

export function groupForAge(age: number): AgeGroup {
  return age <= 8 ? '6-8' : '9-12';
}

export const ageInfo: Record<AgeGroup, { title: string; samples: string[]; dailyXp: number; /** New lessons in a day; after them the app suggests a rest. */ dailyLessons: number }> = {
  '6-8': {
    title: 'Rasm va ovoz bilan', dailyXp: 20, dailyLessons: 3,
    samples: ['Ranglar', 'Hayvonlar', 'Oila', 'Mevalar'],
  },
  '9-12': {
    title: 'So‘zdan gapga', dailyXp: 30, dailyLessons: 3,
    samples: ['Maktab', 'Shahar', 'Sport', 'to be'],
  },
};
