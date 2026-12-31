import { isDone, styleOf, type Done } from './curriculum';
import { prices, rooms, type Room } from './house';
import { getLesson, lessons, wordKey } from './lessons';
import type { Style } from './styles';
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
  /** Things put away, by room (`placeOf`). They stay bought. */
  away?: string[];
  /** Where the learner dragged things to, by room (`placeOf`), as `x` and `y` of a `Piece`; `room/kitten` is where the kitten rests. */
  spots?: Record<string, [number, number]>;
};
export const emptyHome: CatHome = { spent: 0, owned: [], care: {}, careCount: 0 };

/** The kitten asks in English, with words the learner has met by then, and says more once the lesson of `later` is done; every line here has a recording. `named` is the lesson after which the English name of the care is known. `scene` is where it happens and `action` what the kitten does there. */
export const cares: { id: CareId; english: string; title: string; image: number; scene: number; action: number; lessons: string[]; first?: string; named: string; ask: string; asked: string; later?: { after: string; ask: string; asked: string } }[] = [
  { id: 'food', english: 'Food', title: 'Taom', image: require('../../assets/images/care/food.png') as number, scene: require('../../assets/images/care/food_place.jpg') as number, action: require('../../assets/images/care/food_film.webp') as number, lessons: ['fruits', 'food', 'vegetables'], named: 'story-ant-grasshopper', ask: 'I am sad.', asked: 'Men xafaman.', later: { after: 'talk-snack', ask: 'I am hungry.', asked: 'Qornim och.' } },
  { id: 'wash', english: 'Wash', title: 'Yuvinish', image: require('../../assets/images/care/wash.png') as number, scene: require('../../assets/images/care/wash_place.jpg') as number, action: require('../../assets/images/care/wash_film.webp') as number, lessons: ['body'], named: 'say-bathroom', ask: 'My nose, please!', asked: 'Burnimni yuvib qo‘y, iltimos!', later: { after: 'g-can', ask: 'Can you wash me?', asked: 'Meni yuvintira olasanmi?' } },
  { id: 'play', english: 'Play', title: 'O‘yin', image: require('../../assets/images/care/play.png') as number, scene: require('../../assets/images/care/play_place.jpg') as number, action: require('../../assets/images/care/play_film.webp') as number, lessons: ['things', 'music'], first: 'things:Ball', named: 'g-present-simple', ask: 'My ball, please!', asked: 'To‘pimni ber, iltimos!', later: { after: 'talk-toy', ask: 'Where is my ball?', asked: 'To‘pim qayerda?' } },
  { id: 'sleep', english: 'Sleep', title: 'Uyqu', image: require('../../assets/images/care/sleep.png') as number, scene: require('../../assets/images/care/sleep_place.jpg') as number, action: require('../../assets/images/care/sleep_film.webp') as number, lessons: ['home'], first: 'home:Bed', named: 'say2-greetings', ask: 'I am sleepy.', asked: 'Uyqum keldi.' },
];
/** What a meal is bought for; the rest of the care is free. */
const foodPrices: Record<string, number> = {
  Banana: 3, Cherry: 3, Grape: 3, Orange: 3, Peach: 4, Pear: 3, Strawberry: 4, Watermelon: 5,
  Bread: 3, Milk: 4, Egg: 3, Rice: 4, Cake: 7, Cheese: 5, Soup: 6, Sandwich: 6,
  Carrot: 3, Potato: 3, Tomato: 3, Cucumber: 3, Corn: 4, Onion: 3, Broccoli: 4, Pepper: 4,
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
/** What this learner can already do for the kitten: only the care whose words come from finished lessons. */
export const knownCares = (met: Met) => cares.filter((care) => care.lessons.flatMap(wordsOf).some((item) => met[item.key]));
/** What the kitten needs next today; nothing when the day is done, or before the first care is known. */
export const nextCare = (home: CatHome, met: Met, now = new Date()) => knownCares(met).find((care) => !isCaredFor(home, care.id, now));
/** The line for this learner: the richer one once its lesson is done. */
export const lineOf = <T extends { later?: { after: string } }>(item: T, done: Done): T | NonNullable<T['later']> => (item.later && isDone(item.later.after, done) ? item.later : item);
/** Whether the English name of a room or a care has been taught. */
export const isNamed = ({ named }: { named?: string }, done: Done) => !!named && isDone(named, done);

/** Colours for the living room. Their words come in the first lessons, so the first stars already have a use. Green is there from the start. */
export const walls: { key: string; price: number; image: number; night: number }[] = [
  { key: 'colors:Green', price: 0, image: require('../../assets/images/house/room_living.jpg') as number, night: require('../../assets/images/house/room_living_night.jpg') as number },
  { key: 'colors:Blue', price: 40, image: require('../../assets/images/house/room_living_blue.jpg') as number, night: require('../../assets/images/house/room_living_blue_night.jpg') as number },
  { key: 'colors:Yellow', price: 60, image: require('../../assets/images/house/room_living_yellow.jpg') as number, night: require('../../assets/images/house/room_living_yellow_night.jpg') as number },
  { key: 'colors:Pink', price: 80, image: require('../../assets/images/house/room_living_pink.jpg') as number, night: require('../../assets/images/house/room_living_pink_night.jpg') as number },
  { key: 'colors:Purple', price: 120, image: require('../../assets/images/house/room_living_purple.jpg') as number, night: require('../../assets/images/house/room_living_purple_night.jpg') as number },
  { key: 'more:Gold', price: 250, image: require('../../assets/images/house/room_living_gold.jpg') as number, night: require('../../assets/images/house/room_living_gold_night.jpg') as number },
];
export const isWall = (key: string) => walls.some((item) => item.key === key);
export const wallOf = (home: CatHome) => walls.find((item) => item.key === home.wall) ?? walls[0];
/** Everything that stars can buy for the room, the cheapest first. */
export const goods: { key: string; price: number; image: number }[] = [
  ...Object.entries(prices).map(([key, price]) => ({ key, price, image: rooms.flatMap((room) => room.pieces).find((piece) => piece.key === key && !piece.also)!.image })),
  ...walls.slice(1),
].sort((a, b) => a.price - b.price);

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

const uncounted = new Set(['Bread', 'Milk', 'Rice', 'Cake', 'Cheese', 'Soup', 'Corn', 'Broccoli']);
/** The whole request as the kitten would say it: "Some milk, please!", "My nose, please!". */
export function requestText(id: CareId, english: string) {
  const word = english.toLowerCase();
  if (id === 'wash') return `My ${word}, please!`;
  if (id !== 'food') return `The ${word}, please!`;
  return `${uncounted.has(english) ? 'Some' : /^[aeiou]/.test(word) ? 'An' : 'A'} ${word}, please!`;
}

/** Words from finished lessons. The kitten and its shop use no others. */
export type Met = Record<string, unknown>;
const allMet = (met: Met) => lessons.flatMap((lesson) => wordsOf(lesson.id)).filter((item) => met[item.key]);
const foods = (met: Met) => cares[0].lessons.flatMap(wordsOf).filter((item) => met[item.key]);
/** The fewest stars that buy something to eat whose name the learner knows; `Infinity` before the first such lesson. */
export const cheapestFood = (met: Met) => Math.min(...foods(met).map((item) => foodPrice(item.key)));

/** The lesson with this word: half a topic in the first stages, the whole of it later. */
export function lessonFor(key: string) {
  const id = key.split(':')[0];
  return styleOf(id) ? id : `${id}~${wordsOf(id).findIndex((item) => item.key === key) < 4 ? 1 : 2}`;
}
/** The lesson to take before this care; nothing once its words are known. */
export function lessonBefore(id: CareId, met: Met): string | undefined {
  const care = cares.find((item) => item.id === id)!;
  return care.lessons.flatMap(wordsOf).some((item) => met[item.key]) ? undefined : lessonFor(care.first ?? wordsOf(care.lessons[0])[0].key);
}

/** What the kitten asks for. It never asks for more food than the stars can buy. */
export function careRequests(id: CareId, style: Style, met: Met, stars: number): { target: Thing; options: Thing[] }[] {
  const care = cares.find((item) => item.id === id)!;
  const words = care.lessons.flatMap(wordsOf);
  const known = mix(words.filter((item) => met[item.key]));
  // The favourite word comes first; every request needs at least one other thing beside it.
  const order = [...known].sort((a, b) => Number(b.key === care.first) - Number(a.key === care.first));
  const others = known.length > 1 ? known : allMet(met);
  let left = stars;
  const wanted = id !== 'food' ? order : order.filter((item) => {
    if (foodPrice(item.key) > left) return false;
    left -= foodPrice(item.key);
    return true;
  });
  return wanted.slice(0, REQUESTS).map((target) => ({
    target, options: mix([target, ...mix(others.filter((item) => item.key !== target.key)).slice(0, style === 'easy' ? 2 : 3)]),
  }));
}

/** The English names to choose from before something is bought. */
export function nameChoices(key: string, met: Met): string[] {
  const words = wordsOf(key.split(':')[0]).filter((item) => item.key !== key);
  const known = words.filter((item) => met[item.key]);
  return mix([thing(key).english, ...mix(known.length > 1 ? known : allMet(met).filter((item) => item.key !== key && item.english !== thing(key).english)).slice(0, 2).map((item) => item.english)]);
}

/** The living room is open from the start, the others once a word for them, or for the care there, has been learned; what was bought earlier keeps its room open. */
export const isRoomOpen = (room: Room, met: Met, home: CatHome) => room.id === 'living' || knownCares(met).some((care) => care.id === room.care) || room.pieces.some(({ key, also }) => !also && (met[key] || home.owned.includes(key)));
/** Everything for sale for one room. */
export const goodsFor = (room: Room) => goods.filter(({ key }) => (isWall(key) ? room.id === 'living' : room.pieces.some((piece) => piece.key === key)));
