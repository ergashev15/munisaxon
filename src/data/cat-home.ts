import type { AgeGroup } from './ages';
import { getLesson, wordKey } from './lessons';
import { dateKey } from './review';

export type CareId = 'food' | 'wash' | 'play' | 'sleep';
/** The kitten's life. Stars are the XP that has not been spent yet, so nothing here can lower the XP itself. */
export type CatHome = {
  spent: number;
  owned: string[];
  /** The last day of each kind of care. */
  care: Partial<Record<CareId, string>>;
  careCount: number;
  /** The colour of the room, once one was bought. */
  wall?: string;
};
export const emptyHome: CatHome = { spent: 0, owned: [], care: {}, careCount: 0 };

/** The kitten asks in English; every line here has a recording. `scene` is where it happens and `action` what the kitten does there. */
export const cares: { id: CareId; english: string; title: string; image: number; scene: number; action: number; lessons: string[]; first?: string; ask: string; asked: string }[] = [
  { id: 'food', english: 'Food', title: 'Taom', image: require('../../assets/images/care/food.png') as number, scene: require('../../assets/images/care/food_place.jpg') as number, action: require('../../assets/images/care/food_film.webp') as number, lessons: ['fruits', 'food'], ask: 'I am hungry.', asked: 'Qornim och.' },
  { id: 'wash', english: 'Wash', title: 'Yuvinish', image: require('../../assets/images/care/wash.png') as number, scene: require('../../assets/images/care/wash_place.jpg') as number, action: require('../../assets/images/care/wash_film.webp') as number, lessons: ['body'], ask: 'Can you help me, please?', asked: 'Menga yordam bera olasanmi?' },
  { id: 'play', english: 'Play', title: 'O‘yin', image: require('../../assets/images/care/play.png') as number, scene: require('../../assets/images/care/play_place.jpg') as number, action: require('../../assets/images/care/play_film.webp') as number, lessons: ['things', 'music'], first: 'things:Ball', ask: 'Where is my ball?', asked: 'To‘pim qayerda?' },
  { id: 'sleep', english: 'Sleep', title: 'Uyqu', image: require('../../assets/images/care/sleep.png') as number, scene: require('../../assets/images/care/sleep_place.jpg') as number, action: require('../../assets/images/care/sleep_film.webp') as number, lessons: ['home'], first: 'home:Bed', ask: 'I am sleepy.', asked: 'Uyqum keldi.' },
];
/** What a meal is bought for; the rest of the care is free. */
const foodPrices: Record<string, number> = {
  Banana: 3, Cherry: 3, Grape: 3, Orange: 3, Peach: 4, Pear: 3, Strawberry: 4, Watermelon: 5,
  Bread: 3, Milk: 4, Egg: 3, Rice: 4, Cake: 7, Cheese: 5, Soup: 6, Sandwich: 6,
};
export const foodPrice = (key: string) => foodPrices[key.split(':')[1]] ?? 0;
/** How many things the kitten asks for in one care. */
export const REQUESTS = 3;
/** One full day of care makes the kitten a level older. */
export const CARES_A_LEVEL = 4;
export const TOP_LEVEL = 10;

export const catLevel = (home: CatHome) => Math.min(TOP_LEVEL, 1 + Math.floor(home.careCount / CARES_A_LEVEL));
/** The kitten grows up with its level. `tall` is the height of the drawing in its square picture. */
export const stages = [
  { from: 1, image: require('../../assets/images/cat/baby.png') as number, tall: 0.51 },
  { from: 3, image: require('../../assets/images/cat/kitten.png') as number, tall: 0.66, grow: require('../../assets/images/cat/baby_to_kitten.webp') as number },
  { from: 6, image: require('../../assets/images/cat/junior.png') as number, tall: 0.77, grow: require('../../assets/images/cat/kitten_to_junior.webp') as number },
  { from: 9, image: require('../../assets/images/cat/adult.png') as number, tall: 0.87, grow: require('../../assets/images/cat/junior_to_adult.webp') as number },
];
export const catStage = (home: CatHome) => stages.findLast((stage) => stage.from <= catLevel(home))!;
export const starsLeft = (xp: number, home: CatHome) => Math.max(0, xp - home.spent);
export const isCaredFor = (home: CatHome, id: CareId, now = new Date()) => home.care[id] === dateKey(now);
/** What the kitten needs next today; nothing when the day is done. */
export const nextCare = (home: CatHome, now = new Date()) => cares.find((care) => !isCaredFor(home, care.id, now));

/** Things for the room. `x`, `bottom` and `width` are parts of the room's width. */
export const shopItems: { key: string; price: number; x: number; bottom: number; width: number; image: number }[] = [
  { key: 'things:Ball', price: 20, x: 0.08, bottom: 0.02, width: 0.14, image: require('../../assets/images/room/ball.png') as number },
  { key: 'farm:Duck', price: 25, x: 0.23, bottom: 0.02, width: 0.13, image: require('../../assets/images/room/duck.png') as number },
  { key: 'school:Chair', price: 30, x: 0.31, bottom: 0.17, width: 0.2, image: require('../../assets/images/room/chair.png') as number },
  { key: 'home:Lamp', price: 40, x: 0.4, bottom: 0.28, width: 0.27, image: require('../../assets/images/room/lamp.png') as number },
  { key: 'things:Clock', price: 50, x: 0.91, bottom: 0.72, width: 0.13, image: require('../../assets/images/room/clock.png') as number },
  { key: 'home:Table', price: 60, x: 0.6, bottom: 0.27, width: 0.18, image: require('../../assets/images/room/table.png') as number },
  { key: 'animals:Rabbit', price: 70, x: 0.92, bottom: 0.02, width: 0.16, image: require('../../assets/images/room/rabbit.png') as number },
  { key: 'transport:Train', price: 80, x: 0.76, bottom: 0.02, width: 0.17, image: require('../../assets/images/room/train.png') as number },
  { key: 'home:Sofa', price: 120, x: 0.81, bottom: 0.24, width: 0.34, image: require('../../assets/images/room/sofa.png') as number },
  { key: 'home:Bed', price: 150, x: 0.17, bottom: 0.24, width: 0.38, image: require('../../assets/images/room/bed.png') as number },
];

