import { t } from '@/i18n';
import type { AgeGroup } from './ages';
import { letterGroup, letterRange } from './alphabet';
import { conversations, stories } from './conversations';
import { getLesson } from './lessons';
import { getPhraseLesson } from './phrases';

export type Node = {
  /** Also the /lesson/[id] address and the key under which the best result is stored. */
  id: string;
  kind: 'letters' | 'words' | 'phrases' | 'sentences' | 'story' | 'talk' | 'check';
  coverKey?: string;
};
export type Unit = { id: string; title: string; detail: string; tone: number; nodes: Node[] };

const PART_SIZE = 4;

/** Covers for topics whose own words are explained with a definition instead of a picture. */
const covers: Record<string, string> = {
  subjects: 'things:Book', time: 'things:Clock', seasons: 'weather:Snowy', cooking: 'home:Kitchen', city: 'transport:Bus',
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
  if (node.kind === 'letters') {
    const group = letterGroup(node.id);
    return { title: t('{list} harflari', { list: letterRange(group) }), detail: t('Harflar: {list}', { list: group.map((item) => item.letter).join(', ') }) };
  }
  if (node.kind === 'check') return { title: t('Bo‘lim yakuni'), detail: t('Shu bo‘limda o‘rganganlaringni takrorlaysan') };
  if (node.kind === 'sentences') {
    const topic = getLesson(node.id.slice(node.id.indexOf('-') + 1))!;
    return { title: t('{title}: gaplar', { title: t(topic.title) }), detail: t('So‘zlarni gap ichida ishlatamiz') };
  }
  const [id, part] = node.id.split('~');
  const lesson = getLesson(id)!;
  if (!part) return { title: t(lesson.title), detail: t('{n} ta yangi so‘z', { n: lesson.words.length }) };
  const start = (Number(part) - 1) * PART_SIZE;
  return { title: `${t(lesson.title)} ${part}`, detail: lesson.words.slice(start, start + PART_SIZE).map((word) => word.english).join(', ') };
}

/** The five letter lessons of the youngest path. */
const letters: Node[] = [1, 2, 3, 4, 5].map((part) => ({ id: `abc-${part}`, kind: 'letters' }));

/**
 * After each topic its words come back in whole sentences. That lesson is not placed right behind the topic
 * but after the next one, so that the words have to be remembered; every unit ends with a lesson that mixes everything.
 */
function unit(id: string, title: string, detail: string, tone: number, groups: Node[][]): Unit {
  const nodes: Node[] = [];
  const waiting: { from: number; node: Node }[] = [];
  groups.forEach((group, index) => {
    nodes.push(...group);
    while (waiting.length && waiting[0].from < index) nodes.push(waiting.shift()!.node);
    if (group[0].kind !== 'words') return;
    const [lessonId, half] = group[0].id.split('~');
    for (const part of half ? ['1', '2'] : ['']) {
      waiting.push({ from: index + (part === '2' ? 1 : 0), node: { id: `say${part}-${lessonId}`, kind: 'sentences', coverKey: group[part === '2' ? 1 : 0].coverKey } });
    }
  });
  nodes.push(...waiting.map((item) => item.node), { id: `check-${id}`, kind: 'check' });
  return { id, title, detail, tone, nodes };
}

