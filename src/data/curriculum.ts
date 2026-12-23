import { t } from '@/i18n';
import type { AgeGroup } from './ages';
import { conversations, stories } from './conversations';
import { getLesson } from './lessons';
import { getPhraseLesson } from './phrases';

export type Node = {
  /** Also the /lesson/[id] address and the key under which the best result is stored. */
  id: string;
  kind: 'words' | 'phrases' | 'story' | 'talk';
  coverKey?: string;
};
export type Unit = { id: string; title: string; detail: string; tone: number; nodes: Node[] };

const PART_SIZE = 4;

/** Covers for topics whose own words are explained with a definition instead of a picture. */
const covers: Record<string, string> = {
  technology: 'things:Phone', travel: 'transport:Plane', environment: 'nature:Tree', character: 'feelings:Happy',
  subjects: 'things:Book', time: 'things:Clock', seasons: 'weather:Snowy', health: 'jobs:Doctor', money: 'places:Market',
  media: 'music:Microphone', 'future-study': 'places:Library',
};

function words(lessonId: string, split: boolean): Node[] {
  const lesson = getLesson(lessonId)!;
  const cover = (index: number) => `${lesson.id}:${lesson.words[index].english}`;
  if (!split) return [{ id: lesson.id, kind: 'words', coverKey: covers[lesson.id] ?? cover(0) }];
  return [0, 1].map((part) => ({ id: `${lesson.id}~${part + 1}`, kind: 'words', coverKey: cover(part * PART_SIZE) }));
}

const phrases = (id: string): Node[] => [{ id, kind: 'phrases' }];
const story = (id: string): Node[] => [{ id: `story-${id}`, kind: 'story', coverKey: stories.find((item) => item.id === id)!.coverKey }];
const talk = (id: string): Node[] => [{ id: `talk-${id}`, kind: 'talk', coverKey: conversations.find((item) => item.id === id)!.coverKey }];
const small = (id: string) => words(id, true);
const full = (id: string) => words(id, false);

/** Title and one-line description of a node in the learner's language. */
export function describeNode(node: Node): { title: string; detail: string } {
  if (node.kind === 'story') {
    const item = stories.find((entry) => `story-${entry.id}` === node.id)!;
    return { title: t(item.title), detail: t('Hikoya, {n} ta savol', { n: item.questions.length }) };
  }
  if (node.kind === 'talk') {
    const item = conversations.find((entry) => `talk-${entry.id}` === node.id)!;
    return { title: t(item.title), detail: t('Suhbat, {n} ta gap', { n: item.lines.length }) };
  }
  if (node.kind === 'phrases') {
    const lesson = getPhraseLesson(node.id)!;
    return { title: t(lesson.title), detail: t(lesson.description) };
  }
  const [id, part] = node.id.split('~');
  const lesson = getLesson(id)!;
  if (!part) return { title: t(lesson.title), detail: t('{n} ta yangi so‘z', { n: lesson.words.length }) };
  const start = (Number(part) - 1) * PART_SIZE;
  return { title: `${t(lesson.title)} ${part}`, detail: lesson.words.slice(start, start + PART_SIZE).map((word) => word.english).join(', ') };
}

function unit(id: string, title: string, detail: string, tone: number, nodes: Node[][]): Unit {
  return { id, title, detail, tone, nodes: nodes.flat() };
}

