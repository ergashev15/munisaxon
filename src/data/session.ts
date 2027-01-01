import { t } from '@/i18n';
import { alphabet, letterGroup, letterRange, soundsLike, type Letter } from './alphabet';
import { conversations, stories } from './conversations';
import { newWords } from './new-words';
import { pathNodes, stageOfLesson, stages, styleOf, styleOfStage, units, type Node } from './curriculum';
import { FIX } from './exam';
import { chats, pictureRounds } from './games';
import { getLesson, lessons, wordKey, type Word } from './lessons';
import { CHECKED_STAGES, UNITS } from './level';
import { getPhraseLesson, phraseLessons, type Phrase } from './phrases';
import { getMistakeCards, getReviewCards, metWords, type ReviewCard, type ReviewSchedule } from './review';
import { sentences } from './sentences';
import { gradeOf, hardness, type Style } from './styles';
import { sentencePicture } from './sentence-pictures';
import { wordImages } from './word-images';

export type Line = { english: string; uzbek: string; speaker?: string; imageKey?: string; /** The word of the sentence that the lesson teaches and the picture shows. */ word?: string };
export type Option = { id: string; label: string; detail?: string; imageKey?: string };
export type Prompt = { text?: string; say?: string; imageKey?: string; hideText?: boolean; memory?: string[]; lines?: Line[] };

type Graded = { key: string; title: string; prompt: Prompt; solution: string; say?: string };
export type Step =
  | { kind: 'letter'; letter: Letter }
  | { kind: 'word'; word: Word; imageKey: string }
  | { kind: 'tip'; title: string; pattern: string; text: string; examples: Phrase[] }
  | { kind: 'read'; title: string; lines: Line[] }
  | { kind: 'new'; title: string; words: { english: string; uzbek: string }[] }
  | { kind: 'voice'; word: Word; imageKey: string }
  | ({ kind: 'choice'; layout: 'picture' | 'text' | 'letter'; options: Option[]; answer: string } & Graded)
  | ({ kind: 'build'; tiles: string[]; joiner: '' | ' ' } & Graded)
  | { kind: 'pairs'; title: string; pairs: { key: string; english: string; uzbek: string }[] };

export type SessionKind = 'letters' | 'words' | 'phrases' | 'story' | 'talk' | 'review' | 'game';
export type Session = { id: string; kind: SessionKind; title: string; steps: Step[]; keys: string[] };

export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Shuffled tiles that never already show the answer. */
function scramble(items: string[], joiner: string): string[] {
  if (new Set(items).size < 2) return items;
  const answer = items.join(joiner);
  let result = shuffle(items);
  while (result.join(joiner) === answer) result = shuffle(items);
  return result;
}

const hasSpace = (text: string) => /\s/.test(text);
export const plain = (text: string) => text.toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z' ]/g, '').replace(/\s+/g, ' ').trim();

type Card = { key: string; word: Word; pool: Word[]; lessonId: string };

function toCard({ lessonId, word }: ReviewCard): Card {
  return { key: wordKey(lessonId, word.english), word, lessonId, pool: getLesson(lessonId)!.words };
}

/** Words whose pictures or meanings are so close that a child could rightly pick either; they are never offered together. */
const alike = [['Sleepy', 'Tired'], ['Happy', 'Excited'], ['Scared', 'Surprised'], ['Sunny', 'Hot'], ['Snowy', 'Cold'], ['Rainy', 'Stormy'],
  ['Hello', 'Goodbye'], ['Foot', 'Leg'], ['Big', 'Small'], ['Sister', 'Friend'], ['Yellow', 'Gold'],
  ['Soft toy', 'Toy mouse'], ['Bathroom', 'Bath'], ['Bathroom', 'Sink'], ['Tall', 'Short'], ['Wake up', 'Go to bed'], ['Headache', 'Toothache'],
  ['Mum', 'Woman'], ['Dad', 'Man'], ['Boy', 'Man'], ['Girl', 'Woman'], ['Fruit', 'Food'], ['Baseball', 'Bat'], ['Throw', 'Catch'], ['Sea', 'Ship'], ['Hi', 'Bye'], ['Bye', 'See you'], ['Wow', 'Hooray'],
  ['Clown', 'Circus'], ['CD', 'DVD'], ['Ice skates', 'Ice skating'], ['Roller skates', 'Roller skating'], ['Stairs', 'Upstairs'], ['Stairs', 'Downstairs'], ['Field', 'Farm'], ['Town', 'City'], ['Email', 'Message'], ['Text', 'Message'], ['Bus station', 'Bus stop'], ['Huge', 'Little'],
  ['Glass', 'Cup'], ['Tea', 'Coffee'], ['Pasta', 'Noodles'], ['Goal', 'Net'], ['Goal', 'Score'], ['Hungry', 'Thirsty'], ['Dream', 'Hide'], ['Station', 'Ticket'], ['Beard', 'Moustache'], ['Below', 'Bottom'], ['Above', 'Top']];
const confusable = (a: string, b: string) => alike.some((pair) => pair.includes(a) && pair.includes(b));

function others(card: Card, count: number) {
  return shuffle(card.pool.filter((word) => word.english !== card.word.english && !confusable(word.english, card.word.english) && t(word.uzbek) !== t(card.word.uzbek))).slice(0, count);
}

const picture = (card: Card, word = card.word) => {
  const key = wordKey(card.lessonId, word.english);
  return wordImages[key] ? key : undefined;
};