export const curriculum: Record<AgeGroup, Unit[]> = {
  '6-8': [
    { id: 'a0', title: 'Alifbo', detail: 'Harflarni taniymiz va eshitamiz', tone: 3, nodes: letters },
    unit('a1', 'Birinchi so‘zlar', 'Salomlashamiz va ranglarni o‘rganamiz', 0,
      [small('greetings'), phrases('g-name-age'), story('meeting'), talk('greeting'), small('colors'), phrases('g-this-is')]),
    unit('a2', 'Sanaymiz', 'Sonlar va yana ranglar', 1,
      [small('numbers'), phrases('g-how-many'), small('more')]),
    unit('a3', 'Atrofimdagi narsalar', 'Shakllar, buyumlar va o‘yinchoqlar', 2,
      [small('shapes'), phrases('g-what-colour'), small('things'), story('school-day'), small('toys')]),
    unit('a4', 'Oilam va men', 'Yaqinlarimiz va tana a’zolari', 3,
      [small('family'), talk('family'), phrases('g-he-she'), small('body'), phrases('g-i-have')]),
    unit('a5', 'Kiyinamiz', 'Kiyimlar va kayfiyat', 4,
      [small('clothes'), story('lost-hat'), small('feelings')]),
    unit('a51', 'Odamlar va sog‘liq', 'Kim qanday? O‘zimizni qanday his qilamiz?', 1,
      [small('people'), small('health')]),
    unit('a6', 'Mazali taomlar', 'Mevalar va dasturxon', 0,
      [small('fruits'), talk('fruit'), phrases('g-i-like'), small('food'), story('birthday-cake')]),
    unit('a7', 'Bozorga boramiz', 'Sabzavotlar va transport', 1,
      [small('vegetables'), talk('snack'), small('transport'), story('market')]),
    unit('a8', 'Jonivorlar', 'Uyda, fermada va o‘tloqda', 2,
      [small('animals'), talk('pet'), small('farm'), story('farm-day')]),
    unit('a81', 'Yovvoyi tabiat', 'O‘rmonda va issiq o‘lkalarda', 0,
      [small('wild'), story('lion-mouse')]),
    unit('a9', 'Mitti va suvdagi jonivorlar', 'Hasharotlar va dengiz olami', 3,
      [small('insects'), story('rabbit-turtle'), small('sea')]),
    unit('a10', 'Uyimiz va bog‘', 'Uydagi narsalar qayerda turadi?', 4,
      [small('home'), phrases('g-where'), talk('toy'), small('nature'), story('park')]),
    unit('a101', 'Xonalarimiz', 'Uy jihozlari va hammom', 1,
      [small('furniture'), small('bathroom')]),
    unit('a102', 'Har kuni', 'Buyumlarimiz va kun tartibi', 2,
      [small('tidy'), small('routine')]),
    unit('a11', 'Bugun nima qilamiz?', 'Ob-havo va harakatlar', 0,
      [small('weather'), story('rainy-day'), small('actions'), phrases('g-i-can')]),
  ],
  '9-12': [
    unit('b01', 'Ilk so‘zlar', 'Salomlashish, sonlar va ranglar', 2,
      [full('greetings'), full('colors'), full('numbers'), phrases('g-name-age'), story('new-friend'), phrases('g-how-many'), full('more')]),
    unit('b02', 'Uy va oila', 'Yaqinlarimiz va uyimiz', 0,
      [full('family'), phrases('g-i-have'), full('home'), phrases('g-my-your'), full('clothes'), story('wind-sun')]),
    unit('b03', 'Xonalarimiz', 'O‘yinchoqlar, uy jihozlari va tozalik', 4,
      [full('toys'), full('furniture'), full('bathroom'), full('tidy')]),
    unit('b1', 'Maktab hayoti', 'O‘quv buyumlari, fanlar va do‘stlar', 3,
      [full('school'), phrases('g-to-be'), full('subjects'), talk('school'), full('feelings'), phrases('g-this-these'), story('school-garden')]),
    unit('b2', 'Kun va hafta', 'Vaqtni aytamiz, odatlarni gapiramiz', 1,
      [full('days'), full('time'), phrases('g-time'), full('routine'), phrases('g-present-simple'), talk('birthday'), phrases('g-how-often')]),
    unit('b21', 'Odamlar va sog‘liq', 'Kim qanday? O‘zimizni qanday his qilamiz?', 4,
      [full('people'), full('health')]),
    unit('b3', 'Shahar bo‘ylab', 'Joylar, transport va yo‘l so‘rash', 0,
      [full('places'), phrases('g-there-is'), full('transport'), talk('directions'), full('jobs'), story('lost-dog')]),
    unit('b31', 'Dasturxon', 'Taomlar va xaridlar', 4,
      [full('food'), phrases('g-do-you'), full('fruits'), talk('shop'), full('vegetables'), story('night-train')]),
    unit('b4', 'Faol hayot', 'Sport, harakatlar va qobiliyatlar', 2,
      [full('sports'), phrases('g-can'), full('actions'), talk('sports-club'), full('hobbies'), phrases('g-wh'), story('big-match')]),
    unit('b5', 'Yil fasllari', 'Ob-havo, tabiat va o‘tgan kunlar', 4,
      [full('seasons'), full('weather'), talk('weather'), phrases('g-was'), story('snow-day')]),
    unit('b51', 'Tirik tabiat', 'Hayvonlar, tabiat va tanamiz', 1,
      [full('animals'), full('wild'), full('nature'), story('clever-bird'), full('body'), story('ant-grasshopper')]),
    unit('b6', 'Musiqa va dengiz', 'Ta’riflaymiz va hikoya o‘qiymiz', 3,
      [full('music'), story('first-concert'), full('sea'), full('opposites')]),
    unit('b7', 'Koinot sari', 'Hozir va kecha nima bo‘ldi?', 0,
      [full('space'), phrases('g-now'), talk('weekend'), phrases('g-past'), story('bear-friends'), phrases('g-compare'), story('golden-egg')]),
    unit('b8', 'Shahar va oshxona', 'Ko‘chalar, taom tayyorlash va vazifalar', 2,
      [full('city'), phrases('g-have-to'), full('cooking'), talk('cafe'), story('cooking-contest'), story('boy-wolf')]),
  ],
};

