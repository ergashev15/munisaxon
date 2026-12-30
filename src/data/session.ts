import { t } from '@/i18n';
import type { AgeGroup } from './ages';
import { alphabet, letterGroup, letterRange, soundsLike, type Letter } from './alphabet';
import { conversations, stories } from './conversations';
import { curriculum, pathNodes } from './curriculum';
import { chats, pictureRounds } from './games';
import { getLesson, lessons, wordKey, type Word } from './lessons';
import { getPhraseLesson, phraseLessons, type Phrase } from './phrases';
import { getMistakeCards, getReviewCards, type ReviewCard, type ReviewSchedule } from './review';
import { sentences } from './sentences';
import { wordImages } from './word-images';

export type Line = { english: string; uzbek: string; speaker?: string; imageKey?: string };
export type Option = { id: string; label: string; detail?: string; imageKey?: string };
export type Prompt = { text?: string; say?: string; imageKey?: string; hideText?: boolean; memory?: string[]; lines?: Line[] };

type Graded = { key: string; title: string; prompt: Prompt; solution: string; say?: string };
export type Step =
  | { kind: 'letter'; letter: Letter }
  | { kind: 'word'; word: Word; imageKey: string }
  | { kind: 'tip'; title: string; pattern: string; text: string; examples: Phrase[] }
  | { kind: 'read'; title: string; lines: Line[] }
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
  ['Soft toy', 'Toy mouse'], ['Bathroom', 'Bath'], ['Bathroom', 'Sink'], ['Tall', 'Short'], ['Wake up', 'Go to bed'], ['Headache', 'Toothache']];
const confusable = (a: string, b: string) => alike.some((pair) => pair.includes(a) && pair.includes(b));

function others(card: Card, count: number) {
  return shuffle(card.pool.filter((word) => word.english !== card.word.english && !confusable(word.english, card.word.english) && t(word.uzbek) !== t(card.word.uzbek))).slice(0, count);
}

const picture = (card: Card, word = card.word) => {
  const key = wordKey(card.lessonId, word.english);
  return wordImages[key] ? key : undefined;
};

type WordExercise = 'picture' | 'listenPicture' | 'nameIt' | 'toUzbek' | 'toEnglish' | 'listenWord' | 'spell' | 'listenSpell';