/** Colours for the room. Their words come in the first lessons, so the first stars already have a use. Green is there from the start. */
export const walls: { key: string; price: number; image: number }[] = [
  { key: 'colors:Green', price: 0, image: require('../../assets/images/room/living.jpg') as number },
  { key: 'colors:Blue', price: 40, image: require('../../assets/images/room/wall_blue.jpg') as number },
  { key: 'colors:Yellow', price: 60, image: require('../../assets/images/room/wall_yellow.jpg') as number },
  { key: 'colors:Pink', price: 80, image: require('../../assets/images/room/wall_pink.jpg') as number },
  { key: 'colors:Purple', price: 120, image: require('../../assets/images/room/wall_purple.jpg') as number },
  { key: 'more:Gold', price: 250, image: require('../../assets/images/room/wall_gold.jpg') as number },
];
export const isWall = (key: string) => walls.some((item) => item.key === key);
export const wallOf = (home: CatHome) => walls.find((item) => item.key === home.wall) ?? walls[0];
/** Everything that stars can buy for the room, the cheapest first. */
export const goods: { key: string; price: number; image: number }[] = [...shopItems, ...walls.slice(1)].sort((a, b) => a.price - b.price);

export type Thing = { key: string; english: string; uzbek: string };
const wordsOf = (lessonId: string): Thing[] => getLesson(lessonId)!.words.map((word) => ({ key: wordKey(lessonId, word.english), english: word.english, uzbek: word.uzbek }));
export const thing = (key: string) => wordsOf(key.split(':')[0]).find((word) => word.key === key)!;

const mix = <T,>(items: T[]) => {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

const uncounted = new Set(['Bread', 'Milk', 'Rice', 'Cake', 'Cheese', 'Soup']);
/** The whole request as the kitten would say it: "Some milk, please!", "Wash my nose, please!". */
export function requestText(id: CareId, english: string) {
  const word = english.toLowerCase();
  if (id === 'wash') return `Wash my ${word}, please!`;
  if (id !== 'food') return `The ${word}, please!`;
  return `${uncounted.has(english) ? 'Some' : /^[aeiou]/.test(word) ? 'An' : 'A'} ${word}, please!`;
}

/** Words from finished lessons. The kitten and its shop use no others. */
export type Met = Record<string, unknown>;
const foods = (met: Met) => cares[0].lessons.flatMap(wordsOf).filter((item) => met[item.key]);
/** The fewest stars that buy something to eat whose name the learner knows; `Infinity` before the first such lesson. */
export const cheapestFood = (met: Met) => Math.min(...foods(met).map((item) => foodPrice(item.key)));

/** The lesson with this word: half a topic for the youngest, the whole of it for the others. */
export function lessonFor(key: string, group: AgeGroup) {
  const id = key.split(':')[0];
  return group === '6-8' ? `${id}~${wordsOf(id).findIndex((item) => item.key === key) < 4 ? 1 : 2}` : id;
}
/** The lesson to take before this care; nothing once its words are known. */
export function lessonBefore(id: CareId, group: AgeGroup, met: Met): string | undefined {
  const care = cares.find((item) => item.id === id)!;
  return care.lessons.flatMap(wordsOf).some((item) => met[item.key]) ? undefined : lessonFor(care.first ?? wordsOf(care.lessons[0])[0].key, group);
}

/** What the kitten asks for. It never asks for more food than the stars can buy. */
export function careRequests(id: CareId, group: AgeGroup, met: Met, stars: number): { target: Thing; options: Thing[] }[] {
  const care = cares.find((item) => item.id === id)!;
  const words = care.lessons.flatMap(wordsOf);
  const known = mix(words.filter((item) => met[item.key]));
  // The favourite word comes first; every request needs at least one other thing beside it.
  const order = [...known].sort((a, b) => Number(b.key === care.first) - Number(a.key === care.first));
  const others = known.length > 1 ? known : words;
  let left = stars;
  const wanted = id !== 'food' ? order : order.filter((item) => {
    if (foodPrice(item.key) > left) return false;
    left -= foodPrice(item.key);
    return true;
  });
  return wanted.slice(0, REQUESTS).map((target) => ({
    target, options: mix([target, ...mix(others.filter((item) => item.key !== target.key)).slice(0, group === '6-8' ? 2 : 3)]),
  }));
}

/** The English names to choose from before something is bought. */
export function nameChoices(key: string, met: Met): string[] {
  const words = wordsOf(key.split(':')[0]).filter((item) => item.key !== key);
  const known = words.filter((item) => met[item.key]);
  return mix([thing(key).english, ...mix(known.length > 1 ? known : words).slice(0, 2).map((item) => item.english)]);
}

const lessonNames: Record<string, string> = { things: 'Things', farm: 'Farm', school: 'School', home: 'Home', animals: 'Animals', transport: 'Transport', fruits: 'Fruits', body: 'Body', colors: 'Colours', more: 'Numbers and colours' };
/** The English name of a lesson the shop leads to: "Fruits 1". */
export const lessonName = (lesson: string) => { const [id, part] = lesson.split('~'); return part ? `${lessonNames[id]} ${part}` : lessonNames[id]; };