/** Words that a picture cannot tell apart from others: a portrait does not say who is a brother, a calendar page not which day, and a sad child may be tired. The picture is shown with the word, but the question is asked by sound and meaning. */
const unclearTopics = ['greetings', 'family', 'days', 'polite', 'think', 'relatives', 'life-verbs'];
const unclearWords = ['condition:Fine', 'condition:Weak', 'character:Clever', 'character:Busy', 'people-verbs:Think', 'describing:Exciting', 'describing:Terrible', 'describing-more:Brilliant', 'describing-more:Bad', 'countryside:Town', 'landscape:World', 'ideas:Age', 'films:DVD', 'media:App', 'media:Internet', 'cafe:Café', 'sky:Ground',
  'who:Mum', 'who:Dad', 'who:Grandma', 'who:Grandpa', 'face:Kid', 'pets:Pet', 'meals:Food', 'fun:Year', 'fun:Hobby', 'fun:Sport',
  'weather:Hot', 'weather:Cold', 'feelings:Sad', 'feelings:Sleepy', 'feelings:Scared', 'feelings:Surprised', 'feelings:Tired', 'music:Song', 'people:Kind',
  'cooking:Recipe', 'cooking:Ingredient', 'cooking:Taste', 'city:Crowded', 'city:Pavement', 'city:Neighbour', 'city:Corner', 'city:Suburb'];
const isClear = (card: Card, word = card.word) => !unclearTopics.includes(card.lessonId) && !unclearWords.includes(wordKey(card.lessonId, word.english));
/** Pictures to choose from beside the right one. */
const otherPictures = (card: Card, count: number) => others({ ...card, pool: card.pool.filter((word) => picture(card, word) && (!isClear(card) || isClear(card, word))) }, count);
/** The picture as a question, when there are two clear ones to put beside it. */
const asked = (card: Card) => (isClear(card) && otherPictures(card, 2).length > 1 ? picture(card) : undefined);

type WordExercise = 'picture' | 'listenPicture' | 'nameIt' | 'toUzbek' | 'toEnglish' | 'listenWord' | 'spell' | 'listenSpell';

/** Letters that are not needed, to be left aside. */
const wrongLetters = (word: string, count: number) => shuffle([...'aeioutnrslm'].filter((letter) => !word.includes(letter))).slice(0, count);

function wordStep(kind: WordExercise, card: Card, choices: number, stage = 0): Step {
  const { word, key } = card;
  const image = picture(card);
  const solution = `${word.english}: ${t(word.uzbek)}`;
  const graded = { key, solution, say: word.english };
  if (!asked(card) && kind === 'picture') kind = 'toUzbek';
  const options = shuffle([word, ...others(card, choices - 1)]);
  const english = options.map((item) => ({ id: item.english, label: item.english }));

  if ((kind === 'picture' || kind === 'listenPicture') && asked(card)) {
    return {
      ...graded, kind: 'choice', layout: 'picture', answer: word.english,
      title: kind === 'picture' ? t('To‘g‘ri rasmni top') : t('Eshit va rasmni top'),
      prompt: { text: word.english, say: word.english, hideText: kind === 'listenPicture' },
      options: shuffle([word, ...otherPictures(card, choices - 1)]).map((item) => ({ id: item.english, label: t(item.uzbek), imageKey: picture(card, item) })),
    };
  }
  if (kind === 'nameIt' && asked(card)) {
    return { ...graded, kind: 'choice', layout: 'text', title: t('Bu inglizcha nima?'), prompt: { imageKey: image }, options: english, answer: word.english };
  }
  if (kind === 'listenWord' || kind === 'listenPicture') {
    return { ...graded, kind: 'choice', layout: 'text', title: t('Nimani eshitding?'), prompt: { text: word.english, say: word.english, hideText: true }, options: english, answer: word.english };
  }
  if ((kind === 'spell' || kind === 'listenSpell') && !hasSpace(word.english)) {
    const letters = word.english.toLowerCase().split('');
    return {
      ...graded, kind: 'build', joiner: '', tiles: scramble([...letters, ...wrongLetters(word.english.toLowerCase(), hardness[stage].letters)], ''),
      title: kind === 'spell' ? t('So‘zni harflardan tuz') : t('Eshitganingni harflardan tuz'),
      prompt: kind === 'spell' ? { text: t(word.uzbek), imageKey: image } : { text: word.english, say: word.english, hideText: true },
    };
  }
  if (kind === 'toUzbek') {
    return {
      ...graded, kind: 'choice', layout: 'text', title: t('Tarjimasini top'), answer: word.english,
      prompt: { text: word.english, say: word.english }, options: options.map((item) => ({ id: item.english, label: t(item.uzbek) })),
    };
  }
  return { ...graded, kind: 'choice', layout: 'text', title: t('Inglizchasini top'), prompt: { text: t(word.uzbek) }, options: english, answer: word.english };
}

function pairStep(cards: Card[]): Step {
  // Two words may share a translation across topics, and that would make the pairs ambiguous.
  const unique = cards.filter((card, index) => cards.findIndex((other) => t(other.word.uzbek) === t(card.word.uzbek) || other.word.english === card.word.english) === index);
  return { kind: 'pairs', title: t('Juftini top'), pairs: unique.map(({ key, word }) => ({ key, english: word.english, uzbek: t(word.uzbek) })) };
}

const intro = (card: Card): Step => ({ kind: 'word', word: card.word, imageKey: wordKey(card.lessonId, card.word.english) });

/** The first exercises after new words, and those after the second half of them. The later the stage, the fewer pictures. */
const firstTries: Record<number, [WordExercise[], WordExercise[]]> = {
  2: [['picture', 'listenWord', 'toUzbek', 'listenPicture'], ['listenPicture', 'nameIt', 'listenWord', 'toEnglish']],
  3: [['listenWord', 'toUzbek', 'listenPicture', 'toEnglish'], ['toEnglish', 'listenWord', 'nameIt', 'toUzbek']],
  4: [['listenWord', 'toEnglish', 'toUzbek', 'toEnglish'], ['toEnglish', 'listenWord', 'toEnglish', 'nameIt']],
};

