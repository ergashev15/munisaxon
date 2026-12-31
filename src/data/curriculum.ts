import { t } from '@/i18n';
import { letterGroup, letterRange } from './alphabet';
import { conversations, stories } from './conversations';
import { getLesson } from './lessons';
import { pass } from './pass';
import { getPhraseLesson } from './phrases';
import type { Style } from './styles';

export type Node = {
  /** Also the /lesson/[id] address and the key under which the best result is stored. */
  id: string;
  kind: 'letters' | 'words' | 'phrases' | 'sentences' | 'story' | 'talk' | 'check' | 'exam';
  coverKey?: string;
};
export type Unit = { id: string; title: string; detail: string; tone: number; nodes: Node[] };
/** The path is one for everybody; the first two stages are in the easy style. */
export type Stage = { title: string; detail: string; units: Unit[] };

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
  if (node.kind === 'exam') return { title: t('Bosqich sinovi'), detail: t('O‘tsang, ko‘p yulduz olasan') };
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

/** The five letter lessons at the very beginning. */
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

const plan: Stage[] = [
  { title: 'Ilk so‘zlar', detail: 'Alifbo, salomlashish, ranglar va sonlar', units: [
    { id: 'n10', title: 'Alifbo', detail: 'Harflarni taniymiz va eshitamiz', tone: 3, nodes: letters },
    unit('n11', 'Birinchi so‘zlar', 'Salomlashamiz va ranglarni o‘rganamiz', 0,
      [small('greetings'), phrases('g-name-age'), story('meeting'), talk('greeting'), small('colors'), phrases('g-this-is')]),
    unit('n12', 'Sanaymiz', 'Sonlar va yana ranglar', 1,
      [small('numbers'), phrases('g-how-many'), small('more')]),
    unit('n13', 'Atrofimdagi narsalar', 'Shakllar, buyumlar va o‘yinchoqlar', 2,
      [small('shapes'), phrases('g-what-colour'), small('things'), story('school-day'), small('toys')]),
    unit('n14', 'Oilam', 'Yaqinlarimiz', 3,
      [small('family'), talk('family'), phrases('g-he-she')]),
  ] },
  { title: 'Men va atrofim', detail: 'Tana, kiyim, jonivorlar va taomlar', units: [
    unit('n21', 'Tanam va kiyimlarim', 'Tana a’zolari va kiyimlar', 4,
      [small('body'), phrases('g-i-have'), small('clothes'), story('lost-hat')]),
    unit('n22', 'Odamlar', 'Kim qanday? O‘zimizni qanday his qilamiz?', 1,
      [small('feelings'), small('people')]),
    unit('n23', 'Jonivorlar', 'Uyda, fermada va o‘tloqda', 2,
      [small('animals'), talk('pet'), small('farm'), story('farm-day'), story('lion-mouse')]),
    unit('n24', 'Mazali taomlar', 'Mevalar va dasturxon', 0,
      [small('fruits'), talk('fruit'), phrases('g-i-like'), small('food'), story('birthday-cake')]),
    unit('n25', 'Bozorga boramiz', 'Sabzavotlar va xaridlar', 3,
      [small('vegetables'), talk('snack'), story('market')]),
  ] },
  { title: 'Mening kunim', detail: 'Uy, maktab, kun tartibi va ob-havo', units: [
    unit('n31', 'Uyimiz', 'Uydagi narsalar qayerda turadi?', 4,
      [full('home'), phrases('g-where'), talk('toy'), full('furniture'), phrases('g-my-your')]),
    unit('n32', 'Har kuni', 'Tozalik va kun tartibi', 2,
      [full('bathroom'), full('tidy'), full('routine'), phrases('g-present-simple')]),
    unit('n33', 'Maktab hayoti', 'O‘quv buyumlari va do‘stlar', 3,
      [full('school'), phrases('g-to-be'), story('new-friend'), phrases('g-this-these'), talk('school'), story('school-garden')]),
    unit('n34', 'Hafta va ob-havo', 'Kunlar va ob-havo', 1,
      [full('days'), phrases('g-how-often'), talk('birthday'), full('weather'), talk('weather'), story('rainy-day'), story('wind-sun')]),
    unit('n35', 'Harakat va sog‘liq', 'Nima qila olamiz? Nima og‘riyapti?', 0,
      [full('actions'), phrases('g-i-can'), full('health')]),
  ] },
  { title: 'Katta dunyo', detail: 'Tabiat, shahar, kasblar va sport', units: [
    unit('n41', 'Yovvoyi tabiat', 'O‘rmonda va issiq o‘lkalarda', 2,
      [full('wild'), full('nature'), story('park'), story('clever-bird')]),
    unit('n42', 'Mitti va suvdagi jonivorlar', 'Hasharotlar va dengiz olami', 3,
      [full('insects'), story('ant-grasshopper'), full('sea'), story('rabbit-turtle')]),
    unit('n43', 'Shahar bo‘ylab', 'Joylar, transport va yo‘l so‘rash', 0,
      [full('places'), phrases('g-there-is'), full('transport'), talk('directions'), story('lost-dog')]),
    unit('n44', 'Kasblar va xaridlar', 'Kim nima qiladi? Ta’riflaymiz', 4,
      [full('jobs'), phrases('g-do-you'), talk('shop'), full('opposites')]),
    unit('n45', 'Faol hayot', 'Sport, qiziqishlar va qobiliyatlar', 1,
      [full('sports'), phrases('g-can'), talk('sports-club'), full('hobbies'), phrases('g-wh'), story('big-match')]),
  ] },
  { title: 'Hikoya qilamiz', detail: 'Vaqt, koinot va o‘tgan kunlar', units: [
    unit('n51', 'Vaqt va fanlar', 'Vaqtni aytamiz, vazifalarni gapiramiz', 3,
      [full('time'), phrases('g-time'), full('subjects'), phrases('g-have-to')]),
    unit('n52', 'Yil fasllari', 'Fasllar va o‘tgan kunlar', 2,
      [full('seasons'), phrases('g-was'), story('snow-day')]),
    unit('n53', 'Musiqa', 'Hozir nima bo‘lyapti?', 0,
      [full('music'), phrases('g-now'), story('first-concert')]),
    unit('n54', 'Koinot sari', 'Hozir va kecha nima bo‘ldi?', 4,
      [full('space'), phrases('g-past'), talk('weekend'), story('bear-friends'), phrases('g-compare'), story('golden-egg')]),
    unit('n55', 'Shahar va oshxona', 'Ko‘chalar va taom tayyorlash', 1,
      [full('city'), story('night-train'), full('cooking'), talk('cafe'), story('cooking-contest'), story('boy-wolf')]),
  ] },
];

