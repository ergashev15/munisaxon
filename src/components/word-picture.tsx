import { Image } from 'react-native';
import Animated, { useReducedMotion, type CSSAnimationKeyframes } from 'react-native-reanimated';
import { wordImages } from '@/data/word-images';

type Move = { frames: CSSAnimationKeyframes; duration: number; origin?: string };
type Frame = [x: number, y: number, turn: number, wide: number, tall: number];

const at = ([x, y, turn, wide, tall]: Frame) => ({
  transform: [{ translateX: `${x}%` }, { translateY: `${y}%` }, { rotate: `${turn}deg` }, { scaleX: wide }, { scaleY: tall }],
});
const rest: Frame = [0, 0, 0, 1, 1];
const move = (frames: Record<string, Frame>, duration: number, origin?: string): Move => ({
  duration, origin, frames: Object.fromEntries(Object.entries({ '0%': rest, '100%': rest, ...frames }).map(([key, frame]) => [key, at(frame)])) as CSSAnimationKeyframes,
});

const moves = {
  hop: move({ '55%': rest, '64%': [0, 0, 0, 1.05, 0.93], '76%': [0, -8, 0, 0.97, 1.04], '88%': [0, 0, 0, 1.04, 0.95] }, 2600, '50% 100%'),
  bounce: move({ '10%': [0, 0, 0, 1.08, 0.9], '50%': [0, -12, 0, 0.98, 1.03], '90%': [0, 0, 0, 1.08, 0.9] }, 1100, '50% 100%'),
  sway: move({ '25%': [0, 0, -3, 1, 1], '75%': [0, 0, 3, 1, 1] }, 3400, '50% 100%'),
  hang: move({ '25%': [0, 0, 4, 1, 1], '75%': [0, 0, -4, 1, 1] }, 3000, '50% 0%'),
  drive: move({ '25%': [-4, -1, 0, 1, 1], '50%': [0, 0, 0, 1, 1], '60%': [2, -1.5, 0, 1, 1], '75%': [4, 0, 0, 1, 1] }, 2400),
  drift: move({ '25%': [1.5, -4, 1.5, 1, 1], '50%': [0, -6, 0, 1, 1], '75%': [-1.5, -3, -1.5, 1, 1] }, 4200),
  swim: move({ '25%': [-3, -2, -3, 1, 1], '50%': [0, 1, 0, 1, 1], '75%': [3, -2, 3, 1, 1] }, 3200),
  flutter: move({ '15%': [0, -3, 0, 0.86, 1], '30%': [1, -5, 2, 1, 1], '45%': [1, -5, 2, 0.86, 1], '60%': [0, -2, 0, 1, 1] }, 1700),
  breathe: move({ '50%': [0, 0, 0, 1.035, 1.05] }, 2800, '50% 100%'),
  ring: move({ '60%': rest, '67%': [0, 0, -5, 1, 1], '74%': [0, 0, 5, 1, 1], '81%': [0, 0, -3, 1, 1], '88%': [0, 0, 2, 1, 1] }, 2800, '50% 80%'),
  blink: move({ '86%': rest, '92%': [0, 0, 0, 1, 0.35] }, 3200),
  shake: move({ '50%': rest, '56%': [-2.5, 0, 0, 1, 1], '62%': [2.5, 0, 0, 1, 1], '68%': [-2.5, 0, 0, 1, 1], '74%': [2.5, 0, 0, 1, 1] }, 2200),
};

type MoveName = keyof typeof moves;