/** Among the answers stand only words that were already shown: in the first half of a topic none of the second one. */
const among = (cards: Card[], shown: Card[]): Card[] => cards.map((card) => ({ ...card, pool: shown.map((item) => item.word) }));

function wordSteps(cards: Card[], style: Style, stage: number): Step[] {
  const run = (kinds: WordExercise[], list: Card[], choices: number) => list.map((card, i) => wordStep(kinds[i % kinds.length], card, choices, stage));
  const { spell } = hardness[stage];
  if (style === 'easy') {
    const [first, second] = [cards.slice(0, 2), cards.slice(2)];
    return [
      ...first.map(intro), ...run(['picture'], shuffle(first), 3),
      ...second.map(intro), ...run(['picture'], shuffle(second), 3),
      ...run(['listenPicture'], shuffle(cards), 3),
      pairStep(cards),
      ...run(['nameIt', 'listenWord'], shuffle(cards), 3),
      // The first words to write are short.
      ...run(['spell', 'listenSpell'], shuffle(cards).filter(({ word }) => /^[a-z]{2,6}$/i.test(word.english)).slice(0, spell), 3),
    ];
  }
  const [first, second] = [cards.slice(0, 4), cards.slice(4)];
  const [early, late] = firstTries[stage];
  return [
    ...first.map(intro), ...run(early, shuffle(among(first, first)), 4),
    ...second.map(intro), ...run(late, shuffle(second), 4),
    pairStep(shuffle(cards).slice(0, 5)),
    // Heard once more, among more words than before.
    ...run(['listenWord'], shuffle(cards).slice(0, 2), 5),
    ...run(['spell', 'listenSpell'], shuffle(cards).slice(0, spell), 4),
  ];
}

const phraseWords = (text: string) => text.replace(/[.,!?]/g, '').split(' ');

/** Whether the sentence at this place of a list is only heard. */
const isHeard = (stage: number, index: number) => (index + 1) % 4 < hardness[stage].heard;

function buildPhrase(key: string, phrase: Phrase, listen: boolean, stage = 0): Step {
  const words = phraseWords(phrase.en);
  const used = new Set(words.map(plain));
  // Wrong words of the gap exercise stand among the right ones.
  const more = phrase.wrong.filter((word) => !hasSpace(word) && !used.has(plain(word))).slice(0, hardness[stage].words);
  return {
    kind: 'build', key, joiner: ' ', solution: phrase.en, say: phrase.en,
    tiles: scramble([...words, ...more], ' '),
    title: listen ? t('Eshitgan gapingni tuz') : t('Gapni inglizcha tuz'),
    prompt: listen ? { text: phrase.en, say: phrase.en, hideText: true } : { text: t(phrase.uz) },
  };
}

function fillPhrase(key: string, phrase: Phrase): Step {
  const pattern = new RegExp(`(^|[^\\w’])${phrase.gap}(?![\\w’])`);
  return {
    kind: 'choice', layout: 'text', key, title: t('Bo‘sh joyni to‘ldir'), solution: phrase.en, say: phrase.en, answer: phrase.gap,
    prompt: { text: `${phrase.en.replace(pattern, '$1____')}\n${t(phrase.uz)}` },
    options: shuffle([phrase.gap, ...phrase.wrong]).map((label) => ({ id: label, label })),
  };
}

/** The words of a story or talk that no lesson has taught yet, before the text: at most five at a time, each group followed by a round of pairs. */
export function fresh(id: string): Step[] {
  const words = newWords[id] ?? [];
  const size = Math.ceil(words.length / Math.ceil(words.length / 5));
  return words.flatMap((_, at): Step[] => {
    if (at % size) return [];
    const group = words.slice(at, at + size);
    const pairs = group.map(({ english, uzbek }) => ({ key: `${id}:new:${english}`, english, uzbek: t(uzbek) }));
    return [{ kind: 'new', title: t('Yangi so‘zlar'), words: group }, ...(pairs.length > 1 ? [{ kind: 'pairs' as const, title: t('Juftini top'), pairs }] : [])];
  });
}