/** Every stage ends with an exam over all of it; passing it opens the next stage. */
export const stages: Stage[] = plan.map((stage, index) => ({
  ...stage, units: stage.units.map((item, place) => (place < stage.units.length - 1 ? item : { ...item, nodes: [...item.nodes, { id: `exam-${index + 1}`, kind: 'exam' }] })),
}));

/** Every unit in order, with the number of its stage from 0 and its own number inside it. */
export const units = stages.flatMap((stage, index) => stage.units.map((item, place) => ({ ...item, stage: index, place })));
export const pathNodes = units.flatMap((item) => item.nodes);
export const firstNode = (stage: number) => stages[stage].units[0].nodes[0].id;

const stageOfNode = new Map(units.flatMap((item) => item.nodes.map((node) => [node.id, item.stage] as const)));
export const styleOfStage = (stage: number): Style => (stage < 2 ? 'easy' : 'full');
/** The style of a lesson on the path; nothing for games and reviews. */
export const styleOf = (id: string): Style | undefined => (stageOfNode.has(id) ? styleOfStage(stageOfNode.get(id)!) : undefined);

const indexOfStart = (start?: string) => Math.max(0, pathNodes.findIndex((node) => node.id === start));

/** The lessons that count for this learner: from their own start on, and any earlier one they have finished. */
export function ownNodes(start: string | undefined, done: Done) {
  const from = indexOfStart(start);
  return pathNodes.filter((node, index) => index >= from || isNodeDone(node, done));
}