function wordStep(kind: WordExercise, card: Card, choices: number): Step {
  const { word, key } = card;
  const image = picture(card);
  const solution = `${word.english}: ${t(word.uzbek)}`;
  const graded = { key, solution, say: word.english };
  const options = shuffle([word, ...others(card, choices - 1)]);
  const english = options.map((item) => ({ id: item.english, label: item.english }));

  if ((kind === 'picture' || kind === 'listenPicture') && image) {
    return {
      ...graded, kind: 'choice', layout: 'picture', answer: word.english,
      title: kind === 'picture' ? t('To‘g‘ri rasmni top') : t('Eshit va rasmni top'),
      prompt: { text: word.english, say: word.english, hideText: kind === 'listenPicture' },
      options: options.map((item) => ({ id: item.english, label: t(item.uzbek), imageKey: picture(card, item) })),
    };
  }
  if (kind === 'nameIt' && image) {
    return { ...graded, kind: 'choice', layout: 'text', title: t('Bu inglizcha nima?'), prompt: { imageKey: image }, options: english, answer: word.english };
  }
  if (kind === 'listenWord' || kind === 'listenPicture') {
    return { ...graded, kind: 'choice', layout: 'text', title: t('Nimani eshitding?'), prompt: { text: word.english, say: word.english, hideText: true }, options: english, answer: word.english };
  }
  if ((kind === 'spell' || kind === 'listenSpell') && !hasSpace(word.english)) {
    const letters = word.english.toLowerCase().split('');
    return {
      ...graded, kind: 'build', joiner: '', tiles: scramble(letters, ''),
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

function wordSteps(cards: Card[], age: AgeGroup): Step[] {
  const run = (kinds: WordExercise[], list: Card[], choices: number) => list.map((card, i) => wordStep(kinds[i % kinds.length], card, choices));
  if (age === '6-8') {
    const [first, second] = [cards.slice(0, 2), cards.slice(2)];
    return [
      ...first.map(intro), ...run(['picture'], shuffle(first), 3),
      ...second.map(intro), ...run(['picture'], shuffle(second), 3),
      ...run(['listenPicture'], shuffle(cards), 3),
      pairStep(cards),
      ...run(['nameIt', 'listenWord'], shuffle(cards), 3),
    ];
  }
  const [first, second] = [cards.slice(0, 4), cards.slice(4)];
  return [
    ...first.map(intro), ...run(['picture', 'listenWord', 'toUzbek', 'listenPicture'], shuffle(first), 4),
    ...second.map(intro), ...run(['listenPicture', 'nameIt', 'listenWord', 'toEnglish'], shuffle(second), 4),
    pairStep(shuffle(cards).slice(0, 5)),
    ...run(['spell', 'listenSpell'], shuffle(cards).slice(0, 4), 4),
  ];
}

const phraseWords = (text: string) => text.replace(/[.,!?]/g, '').split(' ');

function buildPhrase(key: string, phrase: Phrase, listen: boolean): Step {
  return {
    kind: 'build', key, joiner: ' ', solution: phrase.en, say: phrase.en,
    tiles: scramble(phraseWords(phrase.en), ' '),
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

/** One question of the level check: `g-was:1` is a sentence with a gap, `animals:Dog` a picture to name. */
export function levelStep(key: string): Step {
  const [id, item] = key.split(':');
  const lesson = getPhraseLesson(id);
  if (lesson) return fillPhrase(key, lesson.items[Number(item)]);
  return wordStep('nameIt', toCard({ lessonId: id, word: getLesson(id)!.words.find((word) => word.english === item)! }), 4);
}

function phraseSteps(id: string, age: AgeGroup): Step[] {
  const lesson = getPhraseLesson(id)!;
  const keyed = lesson.items.map((phrase, index) => ({ phrase, key: `${id}:${index}` }));
  const meaning = ({ phrase, key }: typeof keyed[number]): Step => ({
    kind: 'choice', layout: 'text', key, title: t('Gap nimani bildiradi?'), solution: t(phrase.uz), say: phrase.en, answer: phrase.uz,
    prompt: { text: phrase.en, say: phrase.en },
    options: shuffle([phrase.uz, ...shuffle(lesson.items.filter((item) => item !== phrase)).slice(0, 2).map((item) => item.uz)]).map((uz) => ({ id: uz, label: t(uz) })),
  });
  return [
    { kind: 'tip', title: t(lesson.title), pattern: t(lesson.pattern), text: t(lesson.tip), examples: lesson.items.slice(0, 2) },
    ...shuffle(keyed).slice(0, 3).map(meaning),
    ...shuffle(keyed).map(({ phrase, key }) => fillPhrase(key, phrase)),
    ...shuffle(keyed).map(({ phrase, key }, index) => buildPhrase(key, phrase, age !== '6-8' && index % 2 === 1)),
  ];
}

/** The names of days and months, and the Earth, keep their capital letter inside a sentence. */
const proper = new Set(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'January', 'March', 'September', 'December', 'Earth']);

/** The words of a topic inside whole sentences. `part` takes one half of them, for the youngest. */
function sentenceCards(lessonId: string, part?: string) {
  const lesson = getLesson(lessonId);
  if (!lesson) return [];
  const all = lesson.words.map((word, index) => ({ card: toCard({ lessonId, word }), key: `say:${lessonId}:${index}`, sentence: sentences[lessonId][index] }));
  return part ? all.slice((Number(part) - 1) * 4, Number(part) * 4) : all;
}
type SentenceCard = ReturnType<typeof sentenceCards>[number];

/** The gap is filled with a word of the same topic; the translation under the sentence tells which one. */
function fillSentence({ card, key, sentence }: SentenceCard, choices: number): Step {
  const first = sentence.en.startsWith(sentence.gap);
  const written = (word: string) => (first || proper.has(word) ? word : word.toLowerCase());
  return fillPhrase(key, { ...sentence, wrong: others(card, choices - 1).map((word) => written(word.english)) });
}

function hearSentence({ card, key, sentence }: SentenceCard): Step {
  return {
    kind: 'choice', layout: 'picture', key, title: t('Gapni eshit va rasmni top'), say: sentence.en, answer: card.word.english,
    solution: `${sentence.en} ${t(sentence.uz)}`, prompt: { text: sentence.en, say: sentence.en, hideText: true },
    options: shuffle([card.word, ...others(card, 2)]).map((word) => ({ id: word.english, label: t(word.uzbek), imageKey: picture(card, word) })),
  };
}

function sentenceSteps(cards: SentenceCard[], title: string, age: AgeGroup): Step[] {
  const read = (list: SentenceCard[]): Step => ({
    kind: 'read', title, lines: list.map(({ card, sentence }) => ({ english: sentence.en, uzbek: sentence.uz, imageKey: picture(card) })),
  });
  const build = (list: SentenceCard[]) => shuffle(list).map(({ key, sentence }, index) => buildPhrase(key, { ...sentence, wrong: [] }, age !== '6-8' && index % 2 === 1));
  if (age === '6-8') return [read(cards), ...shuffle(cards).map(hearSentence), ...shuffle(cards).map((item) => fillSentence(item, 3)), ...build(cards).slice(0, 3)];
  const [first, second] = [cards.slice(0, 4), cards.slice(4)];
  return [
    read(first), ...shuffle(first).map((item) => fillSentence(item, 4)),
    read(second), ...shuffle(second).map((item) => fillSentence(item, 4)),
    ...build(cards).slice(0, 5),
  ];
}

/** The lesson at the end of a unit: a bit of every topic, sentence and rule in it. */
function checkSteps(unitId: string, age: AgeGroup): Step[] {
  const unit = curriculum[age].find((item) => item.id === unitId);
  if (!unit) return [];
  const topics = [...new Set(unit.nodes.filter((node) => node.kind === 'words').map((node) => node.id.split('~')[0]))];
  const choices = age === '6-8' ? 3 : 4;
  // Taken in turns, so that every topic of the unit appears.
  const deal = <T,>(lists: T[][], count: number) => {
    const mixed = lists.map((list) => shuffle(list));
    return Array.from({ length: count }, (_, i) => mixed[i % mixed.length][Math.floor(i / mixed.length)]).filter(Boolean);
  };
  const cards = deal(topics.map((lessonId) => getLesson(lessonId)!.words.map((word) => toCard({ lessonId, word }))), age === '6-8' ? 6 : 8);
  const rules = unit.nodes.filter((node) => node.kind === 'phrases').map((node) => getPhraseLesson(node.id)!.items.map((phrase, index) => ({ phrase, key: `${node.id}:${index}` })));
  const lines = deal(topics.map((lessonId) => sentenceCards(lessonId)), age === '6-8' ? 5 : 6);
  const kinds = reviewOrder[age];
  return [
    ...cards.map((card, index) => wordStep(kinds[index % kinds.length], card, choices)),
    ...(rules.length ? shuffle(deal(rules, 4)).map(({ key, phrase }) => fillPhrase(key, phrase)) : []),
    ...lines.slice(0, 3).map((item) => fillSentence(item, choices)),
    ...lines.slice(3).map(({ key, sentence }) => buildPhrase(key, { ...sentence, wrong: [] }, false)),
  ];
}

const letterOption = (letter: string) => ({ id: letter, label: `${letter}${letter.toLowerCase()}` });

/** Three letters at a time: see and hear them, find them by ear, then by their word and by their small form. */
function letterSteps(group: Letter[]): Step[] {
  const rest = (letter: string) => shuffle(alphabet).map((item) => item.letter).filter((other) => other !== letter);
  const hear = ({ letter, word, uzbek }: Letter): Step => ({
    kind: 'choice', layout: 'letter', key: `letter:${letter}`, title: t('Harfni eshit va top'), say: letter, answer: letter,
    solution: `${letter}${letter.toLowerCase()}: ${word}, ${t(uzbek)}`, prompt: { text: letter, say: letter, hideText: true },
    options: shuffle([letter, ...rest(letter).filter((other) => !soundsLike(letter, other)).slice(0, 2)]).map(letterOption),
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
    ...first.map(intro), ...shuffle(first).map(hear), ...second.map(intro), ...shuffle(second).map(hear),
    // X stands at the end of its word, and two words have no picture in the lessons.
    ...shuffle(group.filter(({ letter, imageKey }) => imageKey && letter !== 'X')).slice(0, 3).map(starts),
    ...shuffle(group).slice(0, 4).map(small),
  ];
}

const uniqueKeys = (steps: Step[]) => [...new Set(steps.flatMap((step) => ('key' in step ? [step.key] : [])))];

export const gameList: Record<AgeGroup, { id: string; title: string; detail: string; coverKey: string }[]> = {
  '6-8': [
    { id: 'voice', title: 'Ovozimni eshitaman', detail: 'So‘zni ayt, yozib ol va eshit', coverKey: 'music:Microphone' },
    { id: 'letters', title: 'Harflar o‘yini', detail: 'Harfni eshit va top', coverKey: 'school:Pencil' },
    { id: 'pairs', title: 'Juftini top', detail: 'So‘zni tarjimasi bilan bog‘la', coverKey: 'shapes:Heart' },
    { id: 'listen', title: 'Mushukchaga yordam ber', detail: 'Tingla va kerakli rasmni tanla', coverKey: 'music:Headphones' },
    { id: 'memory', title: 'Nima yo‘qoldi?', detail: 'Yashirilgan rasmni eslab top', coverKey: 'things:Ball' },
    { id: 'chat', title: 'Mushukcha bilan suhbat', detail: 'Savolga mos javob ber', coverKey: 'animals:Cat' },
  ],
  '9-12': [
    { id: 'voice', title: 'Ovozimni eshitaman', detail: 'So‘zni ayt, yozib ol va eshit', coverKey: 'music:Microphone' },
    { id: 'pairs', title: 'Juftini top', detail: 'So‘zni tarjimasi bilan bog‘la', coverKey: 'shapes:Heart' },
    { id: 'sentence', title: 'Gap tuzish', detail: 'So‘zlarni tartib bilan joylashtir', coverKey: 'actions:Write' },
    { id: 'listen', title: 'Topag‘on', detail: 'Ta’rifni tingla va rasmini top', coverKey: 'music:Headphones' },
    { id: 'memory', title: 'Nima yo‘qoldi?', detail: 'Yashirilgan rasmni eslab top', coverKey: 'things:Ball' },
    { id: 'chat', title: 'Savol-javob', detail: 'Suhbatga mos javobni tanla', coverKey: 'greetings:Hello' },
  ],
};

/** All words on the age path; topics split in two halves are counted once. */
export function pathWords(age: AgeGroup): ReviewCard[] {
  const ids = new Set(pathNodes(age).filter((node) => node.kind === 'words').map((node) => node.id.split('~')[0]));
  return lessons.filter((lesson) => ids.has(lesson.id)).flatMap((lesson) => lesson.words.map((word) => ({ lessonId: lesson.id, word })));
}

function gameSteps(id: string, age: AgeGroup): Step[] {
  const cards = shuffle(pathWords(age)).map(toCard);
  const illustrated = cards.filter((card) => picture(card));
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
      const size = age === '6-8' ? 4 : 5;
      return [0, 1, 2].map((round) => pairStep(cards.slice(round * size, (round + 1) * size)));
    }
    case 'listen':
      return shuffle(pictureRounds[age]).slice(0, 5).map((round) => {
        const word = getLesson(round.lessonId)!.words.find((item) => item.english === round.answer)!;
        const card = toCard({ lessonId: round.lessonId, word });
        return {
          kind: 'choice', layout: 'picture', key: card.key, title: t('Tingla va rasmni tanla'), say: word.english, answer: word.english,
          solution: `${word.english}: ${t(round.uz)}`, prompt: { text: round.say, say: round.say, hideText: age === '6-8' },
          options: shuffle([word, ...others(card, age === '6-8' ? 2 : 3)]).map((item) => ({ id: item.english, label: t(item.uzbek), imageKey: picture(card, item) })),
        };
      });
    case 'memory':
      return illustrated.slice(0, 5).map((card) => {
        const shown = shuffle([card.word, ...others(card, age === '6-8' ? 2 : 3)]);
        return {
          kind: 'choice', layout: 'text', key: card.key, title: t('Qaysi rasm yo‘qoldi?'), say: card.word.english, answer: card.word.english,
          solution: `${card.word.english}: ${t(card.word.uzbek)}`, prompt: { memory: shown.map((word) => wordKey(card.lessonId, word.english)) },
          options: shuffle(shown).map((word) => ({ id: word.english, label: word.english })),
        };
      });
    case 'chat':
      return shuffle(chats[age]).slice(0, 4).map((item) => ({
        kind: 'choice', layout: 'text', key: item.say, title: t('Mushukchaga javob ber'), say: item.answer, solution: item.answer, answer: item.answer,
        prompt: { text: item.say, say: item.say }, options: shuffle([item.answer, ...item.wrong]).map((label) => ({ id: label, label })),
      }));
    case 'sentence': {
      const ids = new Set(pathNodes(age).filter((node) => node.kind === 'phrases').map((node) => node.id));
      return shuffle(phraseLessons.filter((lesson) => ids.has(lesson.id)).flatMap((lesson) => lesson.items)).slice(0, 6)
        .map((phrase) => buildPhrase(phrase.en, phrase, false));
    }
    case 'voice':
      return cards.slice(0, 4).map((card) => ({ kind: 'voice', word: card.word, imageKey: wordKey(card.lessonId, card.word.english) }));
    default:
      return [];
  }
}

type Memory = { progress: Record<string, number>; difficult: string[]; schedule: ReviewSchedule };

const reviewOrder: Record<AgeGroup, WordExercise[]> = {
  '6-8': ['picture', 'nameIt', 'listenPicture', 'toEnglish'],
  '9-12': ['toEnglish', 'spell', 'listenWord', 'nameIt'],
};

/** Turns an address such as `colors~1`, `g-can`, `story-park`, `game-pairs` or `review` into a playable session. */
export function buildSession(id: string, age: AgeGroup, memory: Memory): Session | null {
  if (id === 'review' || id === 'mistakes') {
    const cards = (id === 'review'
      ? getReviewCards(memory.progress, memory.difficult, memory.schedule, 10)
      : getMistakeCards(memory.difficult, 10)).map(toCard);
    const kinds = reviewOrder[age];
    return {
      id, kind: 'review', title: id === 'review' ? t('Takrorlash') : t('Xatolar ustida ishlash'), keys: cards.map((card) => card.key),
      steps: cards.map((card, index) => wordStep(kinds[index % kinds.length], card, age === '6-8' ? 3 : 4)),
    };
  }
  if (id.startsWith('game-')) {
    const game = gameList[age].find((item) => `game-${item.id}` === id);
    return game ? { id, kind: 'game', title: t(game.title), keys: [], steps: gameSteps(game.id, age) } : null;
  }
  if (id.startsWith('story-')) {
    const story = stories.find((item) => `story-${item.id}` === id);
    if (!story) return null;
    return {
      id, kind: 'story', title: t(story.title), keys: story.questions.map((_, index) => `${id}:${index}`),
      steps: [
        { kind: 'read', title: t(story.title), lines: story.lines },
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
        { kind: 'read', title: t(talk.title), lines: talk.lines },
        {
          kind: 'choice', layout: 'text', key: `${id}:answer`, title: t(talk.prompt), prompt: { lines: talk.lines }, answer: talk.answer,
          say: talk.answer, solution: talk.answer,
          // The translation would give the answer away to older learners.
          options: shuffle(talk.choices).map((item) => ({ id: item.english, label: item.english, detail: age === '6-8' ? t(item.uzbek) : undefined })),
        },
        buildPhrase(`${id}:build`, { en: line.english, uz: line.uzbek, gap: '', wrong: [] }, age !== '6-8'),
      ],
    };
  }
  if (getPhraseLesson(id)) {
    const lesson = getPhraseLesson(id)!;
    return { id, kind: 'phrases', title: t(lesson.title), steps: phraseSteps(id, age), keys: lesson.items.map((_, index) => `${id}:${index}`) };
  }
  if (id.startsWith('abc-')) {
    const group = letterGroup(id);
    if (!group.length) return null;
    return { id, kind: 'letters', title: t('{list} harflari', { list: letterRange(group) }), steps: letterSteps(group), keys: group.map((item) => `letter:${item.letter}`) };
  }
  if (id.startsWith('check-')) {
    const steps = checkSteps(id.slice('check-'.length), age);
    return steps.length ? { id, kind: 'phrases', title: t('Bo‘lim yakuni'), steps, keys: uniqueKeys(steps) } : null;
  }
  const said = id.match(/^say([12]?)-(.+)$/);
  if (said) {
    const cards = sentenceCards(said[2], said[1]);
    if (!cards.length) return null;
    const title = t('{title}: gaplar', { title: t(getLesson(said[2])!.title) });
    return { id, kind: 'phrases', title, steps: sentenceSteps(cards, title, said[1] ? '6-8' : '9-12'), keys: cards.map((item) => item.key) };
  }
  const [lessonId, part] = id.split('~');
  const lesson = getLesson(lessonId);
  if (!lesson || (part && part !== '1' && part !== '2')) return null;
  const chosen = part ? lesson.words.slice((Number(part) - 1) * 4, Number(part) * 4) : lesson.words;
  const cards = chosen.map((word) => toCard({ lessonId, word }));
  // A whole topic opened on the 6-8 path would be too long, so the exercises of the next group are used.
  return { id, kind: 'words', title: t(lesson.title), keys: cards.map((card) => card.key), steps: wordSteps(cards, part ? '6-8' : '9-12') };
}