export function pathNodes(group: AgeGroup) {
  return curriculum[group].flatMap((item) => item.nodes);
}

/** Where the main paths begin; the units before it are for learners who are new to English. */
const MAIN_START: Partial<Record<AgeGroup, string>> = { '9-12': 'school' };

const indexOfStart = (group: AgeGroup, start?: string) => Math.max(0, pathNodes(group).findIndex((node) => node.id === (start ?? MAIN_START[group])));

/** The path without the introductory units. */
export const mainNodes = (group: AgeGroup) => pathNodes(group).slice(indexOfStart(group));

/** The lessons that count for this learner: from their own start on, and any earlier one they have finished. */
export function ownNodes(group: AgeGroup, start: string | undefined, done: Done) {
  const from = indexOfStart(group, start);
  return pathNodes(group).filter((node, index) => index >= from || isNodeDone(node, done));
}

/** The lesson that comes next: the first unfinished one from the start, then anything skipped before it. */
export function nextNode(group: AgeGroup, start: string | undefined, done: Done, except?: string) {
  const nodes = pathNodes(group);
  const open = (node: Node) => node.id !== except && !isNodeDone(node, done);
  return nodes.slice(indexOfStart(group, start)).find(open) ?? nodes.find(open);
}

const isExtra = (node: Node) => node.kind === 'story' || node.kind === 'talk';

/** Whether the lesson before this one, or any later one, is done. A topic added earlier in the path must not close the place a learner has already reached. */
function follows(nodes: Node[], index: number, done: Done) {
  const passed = (node?: Node) => !!node && !isExtra(node) && isNodeDone(node, done);
  return passed(nodes.slice(0, Math.max(0, index)).findLast((node) => !isExtra(node))) || nodes.slice(index + 1).some(passed);
}

/** The lessons open one after another: the finished ones, the next one, and everything before the learner's own start. */
export function isOpen(group: AgeGroup, start: string | undefined, done: Done, id: string) {
  const nodes = pathNodes(group);
  const index = nodes.findIndex((node) => node.id === id);
  if (index < indexOfStart(group, start) || isNodeDone(nodes[index], done) || nextNode(group, start, done)?.id === id) return true;
  // Stories and talks on the way are part of the path, so they have to be done as well.
  const last = nodes.slice(0, Math.max(0, index)).findLastIndex((node) => !isExtra(node));
  return follows(nodes, index, done) && nodes.slice(last + 1, index).every((node) => isNodeDone(node, done));
}

/** Whether the path has reached this story or talk: then its words are known. */
export function isReached(group: AgeGroup, start: string | undefined, done: Done, id: string) {
  const nodes = pathNodes(group);
  const index = nodes.findIndex((node) => node.id === id);
  return follows(nodes, index, done) || nodes.slice(indexOfStart(group, start), index).every((node) => isExtra(node) || isNodeDone(node, done));
}

type Done = { progress: Record<string, number>; stats: { stories: Record<string, boolean>; dialogues: Record<string, boolean> } };

export function isNodeDone(node: Node, { progress, stats }: Done) {
  if (node.kind === 'story') return !!stats.stories[node.id.slice('story-'.length)];
  if (node.kind === 'talk') return !!stats.dialogues[node.id.slice('talk-'.length)];
  // A whole topic finished in an older version, or on another age path, also covers its two halves.
  return progress[node.id] !== undefined || progress[node.id.split('~')[0]] !== undefined;
}