/** The lesson that comes next: the first unfinished one from the start, then anything skipped before it. */
export function nextNode(start: string | undefined, done: Done, except?: string) {
  const open = (node: Node) => node.id !== except && !isNodeDone(node, done);
  return pathNodes.slice(indexOfStart(start)).find(open) ?? pathNodes.find(open);
}

/** The stage the learner is in, from 0: the one of the next lesson, and the last one when only skipped lessons are left. */
export function stageOf(start: string | undefined, done: Done) {
  const next = pathNodes.slice(indexOfStart(start)).find((node) => !isNodeDone(node, done));
  return next ? stageOfNode.get(next.id)! : stages.length - 1;
}

/** The highest stage this learner may choose, from 0: every stage above it opens by lessons or by the level check. */
export function reachedStage(start: string | undefined, done: Done) {
  if (pass.all) return stages.length - 1;
  const finished = pathNodes.filter((node) => isNodeDone(node, done)).map((node) => stageOfNode.get(node.id)!);
  return Math.max(stageOf(start, done), ...finished);
}

const isExtra = (node: Node) => node.kind === 'story' || node.kind === 'talk';

/** Whether the lesson before this one, or any later one, is done. A topic added earlier in the path must not close the place a learner has already reached. */
function follows(nodes: Node[], index: number, done: Done) {
  const passed = (node?: Node) => !!node && !isExtra(node) && isNodeDone(node, done);
  return passed(nodes.slice(0, Math.max(0, index)).findLast((node) => !isExtra(node))) || nodes.slice(index + 1).some(passed);
}

/** The lessons open one after another: the finished ones, the next one, and everything before the learner's own start. */
export function isOpen(start: string | undefined, done: Done, id: string) {
  if (pass.all) return true;
  const nodes = pathNodes;
  const index = nodes.findIndex((node) => node.id === id);
  if (index < indexOfStart(start) || isNodeDone(nodes[index], done) || nextNode(start, done)?.id === id) return true;
  // Stories and talks on the way are part of the path, so they have to be done as well.
  const last = nodes.slice(0, Math.max(0, index)).findLastIndex((node) => !isExtra(node));
  return follows(nodes, index, done) && nodes.slice(last + 1, index).every((node) => isNodeDone(node, done));
}

/** Whether the path has reached this story or talk: then its words are known. */
export function isReached(start: string | undefined, done: Done, id: string) {
  if (pass.all) return true;
  const nodes = pathNodes;
  const index = nodes.findIndex((node) => node.id === id);
  return follows(nodes, index, done) || nodes.slice(indexOfStart(start), index).every((node) => isExtra(node) || isNodeDone(node, done));
}

export type Done = { progress: Record<string, number>; stats: { stories: Record<string, boolean>; dialogues: Record<string, boolean> } };

/** Whether the lesson with this address is done. */
export const isDone = (id: string, done: Done) => { const node = pathNodes.find((item) => item.id === id); return !!node && isNodeDone(node, done); };
/** The stage in which a lesson stands, from 0. */
export const stageOfLesson = (id: string) => stageOfNode.get(id) ?? stages.length;
export function isNodeDone(node: Node, { progress, stats }: Done): boolean {
  if (node.kind === 'story') return !!stats.stories[node.id.slice('story-'.length)];
  if (node.kind === 'talk') return !!stats.dialogues[node.id.slice('talk-'.length)];
  const has = (id: string) => progress[id] !== undefined;
  // Whoever is already further on is not sent back to an exam.
  if (node.kind === 'exam') return has(node.id) || units.some((item) => item.stage >= Number(node.id.slice('exam-'.length)) && item.nodes.some((other) => other.kind !== 'exam' && isNodeDone(other, { progress, stats })));
  // Older versions had two paths: a whole topic, or its sentences, also covers the two halves, and the other way round.
  const [, half, topic] = node.id.match(/^say([12]?)-(.+)$/) ?? [];
  if (topic) return has(node.id) || (half ? has(`say-${topic}`) : has(`say1-${topic}`) && has(`say2-${topic}`));
  return has(node.id) || has(node.id.split('~')[0]) || (has(`${node.id}~1`) && has(`${node.id}~2`));
}
