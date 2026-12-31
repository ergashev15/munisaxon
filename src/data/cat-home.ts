import { isDone, styleOf, type Done } from './curriculum';
import { prices, rooms, type Room } from './house';
import { getLesson, lessons, wordKey } from './lessons';
import type { Style } from './styles';
import { dateKey } from './review';

export type CareId = 'food' | 'wash' | 'play' | 'sleep' | 'doctor';
/** The kitten's life. Stars are the XP that has not been spent yet, so nothing here can lower the XP itself. */
export type CatHome = {
  spent: number;
  owned: string[];
  /** The last day of each kind of care. */
  care: Partial<Record<CareId, string>>;
  careCount: number;
  /** The last day with a meal, the parts of that day that had one, and the last foods, the newest at the end. */
  fed?: { day: string; parts: string[]; keys: string[] };
  /** The colour of the room, once one was bought. */
  wall?: string;
  /** Things put away, by room (`placeOf`). They stay bought. */
  away?: string[];
  /** Where the learner dragged things to, by room (`placeOf`), as `x` and `y` of a `Piece`; `room/kitten` is where the kitten rests. */
  spots?: Record<string, [number, number]>;
};
export const emptyHome: CatHome = { spent: 0, owned: [], care: {}, careCount: 0 };

/** The kitten asks in English, with words the learner has met by then, and says more once the lesson of `later` is done; every line here has a recording. `named` is the lesson after which the English name of the care is known. `scene` is where it happens and `action` what the kitten does there. */
export const cares: { id: CareId; english: string; title: string; image: number; scene: number; action: number; lessons: string[]; first?: string; /** Words of those lessons that make no sense here; they only stand among the answers. */ never?: string[]; /** Words of those lessons that are not of this kind at all: neither asked for nor among the answers. */ skip?: string[]; named: string; ask: string; asked: string; later?: { after: string; ask: string; asked: string } }[] = [
  { id: 'food', english: 'Food', title: 'Taom', image: require('../../assets/images/care/food.png') as number, scene: require('../../assets/images/care/food_place.jpg') as number, action: require('../../assets/images/care/food_film.webp') as number, lessons: ['fruits', 'food', 'vegetables', 'treats', 'meals', 'menu'], /** Bad for real cats. */ never: ['fruits:Grape', 'vegetables:Onion'], skip: ['meals:Breakfast', 'meals:Lunch', 'meals:Dinner', 'meals:Food', 'meals:Fruit', 'menu:Picnic', 'treats:Sweets', 'treats:Chocolate', 'menu:Tea', 'menu:Coffee', 'menu:Milkshake'], named: 'meals~2', ask: 'I am sad.', asked: 'Men xafaman.', later: { after: 'talk-snack', ask: 'I am hungry.', asked: 'Qornim och.' } },
  { id: 'wash', english: 'Wash', title: 'Yuvinish', image: require('../../assets/images/care/wash.png') as number, scene: require('../../assets/images/care/wash_place.jpg') as number, action: require('../../assets/images/care/wash_film.webp') as number, lessons: ['body', 'face'], skip: ['face:Body', 'face:Kid', 'face:Alien', 'face:Monster'], named: 'say-bathroom', ask: 'My nose, please!', asked: 'Burnimni yuvib qo‘y, iltimos!', later: { after: 'g-can', ask: 'Can you wash me?', asked: 'Meni yuvintira olasanmi?' } },
  { id: 'play', english: 'Play', title: 'O‘yin', image: require('../../assets/images/care/play.png') as number, scene: require('../../assets/images/care/play_place.jpg') as number, action: require('../../assets/images/care/play_film.webp') as number, lessons: ['things', 'music', 'toys'], first: 'things:Ball', never: ['things:House', 'things:Key', 'things:Clock', 'music:Song', 'toys:Toy box'], named: 'g-present-simple', ask: 'My ball, please!', asked: 'To‘pimni ber, iltimos!', later: { after: 'talk-toy', ask: 'Where is my ball?', asked: 'To‘pim qayerda?' } },
  { id: 'sleep', english: 'Sleep', title: 'Uyqu', image: require('../../assets/images/care/sleep.png') as number, scene: require('../../assets/images/care/sleep_place.jpg') as number, action: require('../../assets/images/care/sleep_film.webp') as number, lessons: ['home'], first: 'home:Bed', never: ['home:Door', 'home:Window', 'home:Table', 'home:Mirror', 'home:Kitchen'], named: 'say2-greetings', ask: 'I am sleepy.', asked: 'Uyqum keldi.' },
  { id: 'doctor', english: 'Doctor', title: 'Shifokor', image: require('../../assets/images/care/doctor.png') as number, scene: require('../../assets/images/care/doctor_place.jpg') as number, action: require('../../assets/images/care/doctor_film.webp') as number, lessons: ['health'], named: 'jobs', ask: 'I have a temperature.', asked: 'Isitmam bor.' },
];
/** The kitten before and after the doctor has listened to it. */
export const illFilm = require('../../assets/images/care/sick_film.webp') as number;
const gladFilm = require('../../assets/images/cat/satisfied.webp') as number;
const medicineFilm = require('../../assets/images/care/medicine_film.webp') as number;
/** After a visit to the doctor the kitten is well for this many days. It falls ill by itself, never because it was not cared for. */
export const WELL_DAYS = 7;
const daysSince = (day: string, now: Date) => { const [y, m, d] = day.split('-').map(Number); return Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(y, m - 1, d)) / 86400000); };
/** What a meal is bought for; the rest of the care is free. */
const foodPrices: Record<string, number> = {
  Banana: 1, Cherry: 1, Grape: 1, Orange: 1, Peach: 2, Pear: 1, Strawberry: 2, Watermelon: 2,
  Bread: 1, Milk: 2, Egg: 1, Rice: 2, Cake: 3, Cheese: 2, Soup: 2, Sandwich: 3,
  Carrot: 1, Potato: 1, Tomato: 1, Cucumber: 1, Corn: 2, Onion: 1, Broccoli: 2, Pepper: 2,
  'Ice cream': 3, Burger: 3, Chips: 2, Sausage: 3, Meatballs: 3, Pie: 3, Meat: 3, Beans: 1, Peas: 1,
  Pasta: 2, Noodles: 2, Pancake: 2, Salad: 2,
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
/** Food is for every part of the day, the rest once a day. A copy saved by an older version knows only the day of the last meal. */
export const isCaredFor = (home: CatHome, id: CareId, now = new Date()) => id === 'doctor' ? !!home.care.doctor && daysSince(home.care.doctor, now) < WELL_DAYS : home.care[id] === dateKey(now) && (id !== 'food' || home.fed?.day !== dateKey(now) || home.fed.parts.includes(partOfDay(now)));
/** The kitten grows with the first care of each kind in a day, so three meals do not make it older faster. */
export const growsWith = (home: CatHome, id: CareId, now = new Date()) => home.care[id] !== dateKey(now);
const fedToday = ({ fed }: CatHome, now: Date) => ({ day: dateKey(now), parts: fed?.day === dateKey(now) ? fed.parts : [], keys: fed?.keys ?? [] });
/** One care is finished. */
export function withCare(home: CatHome, id: CareId, now = new Date()): CatHome {
  const fed = fedToday(home, now);
  return {
    ...home, care: { ...home.care, [id]: dateKey(now) }, careCount: home.careCount + (growsWith(home, id, now) ? 1 : 0),
    ...(id === 'food' ? { fed: { ...fed, parts: [...new Set([...fed.parts, partOfDay(now)])] } } : null),
  };
}
/** Something was eaten and paid for. */
export function withFood(home: CatHome, key: string, now = new Date()): CatHome {
  const fed = fedToday(home, now);
  return { ...home, spent: home.spent + foodPrice(key), fed: { ...fed, keys: [...fed.keys.filter((item) => item !== key), key].slice(-12) } };
}
/** What this learner can already do for the kitten: only the care whose words come from finished lessons. */
export const knownCares = (met: Met) => cares.filter((care) => care.lessons.flatMap(wordsOf).some((item) => met[item.key]));
/** The parts of the kitten's day, by the clock of the device. */
export const partOfDay = (now = new Date()) => { const hour = now.getHours(); return hour >= 18 || hour < 5 ? 'evening' : hour < 11 ? 'morning' : 'day'; };
/** What it may ask for in each part, the first need first. Each part has a meal of its own; one that was missed is simply not asked for any more. */
const needs: Record<ReturnType<typeof partOfDay>, CareId[]> = { morning: ['food', 'play'], day: ['food', 'play', 'wash'], evening: ['food', 'wash', 'sleep'] };
/** What the kitten needs now, never more than two things at once; nothing when this part of the day is done, or before the first care is known. */
export const wantedCares = (home: CatHome, met: Met, now = new Date()) => {
  const known = knownCares(met);
  return (['doctor', ...needs[partOfDay(now)]] as CareId[]).flatMap((id) => known.filter((care) => care.id === id && !isCaredFor(home, id, now))).slice(0, 2);
};
export const nextCare = (home: CatHome, met: Met, now = new Date()) => wantedCares(home, met, now)[0];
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
/** The word of a thing. A prize has only a name in the learner's own language, so `english` is empty. */
export const thing = (key: string): Thing => {
  const prize = rooms.flatMap((room) => room.pieces).find((piece) => piece.key === key && piece.prize);
  return prize ? { key, english: '', uzbek: prize.own! } : wordsOf(key.split(':')[0]).find((word) => word.key === key)!;
};

const mix = <T,>(items: T[]) => {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

const uncounted = new Set(['Bread', 'Milk', 'Rice', 'Cake', 'Cheese', 'Soup', 'Corn', 'Broccoli', 'Ice cream', 'Chips', 'Meatballs', 'Meat', 'Beans', 'Peas', 'Pasta', 'Noodles', 'Salad']);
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
const foods = (met: Met) => cares[0].lessons.flatMap(wordsOf).filter((item) => met[item.key] && !cares[0].never!.includes(item.key) && !cares[0].skip!.includes(item.key));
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

/** At the doctor: what hurts, then the medicine and the nurse. Every sentence is one of the health lesson. */
function visit(met: Met): Request[] {
  const words = wordsOf('health').filter((item) => met[item.key]);
  const aches = mix(words.filter(({ english }) => ['Headache', 'Toothache', 'Stomach ache', 'Cough'].includes(english)));
  const ask = (english: string | undefined, say: string, uz: string, film: number, among = words): Request[] => {
    const target = words.find((item) => item.english === english);
    // Two aches of the head look too much alike.
    const others = mix((among.length > 2 ? among : allMet(met)).filter((item) => item.key !== target?.key && !(/^(Head|Tooth)ache$/.test(item.english) && /^(Head|Tooth)ache$/.test(english!)))).slice(0, 2);
    return target ? [{ target, options: mix([target, ...others]), say, uz, film }] : [];
  };
  const lines: Record<string, [string, string]> = { Headache: ['I have a headache.', 'Boshim og‘riyapti.'], Toothache: ['I have a toothache.', 'Tishim og‘riyapti.'], 'Stomach ache': ['I have a stomach ache.', 'Qornim og‘riyapti.'], Cough: ['I have a bad cough.', 'Yo‘talim qattiq.'] };
  const ache = aches[0]?.english;
  const care = words.filter(({ english }) => ['Medicine', 'Plaster', 'Nurse', 'Temperature'].includes(english));
  return [
    ...(ache ? ask(ache, ...lines[ache], cares[4].action, aches) : []),
    ...ask('Medicine', 'Take your medicine, please.', 'Iltimos, doringni ich.', medicineFilm, care),
    ...ask('Nurse', 'The nurse helps me.', 'Hamshira menga yordam beradi.', gladFilm, care),
  ];
}

/** One question of a care. Without `say` the kitten asks for the thing itself. */
export type Request = { target: Thing; options: Thing[]; say?: string; uz?: string; film?: number; /** The thing itself is shown beside the kitten. */ held?: boolean };
/** What the kitten asks for. It never asks for more food than the stars can buy. */
export function careRequests(id: CareId, style: Style, met: Met, stars: number, eaten: string[] = []): Request[] {
  if (id === 'doctor') return visit(met);
  const care = cares.find((item) => item.id === id)!;
  const words = care.lessons.flatMap(wordsOf).filter((item) => !care.skip?.includes(item.key));
  const known = mix(words.filter((item) => met[item.key]));
  // The favourite word comes first; every request needs at least one other thing beside it.
  // A meal begins with what the kitten has not had lately, then comes what it ate longest ago.
  const order = [...known].sort((a, b) => (id === 'food' ? eaten.indexOf(a.key) - eaten.indexOf(b.key) : Number(b.key === care.first) - Number(a.key === care.first)));
  const others = known.length > 1 ? known : allMet(met);
  let left = stars;
  const fitting = order.filter((item) => !care.never?.includes(item.key));
  const wanted = id !== 'food' ? (fitting.length ? fitting : order) : fitting.filter((item) => {
    if (foodPrice(item.key) > left) return false;
    left -= foodPrice(item.key);
    return true;
  });
  return wanted.slice(0, REQUESTS).map((target) => ({
    // The film of a care shows one thing, the ball or the bed. With any other thing the kitten is just glad about it.
    ...(care.first && target.key !== care.first ? { film: gladFilm, held: true } : null),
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
