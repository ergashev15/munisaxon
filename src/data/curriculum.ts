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
    unit('n12', 'Sanaymiz', 'Yigirmagacha sanaymiz, yana ranglar', 1,
      [small('numbers'), phrases('g-how-many'), small('more'), small('teens')]),
    unit('n13', 'Atrofimdagi narsalar', 'Shakllar, buyumlar va o‘yinchoqlar', 2,
      [small('shapes'), phrases('g-what-colour'), small('things'), story('school-day'), small('toys')]),
    unit('n14', 'Oilam', 'Yaqinlarimiz va muloyim so‘zlar', 3,
      [small('family'), talk('family'), phrases('g-he-she'), small('who'), small('polite')]),
  ] },
  { title: 'Men va atrofim', detail: 'Tana, kiyim, jonivorlar va taomlar', units: [
    unit('n21', 'Tanam va kiyimlarim', 'Tana a’zolari va kiyimlar', 4,
      [small('body'), phrases('g-i-have'), small('face'), small('clothes'), story('lost-hat'), small('outfit')]),
    unit('n22', 'Odamlar', 'Kim qanday? O‘zimizni qanday his qilamiz?', 1,
      [small('feelings'), small('people'), phrases('g-children'), small('looks')]),
    unit('n23', 'Jonivorlar', 'Uyda, fermada va o‘tloqda', 2,
      [small('animals'), talk('pet'), small('farm'), story('farm-day'), small('pets'), phrases('g-have-got'), story('lion-mouse')]),
    unit('n24', 'Mazali taomlar', 'Mevalar va dasturxon', 0,
      [small('fruits'), talk('fruit'), phrases('g-i-like'), small('food'), phrases('g-can-i'), small('juicy'), story('birthday-cake')]),
    unit('n25', 'Bozorga boramiz', 'Sabzavotlar, shirinliklar va dasturxon', 3,
      [small('vegetables'), talk('snack'), small('treats'), phrases('g-would-like'), small('meals'), phrases('g-some'), story('market')]),
  ] },
  { title: 'Uy va maktab', detail: 'Xonalar, sinf va dars', units: [
    unit('n31', 'Uyimiz', 'Uydagi narsalar qayerda turadi?', 4,
      [full('home'), phrases('g-where'), talk('toy'), full('furniture'), phrases('g-my-your')]),
    unit('m32', 'Xonama-xona', 'Xonalar va texnika', 2,
      [full('rooms'), phrases('g-next-to'), full('devices'), phrases('g-to-be'), full('bathroom')]),
    unit('n33', 'Maktab hayoti', 'O‘quv buyumlari va do‘stlar', 3,
      [full('school'), phrases('g-mine'), story('new-friend'), full('classroom'), phrases('g-this-these'), talk('school'), phrases('g-mr-mrs'), story('school-garden')]),
    unit('m34', 'Darsda', 'O‘qituvchining topshiriqlarini tushunamiz', 1,
      [full('letters'), phrases('g-do-this'), full('lesson-verbs'), phrases('g-tick')]),
    unit('m35', 'Harakat qilamiz', 'Nima qila olamiz?', 0,
      [full('actions'), phrases('g-i-can'), full('moves'), full('tidy')]),
  ] },
  { title: 'O‘yin va tabiat', detail: 'Hayvonlar, sport va qiziqishlar', units: [
    unit('n41', 'Yovvoyi tabiat', 'O‘rmonda va issiq o‘lkalarda', 2,
      [full('wild'), full('nature'), story('park'), story('clever-bird')]),
    unit('m42', 'Sport maydonida', 'To‘p o‘yinlari va sport', 0,
      [full('ball-verbs'), phrases('g-can'), full('sports'), talk('sports-club'), full('gear'), story('big-match')]),
    unit('m43', 'Qiziqishlarim', 'Bo‘sh vaqtda nima qilamiz?', 1,
      [full('hobbies'), phrases('g-like-ing'), full('music'), phrases('g-lets'), phrases('g-me-too'), story('first-concert')]),
    unit('m44', 'Hozir nima qilyapsan?', 'Uydagi ishlar va qarama-qarshi so‘zlar', 4,
      [full('doing'), phrases('g-now'), full('opposites')]),
    unit('m45', 'Kunim', 'Kun, tun va dam olish', 3,
      [full('fun'), phrases('g-present-simple'), full('time')]),
  ] },
  { title: 'Shahar bo‘ylab', detail: 'Ko‘cha, joylar, kasblar va savollar', units: [
    unit('m51', 'Yo‘lga chiqamiz', 'Transport, ko‘cha va dengiz', 4,
      [full('transport'), full('street'), story('night-train')]),
    unit('m52', 'Shaharda', 'Joylar va yo‘l so‘rash', 0,
      [full('places'), phrases('g-there-is'), talk('directions'), story('lost-dog')]),
    unit('m53', 'Savol beramiz', 'So‘raymiz va gaplashamiz', 1,
      [full('think'), phrases('g-do-you'), phrases('g-which')]),
    unit('m54', 'Kasblar va xaridlar', 'Kim nima qiladi?', 3,
      [full('jobs'), phrases('g-wh'), talk('shop')]),
    unit('m55', 'Mitti va suvdagi jonivorlar', 'Hasharotlar va dengiz olami', 2,
      [full('insects'), phrases('g-and-but'), story('ant-grasshopper'), full('sea'), story('rabbit-turtle')]),
  ] },
  { title: 'Mening kunim', detail: 'Kun tartibi, qarindoshlar va uy', units: [
    unit('m61', 'Har kuni', 'Kun tartibi va hafta kunlari', 2,
      [full('routine'), phrases('g-before-after'), full('days'), phrases('g-how-often'), talk('birthday')]),
    unit('m62', 'Katta oila', 'Qarindoshlar va ularning ko‘rinishi', 3,
      [full('relatives'), phrases('g-called'), full('appearance')]),
    unit('m63', 'Baland uyda', 'Uy, kiyim va qoidalar', 4,
      [full('house'), phrases('g-must'), full('warm-clothes')]),
    unit('m64', 'Katta hisob', 'Yuzgacha sanaymiz, tartib sonlar', 1,
      [full('tens'), phrases('g-how-much'), full('ordinals')]),
    unit('m65', 'Yordamchilar', 'Uy ishlarida yordam beramiz', 0,
      [full('home-verbs'), phrases('g-want-to')]),
  ] },
  { title: 'Sog‘liq va taomlar', detail: 'Shifokor, kafe, oshxona va ob-havo', units: [
    unit('m71', 'O‘zimni qanday his qilyapman?', 'Nima og‘riyapti?', 0,
      [full('condition'), phrases('g-matter'), full('health')]),
    unit('m72', 'Shifokorda', 'Sababini aytamiz, odamlarni ta’riflaymiz', 2,
      [full('clinic'), phrases('g-because'), full('character')]),
    unit('m73', 'Kafeda tushlik', 'Buyurtma beramiz va yordam taklif qilamiz', 1,
      [full('cafe'), talk('cafe'), phrases('g-shall'), full('menu')]),
    unit('m74', 'Birga pishiramiz', 'Taom tayyorlash va do‘stlar', 3,
      [full('cooking'), phrases('g-another'), story('cooking-contest'), full('people-verbs'), phrases('g-think')]),
    unit('m75', 'Ob-havo', 'Bugun havo qanday?', 4,
      [full('weather'), talk('weather'), story('rainy-day'), full('sky'), story('wind-sun')]),
  ] },
  { title: 'Shahar va sayohat', detail: 'Joylar, yo‘l va tabiat', units: [
    unit('m81', 'Qayerga boramiz?', 'Shahar, qishloq va takliflar', 0,
      [full('town'), phrases('g-how-about'), full('countryside')]),
    unit('m82', 'Ko‘chalarda', 'Aniq joyni aytamiz', 4,
      [full('city'), phrases('g-to-buy'), full('position')]),
    unit('m83', 'Yo‘ldamiz', 'Safar va ish', 1,
      [full('travel-verbs'), phrases('g-could'), full('work')]),
    unit('m84', 'Sayyohlar', 'Tabiat va hayvonot bog‘i', 2,
      [full('landscape'), phrases('g-who-which'), full('zoo')]),
  ] },
  { title: 'Bo‘sh vaqt', detail: 'Bayram, internet, maktab va qobiliyat', units: [
    unit('m91', 'Bayram va o‘yin', 'Nimaga ustasan?', 3,
      [full('funday'), phrases('g-good-at'), full('ice-sports')]),
    unit('m92', 'Internet va filmlar', 'Ish qanday bajariladi?', 1,
      [full('media'), phrases('g-quickly'), full('films')]),
    unit('m93', 'Fanlar', 'Vazifalar va kerakli so‘zlar', 0,
      [full('subjects'), phrases('g-have-to'), full('ideas')]),
    unit('m94', 'Ta’riflaymiz', 'Qanday ekanini aytamiz', 2,
      [full('describing'), phrases('g-everyone')]),
  ] },
  { title: 'Hikoya qilamiz', detail: 'Fasllar, koinot va o‘tgan kunlar', units: [
    unit('m101', 'Yil fasllari', 'Fasllar, vaqt va o‘tgan kunlar', 3,
      [full('seasons'), phrases('g-time'), phrases('g-was'), story('snow-day')]),
    unit('m102', 'Koinot sari', 'Kecha nima bo‘ldi?', 4,
      [full('space'), phrases('g-past'), talk('weekend'), story('bear-friends')]),
    unit('m103', 'Solishtiramiz', 'Kattaroq, yaxshiroq, eng yaxshi', 1,
      [full('describing-more'), phrases('g-compare'), phrases('g-worse'), story('golden-egg')]),
    unit('m104', 'O‘shanda', 'Voqealarni bog‘lab aytamiz', 2,
      [full('life-verbs'), phrases('g-when-past'), story('boy-wolf')]),
  ] },
  { title: 'Kunlar va bayramlar', detail: 'Oylar, rasmiy salomlashuv va rejalar', units: [
    unit('m111', 'Yil va soat', 'Oylar va aniq vaqt', 1,
      [full('months'), phrases('g-usually'), full('clock-words')]),
    unit('m112', 'Kattalar bilan', 'Rasmiy va muloyim gaplashamiz', 3,
      [full('formal'), phrases('g-could-you'), talk('hotel')]),
    unit('m113', 'Yaqin odamlar', 'Oila va nima qilmoqchimiz', 0,
      [full('family-more'), phrases('g-going-to')]),
    unit('m114', 'Bayram kuni', 'Taklif, sovg‘a va mushak', 2,
      [full('celebrate'), story('dragon-birthday')]),
    unit('m115', 'Bilim yo‘li', 'O‘qish va kelajak', 4,
      [full('study'), phrases('g-will')]),
  ] },
  { title: 'Uy va taomlar', detail: 'Oshxona, sog‘liq va buyumlar', units: [
    unit('m121', 'Restoranda', 'Dasturxon va taomlar', 1,
      [full('tableware'), story('restaurant-day'), full('ingredients')]),
    unit('m122', 'Yosh oshpaz', 'Yetarlimi? Mazalimi?', 3,
      [full('kitchen-verbs'), phrases('g-enough'), phrases('g-look-like')]),
    unit('m123', 'Uyimiz ichida', 'Buyumlar nimadan yasalgan?', 0,
      [full('home-things'), phrases('g-made-of'), full('materials')]),
    unit('m124', 'Og‘riyapti!', 'Jarohat va maslahat', 2,
      [full('injuries'), phrases('g-should'), story('kitten-doctor')]),
    unit('m125', 'Nima kiyamiz?', 'Kiyim va taqinchoqlar', 4,
      [full('accessories')]),
  ] },
  { title: 'Shahar va kasblar', detail: 'Binolar, kasblar va yo‘l', units: [
    unit('m131', 'Shahar markazi', 'Qaysi joyda nima bor?', 1,
      [full('town-places'), phrases('g-across'), full('directions')]),
    unit('m132', 'Katta shaharda', 'Uzoqmi, yaqinmi?', 3,
      [full('city-more'), phrases('g-how-far'), story('town-mouse')]),
    unit('m133', 'Kim bo‘lib ishlaydi?', 'Kasblar va odamlar', 0,
      [full('jobs-more'), phrases('g-somewhere')]),
    unit('m134', 'Yangiliklar', 'Gazeta, pochta va telefon', 2,
      [full('news'), talk('phone-call'), phrases('g-prefer')]),
    unit('m135', 'Vokzal va yo‘llar', 'Mashinalar va aksi so‘zlar', 4,
      [full('vehicles'), talk('station'), full('opposites-more')]),
  ] },
  { title: 'Sayohat va tabiat', detail: 'Safar, hayvonlar va qor', units: [
    unit('m141', 'Yo‘lga chiqamiz', 'Chamadon va safar', 1,
      [full('trip-things'), phrases('g-past-cont'), full('trip-verbs'), story('lost-suitcase')]),
    unit('m142', 'Keng dunyo', 'Cho‘l, okean va g‘or', 3,
      [full('landscape-more'), phrases('g-while'), story('fox-grapes')]),
    unit('m143', 'Hayvonlar olami', 'Ko‘rganmisan?', 0,
      [full('animals-more'), phrases('g-have-been'), full('animal-parts'), story('ugly-duckling')]),
    unit('m144', 'Qor yog‘di', 'Allaqachon yoki hali?', 2,
      [full('snow-fun'), phrases('g-already'), phrases('g-since')]),
    unit('m145', 'Qanchalik katta?', 'Ta’riflaymiz va tenglashtiramiz', 4,
      [full('how-big'), phrases('g-as-as')]),
  ] },
  { title: 'Kelajak sari', detail: 'Sahna, ixtiro va fikrlar', units: [
    unit('m151', 'Sahna va musobaqa', 'Kim g‘olib bo‘ladi?', 1,
      [full('show'), phrases('g-if'), full('contest')]),
    unit('m152', 'Ixtirochilar', 'Balki sen ham!', 3,
      [full('inventions'), phrases('g-might'), talk('project')]),
    unit('m153', 'O‘ylaymiz', 'Fikr va his-tuyg‘ular', 0,
      [full('mind-verbs'), phrases('g-tag'), full('feelings-more')]),
    unit('m154', 'O‘zim qila olaman', 'Harakat va pul', 2,
      [full('action-verbs'), phrases('g-myself'), full('money-verbs'), story('three-pigs')]),
    unit('m155', 'Ajoyib yakun', 'Katta rejalar', 4,
      [full('wonderful'), phrases('g-so-that'), talk('plans')]),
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