/** The same word in another form: "likes" is no other word than "like". */
const stem = (word: string) => {
  const whole = plain(word).replace(/['’]s$/, '');
  const cut = whole.replace(/(ing|ed|es|s|e)$/, '');
  return cut.length > 1 && /[aeiouy]/.test(cut) ? cut : whole;
};

const stemsOf = new Map<string, string[]>();
/** The words of a text without their endings; kept, because every game asks for all the lines learned so far. */
const stems = (text: string) => {
  let found = stemsOf.get(text);
  if (!found) stemsOf.set(text, found = plain(text).split(' ').map(stem));
  return found;
};

/** Whether every English word of a text comes from a finished lesson: a topic, its sentences or a rule. Games say nothing else. */
function understands(memory: Memory) {
  const met = metWords(memory.progress, memory.schedule);
  const done = (id: string) => memory.progress[id] !== undefined;
  const texts = [
    'Mimi',
    ...lessons.flatMap((lesson) => lesson.words.filter((word) => met[wordKey(lesson.id, word.english)]).map((word) => word.english)),
    ...phraseLessons.filter((lesson) => done(lesson.id)).flatMap((lesson) => lesson.items.map((item) => item.en)),
    ...Object.entries(sentences).flatMap(([id, list]) => list.filter((_, index) => done(`say-${id}`) || done(`say${index < 4 ? 1 : 2}-${id}`)).map((item) => item.en)),
  ];
  const known = new Set(texts.flatMap(stems));
  return (...said: string[]) => said.every((text) => stems(text).every((word) => !word || known.has(word)));
}

let latest: { memory: Memory; clear: ReturnType<typeof understands> } | undefined;
/** The same for the buttons and headings of the home: worked out once until something new is learned. */
export function clearTo(progress: Memory['progress'], schedule: Memory['schedule']) {
  if (latest?.memory.progress !== progress || latest.memory.schedule !== schedule) {
    const memory: Memory = { progress, difficult: [], schedule };
    latest = { memory, clear: understands(memory) };
  }
  return latest.clear;
}

/** Topic words that this lesson of the path comes before: they are not laid among the pieces of a sentence. */
function notYet(id: string) {
  const at = pathNodes.findIndex((node) => node.id === id);
  const later = new Set<string>();
  const taught = new Set<string>();
  pathNodes.forEach((node, index) => {
    if (node.kind !== 'words') return;
    const [lessonId, part] = node.id.split('~');
    const { words } = getLesson(lessonId)!;
    for (const word of part ? words.slice((Number(part) - 1) * 4, Number(part) * 4) : words) (index < at ? taught : later).add(plain(word.english));
  });
  return (word: string) => later.has(plain(word)) && !taught.has(plain(word));
}

function phraseSteps(id: string, stage: number): Step[] {
  const early = notYet(id);
  const lesson = getPhraseLesson(id)!;
  const keyed = lesson.items.map((phrase, index) => ({ phrase, key: `${id}:${index}` }));
  const meaning = ({ phrase, key }: typeof keyed[number]): Step => ({
    kind: 'choice', layout: 'text', key, title: t('Gap nimani bildiradi?'), solution: t(phrase.uz), say: phrase.en, answer: phrase.uz,
    prompt: { text: phrase.en, say: phrase.en, hideText: stage > 2 },
    options: shuffle([phrase.uz, ...shuffle(lesson.items.filter((item) => item !== phrase)).slice(0, 2).map((item) => item.uz)]).map((uz) => ({ id: uz, label: t(uz) })),
  });
  // The sentence is heard and its drawing found among others that differ only in the place.
  const seen = ({ phrase, key }: typeof keyed[number]): Step => ({
    kind: 'choice', layout: 'picture', key, title: t('Eshit va rasmni top'), solution: `${phrase.en} ${t(phrase.uz)}`, say: phrase.en, answer: phrase.scenes![0],
    prompt: { text: phrase.en, say: phrase.en },
    options: shuffle(phrase.scenes!).map((imageKey, index) => ({ id: imageKey, label: t('{n}-rasm', { n: index + 1 }), imageKey })),
  });
  return [
    { kind: 'tip', title: t(lesson.title), pattern: t(lesson.pattern), text: t(lesson.tip), examples: lesson.items.slice(0, lesson.items[0].scenes ? 3 : 2) },
    ...(lesson.items.every((item) => item.scenes) ? shuffle(keyed).map(seen) : shuffle(keyed).slice(0, 3).map(meaning)),
    ...shuffle(keyed).map(({ phrase, key }) => fillPhrase(key, phrase)),
    ...shuffle(keyed).map(({ phrase, key }, index) => buildPhrase(key, { ...phrase, wrong: phrase.wrong.filter((word) => !early(word)) }, isHeard(stage, index), stage)),
  ];
}

/** The names of days and months, and the Earth, keep their capital letter inside a sentence. */
const proper = new Set(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'January', 'March', 'September', 'December', 'Earth']);

/** The words of a topic inside whole sentences. `part` takes one half of them, for the youngest. */
function sentenceCards(lessonId: string, part?: string) {
  const lesson = getLesson(lessonId);
  if (!lesson) return [];
  const all = lesson.words.map((word, index) => {
    const card = toCard({ lessonId, word });
    return { card, key: `say:${lessonId}:${index}`, sentence: sentences[lessonId][index], imageKey: sentencePicture(lessonId, index, picture(card)) };
  });
  if (part !== '1') return part ? all.slice(4) : all;
  const first = all.slice(0, 4);
  const cards = among(first.map((item) => item.card), first.map((item) => item.card));
  return first.map((item, index) => ({ ...item, card: cards[index] }));
}
type SentenceCard = ReturnType<typeof sentenceCards>[number];

/** The gap is filled with a word of the same topic; the translation under the sentence tells which one. */
function fillSentence({ card, key, sentence }: SentenceCard, choices: number): Step {
  const first = sentence.en.startsWith(sentence.gap);
  const written = (word: string) => (first || proper.has(word) ? word : word.toLowerCase());
  return fillPhrase(key, { ...sentence, wrong: others(card, choices - 1).map((word) => written(word.english)) });
}

function hearSentence(item: SentenceCard): Step {
  const { card, key, sentence } = item;
  if (!asked(card)) return fillSentence(item, 3);
  return {
    kind: 'choice', layout: 'picture', key, title: t('Gap nima haqida? Eshit va rasmini top'), say: sentence.en, answer: card.word.english,
    solution: `${sentence.en} ${t(sentence.uz)}`, prompt: { text: sentence.en, say: sentence.en, hideText: true },
    options: shuffle([card.word, ...otherPictures(card, 2)]).map((word) => ({ id: word.english, label: t(word.uzbek), imageKey: picture(card, word) })),
  };
}

function sentenceSteps(cards: SentenceCard[], title: string, style: Style, stage: number): Step[] {
  const read = (list: SentenceCard[]): Step => ({
    kind: 'read', title, lines: list.map(({ imageKey, sentence }) => ({ english: sentence.en, uzbek: sentence.uz, imageKey, word: sentence.gap })),
  });
  const build = (list: SentenceCard[]) => shuffle(list).map(({ card, key, sentence }, index) => buildPhrase(key, { ...sentence, wrong: others(card, 2).map((word) => word.english.toLowerCase()) }, isHeard(stage, index), stage));
  if (style === 'easy') return [read(cards), ...shuffle(cards).map(hearSentence), ...shuffle(cards).map((item) => fillSentence(item, 3)), ...build(cards).slice(0, 3 + stage)];
  const [first, second] = [cards.slice(0, 4), cards.slice(4)];
  return [
    // Later stages choose less and build more.
    read(first), ...shuffle(first).map((item) => fillSentence(item, 4)).slice(0, 6 - stage),
    read(second), ...shuffle(second).map((item) => fillSentence(item, 4)).slice(0, 6 - stage),
    ...build(cards).slice(0, [0, 0, 5, 6, 8][stage]),
  ];
}

/** The lesson at the end of a unit, or the exam of a stage: a bit of every topic, sentence and rule in it. */
function checkSteps(nodes: Node[], style: Style, stage: number, exam = false): Step[] {
  if (!nodes.length) return [];
  const topics = [...new Set(nodes.filter((node) => node.kind === 'words').map((node) => node.id.split('~')[0]))];
  const choices = style === 'easy' ? 3 : 4;
  // Taken in turns, so that every topic of the unit appears.
  const deal = <T,>(lists: T[][], count: number) => {
    const mixed = lists.map((list) => shuffle(list));
    return Array.from({ length: count }, (_, i) => mixed[i % mixed.length][Math.floor(i / mixed.length)]).filter(Boolean);
  };
  const cards = deal(topics.map((lessonId) => getLesson(lessonId)!.words.map((word) => toCard({ lessonId, word }))), exam ? 10 : style === 'easy' ? 6 : 8);
  const rules = nodes.filter((node) => node.kind === 'phrases').map((node) => getPhraseLesson(node.id)!.items.map((phrase, index) => ({ phrase, key: `${node.id}:${index}` })));
  const lines = deal(topics.map((lessonId) => sentenceCards(lessonId)), exam ? 6 : style === 'easy' ? 5 : 6);
  const kinds = reviewOrder[stage];
  return [
    ...cards.map((card, index) => wordStep(kinds[index % kinds.length], card, choices, stage)),
    ...(rules.length ? shuffle(deal(rules, exam ? 6 : 4)).map(({ key, phrase }) => fillPhrase(key, phrase)) : []),
    ...lines.slice(0, 3).map((item) => fillSentence(item, choices)),
    ...lines.slice(3).map(({ card, key, sentence }, index) => buildPhrase(key, { ...sentence, wrong: others(card, 2).map((word) => word.english.toLowerCase()) }, stage > 2 && isHeard(stage, index), stage)),
  ];
}

/** What went wrong in an exam is shown once more and then asked in two ways. */
function fixSteps(missed: string[], stage: number): Step[] {
  const tips = new Set<string>();
  return missed.flatMap((key): Step[] => {
    const said = key.match(/^say:(.+):(\d+)$/);
    if (said) {
      const item = sentenceCards(said[1])[Number(said[2])];
      return item ? [{ kind: 'read', title: t(getLesson(said[1])!.title), lines: [{ english: item.sentence.en, uzbek: item.sentence.uz, imageKey: item.imageKey, word: item.sentence.gap }] }, fillSentence(item, 3), buildPhrase(key, { ...item.sentence, wrong: [] }, false)] : [];
    }
    const [id, item] = key.split(':');
    const lesson = getPhraseLesson(id);
    if (lesson) {
      const phrase = lesson.items[Number(item)];
      const tip: Step[] = tips.has(id) ? [] : [{ kind: 'tip', title: t(lesson.title), pattern: t(lesson.pattern), text: t(lesson.tip), examples: lesson.items.slice(0, 2) }];
      tips.add(id);
      return phrase ? [...tip, fillPhrase(key, phrase), buildPhrase(key, phrase, false)] : [];
    }
    const word = getLesson(id)?.words.find((entry) => entry.english === item);
    if (!word) return [];
    const card = toCard({ lessonId: id, word });
    return [intro(card), wordStep('toEnglish', card, 3), wordStep(stage < 2 ? 'nameIt' : 'spell', card, 3)];
  });
}

const letterOption = (letter: string) => ({ id: letter, label: `${letter}${letter.toLowerCase()}` });

/** Three letters at a time: see and hear them, find them by ear, then by their word and by their small form. */
function letterSteps(group: Letter[]): Step[] {
  const rest = (letter: string) => shuffle(alphabet).map((item) => item.letter).filter((other) => other !== letter);
  const hear = ({ letter, word, uzbek }: Letter, wrong = 2): Step => ({
    kind: 'choice', layout: 'letter', key: `letter:${letter}`, title: t('Harfni eshit va top'), say: letter, answer: letter,
    solution: `${letter}${letter.toLowerCase()}: ${word}, ${t(uzbek)}`, prompt: { text: letter, say: letter, hideText: true },
    options: shuffle([letter, ...rest(letter).filter((other) => !soundsLike(letter, other)).slice(0, wrong)]).map(letterOption),
  });
  const starts = ({ letter, word, uzbek, imageKey }: Letter): Step => ({
    kind: 'choice', layout: 'letter', key: `letter:${letter}`, title: t('Qaysi harfdan boshlanadi?'), say: word, answer: letter,
    solution: `${letter}${letter.toLowerCase()}: ${word}, ${t(uzbek)}`, prompt: { text: `_${word.slice(1)}`, say: word, imageKey },
    options: shuffle([letter, ...rest(letter).slice(0, 2)]).map(letterOption),
  });
  const small = ({ letter }: Letter): Step => ({
    kind: 'choice', layout: 'letter', key: `letter:${letter}`, title: t('Kichik harfini top'), say: letter, answer: letter,
    solution: `${letter}${letter.toLowerCase()}`, prompt: { text: letter },
    options: shuffle([letter, ...rest(letter).slice(0, 2)]).map((item) => ({ id: item, label: item.toLowerCase() })),
  });
  const intro = (letter: Letter): Step => ({ kind: 'letter', letter });
  const [first, second] = [group.slice(0, 3), group.slice(3)];
  return [
    ...first.map(intro), ...shuffle(first).map((item) => hear(item)), ...second.map(intro), ...shuffle(second).map((item) => hear(item)),
    // X stands at the end of its word, and two words have no picture in the lessons.
    ...shuffle(group.filter(({ letter, imageKey }) => imageKey && letter !== 'X')).slice(0, 3).map(starts),
    ...shuffle(group).slice(0, 4).map(small),
    // At the end by ear alone, among six.
    ...shuffle(group).slice(0, 2).map((item) => hear(item, 5)),
  ];
}

/**
 * The questions of the level check: for each unit of the first four stages one, new every time. Most are written or heard,
 * with pieces that do not belong, so that guessing does not help.
 */
export function levelQuestions(): Step[] {
  const one = <T,>(items: T[]) => shuffle(items)[0];
  return units.filter((unit) => unit.stage < CHECKED_STAGES).map((unit): Step => {
    const topics = [...new Set(unit.nodes.filter((node) => node.kind === 'words').map((node) => node.id.split('~')[0]))];
    if (!topics.length) {
      const { letter, word, uzbek } = one(alphabet);
      const rest = shuffle(alphabet).filter((item) => item.letter !== letter && !soundsLike(letter, item.letter)).slice(0, 5).map((item) => item.letter);
      return {
        kind: 'choice', layout: 'letter', key: `letter:${letter}`, title: t('Harfni eshit va top'), say: letter, answer: letter,
        solution: `${letter}${letter.toLowerCase()}: ${word}, ${t(uzbek)}`, prompt: { text: letter, say: letter, hideText: true }, options: shuffle([letter, ...rest]).map(letterOption),
      };
    }
    const cards = topics.flatMap((lessonId) => getLesson(lessonId)!.words.map((word) => toCard({ lessonId, word })));
    const kind = (['spell', 'listenSpell', 'sentence', 'listenWord', 'sentence'] as const)[(unit.place + unit.stage) % UNITS];
    if (kind === 'sentence') {
      const rules = unit.nodes.filter((node) => node.kind === 'phrases').flatMap((node) => getPhraseLesson(node.id)!.items.map((phrase, index) => ({ phrase, key: `${node.id}:${index}` })));
      const lines = topics.flatMap((lessonId) => sentenceCards(lessonId)).map(({ card, key, sentence }) => ({ key, phrase: { ...sentence, wrong: others(card, 2).map((word) => word.english.toLowerCase()) } }));
      const { key, phrase } = one((rules.length ? rules : lines).filter((item) => { const { length } = phraseWords(item.phrase.en); return length > 2 && length < 9; }));
      return buildPhrase(key, phrase, unit.stage > 1, 4);
    }
    const short = cards.filter(({ word }) => (kind === 'listenWord' ? !hasSpace(word.english) : /^[a-z]{3,8}$/i.test(word.english)));
    return wordStep(kind, one(short), 5, 2);
  });
}

const uniqueKeys = (steps: Step[]) => [...new Set(steps.flatMap((step) => ('key' in step ? [step.key] : [])))];

/** One more game opens with every level. */
export const gameList: { id: string; title: string; detail: string; coverKey: string }[] = [
  { id: 'voice', title: 'Ovozimni eshitaman', detail: 'So‘zni ayt va o‘z ovozingni eshit', coverKey: 'game:voice' },
  { id: 'pairs', title: 'Juftini top', detail: 'So‘zni tarjimasi bilan bog‘la', coverKey: 'game:pairs' },
  { id: 'letters', title: 'Harflar o‘yini', detail: 'Harfni eshit va top', coverKey: 'game:letters' },
  { id: 'listen', title: 'Mushukchaga yordam ber', detail: 'Tingla va kerakli rasmni tanla', coverKey: 'game:listen' },
  { id: 'memory', title: 'Nima yo‘qoldi?', detail: 'Yashirilgan rasmni eslab top', coverKey: 'game:memory' },
  { id: 'chat', title: 'Mushukcha bilan suhbat', detail: 'Savolga mos javob ber', coverKey: 'game:chat' },
  { id: 'sentence', title: 'Gap tuzish', detail: 'So‘zlarni tartib bilan joylashtir', coverKey: 'game:sentence' },
];

/** The lessons of a stage and of those before it: games use nothing harder. */
const nodesUpTo = (stage: number) => units.filter((item) => item.stage <= stage).flatMap((item) => item.nodes);

/** All words up to a stage; topics split in two halves are counted once. */
export function pathWords(stage: number): ReviewCard[] {
  const ids = new Set(nodesUpTo(stage).filter((node) => node.kind === 'words').map((node) => node.id.split('~')[0]));
  return lessons.filter((lesson) => ids.has(lesson.id)).flatMap((lesson) => lesson.words.map((word) => ({ lessonId: lesson.id, word })));
}

/** Words that were not met yet do not stand among the answers. */
function onlyMet(memory: Memory) {
  const met = metWords(memory.progress, memory.schedule);
  return (card: Card): Card => {
    const pool = card.pool.filter((word) => met[wordKey(card.lessonId, word.english)]);
    return pool.length > 3 ? { ...card, pool } : card;
  };
}

function gameSteps(id: string, stage: number, memory: Memory): Step[] {
  const style = styleOfStage(stage);
  const met = metWords(memory.progress, memory.schedule);
  const clear = understands(memory);
  const known = pathWords(units.length).filter((card) => met[wordKey(card.lessonId, card.word.english)]);
  // Nothing in a game comes before its lesson; only somebody without any lesson sees the first words of the path.
  const learned = onlyMet(memory);
  const cards = shuffle(known.length ? known : pathWords(0).slice(0, 8)).map(toCard).map(learned);
  const seen = cards.filter(asked);
  // Whoever knows nothing but greetings still gets a game.
  const illustrated = seen.length ? seen : cards.filter((card) => picture(card));
  switch (id) {
    case 'letters': {
      const letters = shuffle(alphabet);
      const choices = (right: string, wrong: string[]) => shuffle([right, ...wrong.slice(0, 2)]).map((letter) => ({ id: letter, label: `${letter}${letter.toLowerCase()}` }));
      const rest = (letter: string) => shuffle(alphabet).map((item) => item.letter).filter((other) => other !== letter);
      return [
        ...letters.slice(0, 5).map(({ letter, word, uzbek }): Step => ({
          kind: 'choice', layout: 'letter', key: `letter:${letter}`, title: t('Harfni eshit va top'), say: letter, answer: letter,
          solution: `${letter}${letter.toLowerCase()}: ${word}, ${t(uzbek)}`, prompt: { text: letter, say: letter, hideText: true },
          options: choices(letter, rest(letter).filter((other) => !soundsLike(letter, other))),
        })),
        // X stands at the end of its word, and two words have no picture in the lessons.
        ...letters.slice(5).filter(({ letter, imageKey }) => imageKey && letter !== 'X').slice(0, 5).map(({ letter, word, uzbek, imageKey }): Step => ({
          kind: 'choice', layout: 'letter', key: `letter:${letter}`, title: t('Qaysi harfdan boshlanadi?'), say: word, answer: letter,
          solution: `${letter}${letter.toLowerCase()}: ${word}, ${t(uzbek)}`, prompt: { text: `_${word.slice(1)}`, say: word, imageKey },
          options: choices(letter, rest(letter)),
        })),
      ];
    }
    case 'pairs': {
      const size = style === 'easy' ? 4 : 5;
      return [0, 1, 2].map((round) => cards.slice(round * size, (round + 1) * size)).filter((list) => list.length > 1).map(pairStep);
    }
    case 'listen': {
      const rounds = shuffle([...pictureRounds.easy, ...pictureRounds.full]).filter((round) => met[wordKey(round.lessonId, round.answer)] && clear(round.say));
      // Until there are enough such sentences, the kitten asks for single words.
      const words = illustrated.map(({ word, lessonId }) => ({ say: word.english, uz: word.uzbek, lessonId, answer: word.english })).filter((item) => !rounds.some((round) => round.answer === item.answer));
      return [...rounds, ...words].slice(0, 5).map((round) => {
        const word = getLesson(round.lessonId)!.words.find((item) => item.english === round.answer)!;
        const card = learned(toCard({ lessonId: round.lessonId, word }));
        return {
          kind: 'choice', layout: 'picture', key: card.key, title: t('Tingla va rasmni tanla'), say: word.english, answer: word.english,
          solution: `${word.english}: ${t(round.uz)}`, prompt: { text: round.say, say: round.say, hideText: style === 'easy' },
          options: shuffle([word, ...otherPictures(card, style === 'easy' ? 2 : 3)]).map((item) => ({ id: item.english, label: t(item.uzbek), imageKey: picture(card, item) })),
        };
      });
    }
    case 'memory':
      return illustrated.slice(0, 5).map((card) => {
        const shown = shuffle([card.word, ...others(card, style === 'easy' ? 2 : 3)]);
        return {
          kind: 'choice', layout: 'text', key: card.key, title: t('Qaysi rasm yo‘qoldi?'), say: card.word.english, answer: card.word.english,
          solution: `${card.word.english}: ${t(card.word.uzbek)}`, prompt: { memory: shown.map((word) => wordKey(card.lessonId, word.english)) },
          options: shuffle(shown).map((word) => ({ id: word.english, label: word.english })),
        };
      });
    case 'chat': {
      const open = chats.filter((item) => clear(item.say, item.answer, ...item.wrong));
      return shuffle(open.length ? open : chats.slice(0, 1)).slice(0, 5).map((item) => ({
        kind: 'choice', layout: 'text', key: item.say, title: t('Mushukchaga javob ber'), say: item.answer, solution: item.answer, answer: item.answer,
        prompt: { text: item.say, say: item.say }, options: shuffle([item.answer, ...item.wrong]).map((label) => ({ id: label, label })),
      }));
    }
    case 'sentence': {
      const ready = phraseLessons.filter((lesson) => memory.progress[lesson.id] !== undefined);
      return shuffle((ready.length ? ready : phraseLessons.slice(0, 1)).flatMap((lesson) => lesson.items)).slice(0, 6)
        .map((phrase, index) => buildPhrase(phrase.en, phrase, isHeard(stage, index), stage));
    }
    case 'voice':
      return cards.slice(0, 4).map((card) => ({ kind: 'voice', word: card.word, imageKey: wordKey(card.lessonId, card.word.english) }));
    default:
      return [];
  }
}

type Memory = { progress: Record<string, number>; difficult: string[]; schedule: ReviewSchedule; /** What went wrong in the last exam. */ missed?: string[] };

const reviewOrder: WordExercise[][] = [
  ['picture', 'nameIt', 'listenPicture', 'toEnglish'],
  ['nameIt', 'listenPicture', 'spell', 'listenWord'],
  ['toEnglish', 'spell', 'listenWord', 'nameIt'],
  ['spell', 'toEnglish', 'listenSpell', 'toUzbek'],
  ['listenSpell', 'toEnglish', 'spell'],
];

/** Turns an address such as `colors~1`, `g-can`, `story-park`, `game-pairs` or `review` into a playable session. */
/** Lessons keep the style of their place on the path; games and reviews follow the stage of the learner. */
export function buildSession(id: string, learnerStage: number, memory: Memory): Session | null {
  const style = styleOf(id) ?? styleOfStage(learnerStage);
  const stage = gradeOf(learnerStage);
  const own = styleOf(id) ? gradeOf(stageOfLesson(id)) : stage;
  if (id === 'review' || id === 'mistakes') {
    const cards = (id === 'review'
      ? getReviewCards(memory.progress, memory.difficult, memory.schedule, 10)
      : getMistakeCards(memory.difficult, 10)).map(toCard).map(onlyMet(memory));
    const kinds = reviewOrder[stage];
    return {
      id, kind: 'review', title: id === 'review' ? t('Takrorlash') : t('Xatolar ustida ishlash'), keys: cards.map((card) => card.key),
      steps: cards.map((card, index) => wordStep(kinds[index % kinds.length], card, style === 'easy' ? 3 : 4, stage)),
    };
  }
  if (id.startsWith('game-')) {
    const game = gameList.find((item) => `game-${item.id}` === id);
    return game ? { id, kind: 'game', title: t(game.title), keys: [], steps: gameSteps(game.id, stage, memory) } : null;
  }
  if (id.startsWith('story-')) {
    const story = stories.find((item) => `story-${item.id}` === id);
    if (!story) return null;
    return {
      id, kind: 'story', title: t(story.title), keys: story.questions.map((_, index) => `${id}:${index}`),
      steps: [
        ...fresh(id), { kind: 'read', title: t(story.title), lines: story.lines },
        ...story.questions.map((question, index): Step => ({
          kind: 'choice', layout: 'text', key: `${id}:${index}`, title: t(question.prompt), prompt: { lines: story.lines }, answer: question.answer,
          solution: t(question.answer), options: shuffle(question.choices).map((choice) => ({ id: choice, label: t(choice) })),
        })),
      ],
    };
  }
  if (id.startsWith('talk-')) {
    const talk = conversations.find((item) => `talk-${item.id}` === id);
    if (!talk) return null;
    const line = talk.lines[talk.lines.length - 1];
    return {
      id, kind: 'talk', title: t(talk.title), keys: [`${id}:answer`, `${id}:build`],
      steps: [
        ...fresh(id), { kind: 'read', title: t(talk.title), lines: talk.lines },
        {
          kind: 'choice', layout: 'text', key: `${id}:answer`, title: t(talk.prompt), prompt: { lines: talk.lines }, answer: talk.answer,
          say: talk.answer, solution: talk.answer,
          // From the third stage on, the translation would give the answer away.
          options: shuffle(talk.choices).map((item) => ({ id: item.english, label: item.english, detail: style === 'easy' ? t(item.uzbek) : undefined })),
        },
        buildPhrase(`${id}:build`, { en: line.english, uz: line.uzbek, gap: '', wrong: [] }, style !== 'easy'),
      ],
    };
  }
  if (getPhraseLesson(id)) {
    const lesson = getPhraseLesson(id)!;
    return { id, kind: 'phrases', title: t(lesson.title), steps: phraseSteps(id, own), keys: lesson.items.map((_, index) => `${id}:${index}`) };
  }
  if (id.startsWith('abc-')) {
    const group = letterGroup(id);
    if (!group.length) return null;
    return { id, kind: 'letters', title: t('{list} harflari', { list: letterRange(group) }), steps: letterSteps(group), keys: group.map((item) => `letter:${item.letter}`) };
  }
  if (id === FIX) {
    const steps = fixSteps(memory.missed ?? [], stage);
    return steps.length ? { id, kind: 'game', title: t('Xatolar ustida ishlash'), steps, keys: uniqueKeys(steps) } : null;
  }
  if (id.startsWith('exam-')) {
    const steps = checkSteps(stages[Number(id.slice('exam-'.length)) - 1]?.units.flatMap((unit) => unit.nodes) ?? [], style, own, true);
    return steps.length ? { id, kind: 'phrases', title: t('Bosqich sinovi'), steps, keys: uniqueKeys(steps) } : null;
  }
  if (id.startsWith('check-')) {
    const steps = checkSteps(units.find((item) => `check-${item.id}` === id)?.nodes ?? [], style, own);
    return steps.length ? { id, kind: 'phrases', title: t('Bo‘lim yakuni'), steps, keys: uniqueKeys(steps) } : null;
  }
  const said = id.match(/^say([12]?)-(.+)$/);
  if (said) {
    const cards = sentenceCards(said[2], said[1]);
    if (!cards.length) return null;
    const title = t('{title}: gaplar', { title: t(getLesson(said[2])!.title) });
    return { id, kind: 'phrases', title, steps: sentenceSteps(cards, title, said[1] ? 'easy' : 'full', said[1] ? Math.min(own, 1) : Math.max(own, 2)), keys: cards.map((item) => item.key) };
  }
  const [lessonId, part] = id.split('~');
  const lesson = getLesson(lessonId);
  if (!lesson || (part && part !== '1' && part !== '2')) return null;
  const chosen = part ? lesson.words.slice((Number(part) - 1) * 4, Number(part) * 4) : lesson.words;
  const all = chosen.map((word) => toCard({ lessonId, word }));
  const cards = part === '1' ? among(all, all) : all;
  return { id, kind: 'words', title: t(lesson.title), keys: cards.map((card) => card.key), steps: wordSteps(cards, part ? 'easy' : 'full', part ? Math.min(own, 1) : Math.max(own, 2)) };
}
