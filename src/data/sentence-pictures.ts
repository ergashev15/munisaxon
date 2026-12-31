import { wordImages } from './word-images';

/**
 * The picture beside a sentence. A scene drawn for the sentence comes first (`scene:<topic>:<place>`), then the picture of its word.
 * Where the word's own picture would say something else than the sentence, another one stands here, or none: a blue car beside "a red car" teaches the wrong thing.
 */
const instead: Record<string, string | null> = {
  'more:4': 'weather:Snowy', 'more:5': 'animals:Bear', 'more:6': 'animals:Elephant', 'more:7': 'nature:Star',
  'things:3': null, 'family:4': null, 'family:7': null, 'body:4': null, 'body:7': null, 'nature:7': null,
  'feelings:4': null, 'feelings:5': null, 'space:0': null, 'actions:1': null, 'hobbies:1': null, 'hobbies:3': null, 'hobbies:5': null, 'hobbies:6': null,
  'shapes:0': 'things:Ball', 'shapes:3': 'home:Door', 'shapes:4': 'food:Egg', 'shapes:5': 'toys:Kite',
  'opposites:0': 'animals:Elephant', 'opposites:1': null, 'opposites:2': 'things:Car', 'opposites:3': 'sea:Turtle',
  'people:1': null, 'people:5': 'family:Grandmother',
  'cooking:0': null, 'cooking:1': null, 'cooking:3': null, 'cooking:5': null, 'city:4': null,
};

export function sentencePicture(lessonId: string, index: number, wordPicture?: string): string | undefined {
  const scene = `scene:${lessonId}:${index}`;
  if (wordImages[scene]) return scene;
  const other = instead[`${lessonId}:${index}`];
  return other === undefined ? wordPicture : other ?? undefined;
}
