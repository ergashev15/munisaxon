export const MIN_AGE = 6;
export const MAX_AGE = 15;
export const ages = Array.from({ length: MAX_AGE - MIN_AGE + 1 }, (_, index) => MIN_AGE + index);

export type AgeGroup = '6-8' | '9-11' | '12-15';

export function groupForAge(age: number): AgeGroup {
  return age <= 8 ? '6-8' : age <= 11 ? '9-11' : '12-15';
}

export const ageInfo: Record<AgeGroup, { title: string; detail: string; samples: string[]; dailyXp: number }> = {
  '6-8': {
    title: 'Rasm va ovoz bilan', dailyXp: 20,
    detail: 'Har darsda 4 ta so‘z. Rasmni topasan, eshitasan, juftlaysan.',
    samples: ['Ranglar', 'Hayvonlar', 'Oila', 'Mevalar'],
  },
  '9-11': {
    title: 'So‘zdan gapga', dailyXp: 30,
    detail: 'Har darsda 8 ta so‘z. So‘z yozasan, gap tuzasan, suhbatni tushunasan.',
    samples: ['Maktab', 'Shahar', 'Sport', 'am, is, are'],
  },
  '12-15': {
    title: 'Erkin gapirish sari', dailyXp: 40,
    detail: 'Zamonlar, uzunroq hikoyalar, eshitib yozish va inglizcha izohlar.',
    samples: ['Texnologiya', 'Sayohat', 'Past Simple', 'Atrof-muhit'],
  },
};