export const curriculum: Record<AgeGroup, Unit[]> = {
  '6-8': [
    unit('a1', 'Birinchi so‘zlar', 'Salomlashamiz va ranglarni o‘rganamiz', 0,
      [small('greetings'), talk('greeting'), small('colors'), phrases('g-this-is')]),
    unit('a2', 'Sanaymiz va o‘ynaymiz', 'Sonlar, shakllar va buyumlar', 1,
      [small('numbers'), small('shapes'), small('things'), phrases('g-what-colour'), story('school-day')]),
    unit('a3', 'Oilam va men', 'Yaqinlarimiz, tana a’zolari va kiyimlar', 2,
      [small('family'), talk('family'), small('body'), phrases('g-i-have'), small('clothes')]),
    unit('a4', 'Mazali taomlar', 'Mevalar, sabzavotlar va dasturxon', 3,
      [small('fruits'), talk('fruit'), small('food'), phrases('g-i-like'), small('vegetables'), story('market')]),
    unit('a5', 'Jonivorlar', 'Uyda, fermada va o‘tloqda', 4,
      [small('animals'), small('farm'), story('farm-day'), small('insects')]),
    unit('a6', 'Uyimiz va bog‘', 'Uydagi narsalar qayerda turadi?', 0,
      [small('home'), phrases('g-where'), talk('toy'), small('nature'), story('park')]),
  ],
  '9-11': [
    unit('b1', 'Maktab hayoti', 'O‘quv buyumlari, fanlar va do‘stlar', 3,
      [full('school'), phrases('g-to-be'), full('subjects'), talk('school'), full('feelings')]),
    unit('b2', 'Kun va hafta', 'Vaqtni aytamiz, odatlarni gapiramiz', 1,
      [full('days'), full('time'), phrases('g-time'), phrases('g-present-simple'), talk('birthday')]),
    unit('b3', 'Shahar bo‘ylab', 'Joylar, transport va yo‘l so‘rash', 0,
      [full('places'), phrases('g-there-is'), full('transport'), talk('directions'), full('jobs'), story('lost-dog')]),
    unit('b4', 'Faol hayot', 'Sport, harakatlar va qobiliyatlar', 2,
      [full('sports'), phrases('g-can'), full('actions'), full('hobbies'), phrases('g-wh')]),
    unit('b5', 'Yil fasllari', 'Ob-havo, tabiat va o‘tgan kunlar', 4,
      [full('seasons'), full('weather'), talk('weather'), phrases('g-was'), story('snow-day')]),
    unit('b6', 'Musiqa va dengiz', 'Ta’riflaymiz va hikoya o‘qiymiz', 3,
      [full('music'), story('first-concert'), full('sea'), full('opposites')]),
  ],
  '12-15': [
    unit('c1', 'Raqamli dunyo', 'Texnologiya va hozirgi zamon', 3,
      [full('technology'), phrases('g-now'), full('hobbies'), phrases('g-quantity'), story('phone-free')]),
    unit('c2', 'Yo‘lga chiqamiz', 'Sayohat va o‘tgan zamon', 0,
      [full('travel'), phrases('g-past'), talk('airport'), phrases('g-used-to'), story('silk-road')]),
    unit('c3', 'Odamlar', 'Fe’l-atvor, kasblar va solishtirish', 1,
      [full('character'), phrases('g-compare'), full('jobs'), phrases('g-relative'), talk('weekend')]),
    unit('c4', 'Sog‘lom hayot', 'Salomatlik, maslahat va qoidalar', 2,
      [full('health'), phrases('g-modals'), talk('doctor'), phrases('g-perfect')]),
    unit('c5', 'Pul va media', 'Xaridlar, yangiliklar va passiv gaplar', 4,
      [full('money'), talk('cafe'), full('media'), phrases('g-passive'), story('young-inventor')]),
    unit('c6', 'Sayyoramiz', 'Atrof-muhit, koinot va shart gaplar', 3,
      [full('environment'), phrases('g-if'), full('space'), phrases('g-second-if')]),
    unit('c7', 'Kelajagim', 'Ta’lim, reja va maqsadlar', 1,
      [full('future-study'), phrases('g-future')]),
  ],
};

export function pathNodes(group: AgeGroup) {
  return curriculum[group].flatMap((item) => item.nodes);
}

type Done = { progress: Record<string, number>; stats: { stories: Record<string, boolean>; dialogues: Record<string, boolean> } };

export function isNodeDone(node: Node, { progress, stats }: Done) {
  if (node.kind === 'story') return !!stats.stories[node.id.slice('story-'.length)];
  if (node.kind === 'talk') return !!stats.dialogues[node.id.slice('talk-'.length)];
  // A whole topic finished in an older version, or on another age path, also covers its two halves.
  return progress[node.id] !== undefined || progress[node.id.split('~')[0]] !== undefined;
}