/** Each thing moves the way it does in life; a topic sets the usual move and single words may differ. */
const topicMoves: Record<string, MoveName> = {
  colors: 'drift', animals: 'hop', numbers: 'breathe', things: 'ring', fruits: 'hang', food: 'breathe', family: 'sway', body: 'ring',
  clothes: 'hang', weather: 'breathe', greetings: 'sway', school: 'ring', transport: 'drive', nature: 'sway', feelings: 'hop',
  shapes: 'bounce', home: 'ring', farm: 'hop', insects: 'flutter', jobs: 'sway', sports: 'hop', music: 'ring', space: 'drift',
  actions: 'hop', places: 'breathe', vegetables: 'sway', sea: 'swim', hobbies: 'sway', opposites: 'breathe', days: 'ring',
  toys: 'hop', furniture: 'breathe', bathroom: 'breathe',
  wild: 'sway', people: 'breathe', routine: 'breathe', health: 'breathe', tidy: 'hop',
};
const wordMoves: Record<string, MoveName> = {
  'animals:Bird': 'flutter', 'animals:Fish': 'swim', 'animals:Elephant': 'sway', 'things:Ball': 'bounce', 'things:Car': 'drive',
  'things:House': 'breathe', 'body:Eye': 'blink', 'transport:Plane': 'drift', 'transport:Boat': 'swim', 'nature:Star': 'breathe',
  'nature:Sun': 'breathe', 'nature:Moon': 'drift', 'nature:Mountain': 'breathe', 'nature:River': 'swim', 'feelings:Sad': 'sway',
  'feelings:Angry': 'shake', 'feelings:Scared': 'shake', 'feelings:Sleepy': 'breathe', 'feelings:Tired': 'breathe',
  'weather:Cold': 'shake', 'weather:Windy': 'swim', 'space:Rocket': 'bounce', 'space:Satellite': 'swim', 'actions:Walk': 'drive',
  'actions:Read': 'sway', 'actions:Write': 'sway', 'actions:Eat': 'sway', 'actions:Drink': 'sway', 'actions:Sleep': 'breathe',
  'sports:Swimming': 'swim', 'sports:Cycling': 'drive', 'sports:Skating': 'swim', 'hobbies:Swimming': 'swim', 'hobbies:Cycling': 'drive',
  'insects:Caterpillar': 'swim', 'insects:Ant': 'drive', 'insects:Grasshopper': 'hop', 'opposites:Fast': 'drive', 'opposites:Slow': 'swim',
  'home:Kitchen': 'breathe', 'home:Bed': 'breathe', 'home:Sofa': 'breathe',
  'toys:Kite': 'drift', 'toys:Toy train': 'drive', 'toys:Rubber duck': 'swim', 'toys:Bubbles': 'drift', 'furniture:Picture': 'hang', 'furniture:Curtains': 'hang',
  'bathroom:Brush': 'ring', 'bathroom:Sponge': 'ring',
  'wild:Snake': 'swim', 'wild:Monkey': 'hop', 'health:Plaster': 'sway', 'health:Medicine': 'sway', 'tidy:Balloon': 'drift', 'tidy:Toothbrush': 'ring', 'tidy:Toilet': 'breathe',
};

function delayFor(key: string) {
  let sum = 0;
  for (let i = 0; i < key.length; i++) sum += key.charCodeAt(i);
  return -(sum * 137) % 2600;
}

/** A drawing made for one sentence: a whole scene, so it does not move. */
export const isScene = (key: string) => /^where:|:(\d+|cover)$/.test(key);

/** Height of a picture for a width of one. The web gives the measures with the picture itself. */
function tallness(source: number | { width?: number; height?: number }) {
  const { width, height } = (typeof source === 'number' ? Image.resolveAssetSource(source) : source) ?? {};
  return width && height ? height / width : 1;
}

/** A word illustration. `still` keeps it from moving, for long lists and small covers. `tinted` lets a coloured card show through the white paper of the drawing. */
export function WordPicture({ imageKey, size, label, still = false, tinted = false, opacity = 1 }: { imageKey: string; size: number; label?: string; still?: boolean; tinted?: boolean; opacity?: number }) {
  const reducedMotion = useReducedMotion();
  // On the outermost view: a moving view would keep the blending inside itself.
  const paper = tinted ? { mixBlendMode: 'multiply', opacity } as const : { opacity };
  const quiet = still || reducedMotion || isScene(imageKey);
  const height = size >= 200 && isScene(imageKey) ? size * tallness(wordImages[imageKey]) : size;
  const image = <Image source={wordImages[imageKey]} accessible={!!label} accessibilityLabel={label} resizeMode="contain"
    style={{ width: size, height, borderRadius: size * 0.1, ...(quiet && paper) }} />;
  if (quiet) return image;
  const { frames, duration, origin } = moves[wordMoves[imageKey] ?? topicMoves[imageKey.split(':')[0]] ?? 'breathe'];
  return (
    <Animated.View style={{
      ...paper, width: size, height: size, transformOrigin: origin ?? '50% 50%',
      animationName: frames, animationDuration: duration, animationDelay: delayFor(imageKey),
      animationIterationCount: 'infinite', animationTimingFunction: 'ease-in-out',
    }}>{image}</Animated.View>
  );
}
