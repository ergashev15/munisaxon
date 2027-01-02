import { Image } from 'expo-image';
import { useState, type ReactNode } from 'react';
import { View, type ImageStyle } from 'react-native';
import Animated, { useReducedMotion, type CSSAnimationKeyframes } from 'react-native-reanimated';
import { Mascot } from '@/components/mascot';

const sigh: CSSAnimationKeyframes<ImageStyle> = { '0%': { transform: [{ scaleY: 1 }] }, '50%': { transform: [{ scaleY: 0.965 }] }, '100%': { transform: [{ scaleY: 1 }] } };
const moods = {
  correct: require('../../assets/images/kitten/correct.webp') as number,
  incorrect: require('../../assets/images/kitten/incorrect.webp') as number,
  finished: require('../../assets/images/kitten/lesson_complete.webp') as number,
  cheer: require('../../assets/images/kitten/encouragement.webp') as number,
  sleepy: require('../../assets/images/kitten/sleepy.webp') as number,
  reading: require('../../assets/images/kitten/reading.webp') as number,
  idle: require('../../assets/images/kitten/idle.webp') as number,
  asking: require('../../assets/images/kitten/speaking.webp') as number,
  listening: require('../../assets/images/kitten/listening.webp') as number,
  star: require('../../assets/images/kitten/reward_star.webp') as number,
  welcome: require('../../assets/images/kitten/welcome.webp') as number,
  streak: require('../../assets/images/kitten/streak.webp') as number,
  levelUp: require('../../assets/images/kitten/level_up.webp') as number,
};

/** The kitten with drooping ears, breathing slowly while it waits. */
export function SadKitten({ height }: { height: number }) {
  const reducedMotion = useReducedMotion();
  return <Animated.Image source={require('../../assets/images/kitten/sad.png') as number} accessible={false} resizeMode="contain" style={{
    width: height * 279 / 296, height, transformOrigin: '50% 100%', animationName: reducedMotion ? 'none' : sigh, animationDuration: 3000,
    animationIterationCount: 'infinite', animationTimingFunction: 'ease-in-out',
  }} />;
}

/** The kitten acting out a moment. `height` is the sitting kitten; stars, hearts and jumps reach over its box. */
export function Kitten({ mood, height }: { mood: keyof typeof moods; height: number }) {
  // Every drawing is 384 wide and high; the sitting kitten fills x 92-315 and y 107-376 of it.
  const scale = height / 269;
  if (useReducedMotion()) return <Mascot size={height} />;
  return (
    <View style={{ width: 223 * scale, height, pointerEvents: 'none' }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Image source={moods[mood]} contentFit="contain" style={{ position: 'absolute', left: -92 * scale, top: -107 * scale, width: 384 * scale, height: 384 * scale }} />
    </View>
  );
}

/** A drawing on a 384-square with the kitten standing near its lower edge, such as eating or having a bath. `size` is the side of the square. */
export function KittenScene({ source, size }: { source: number; size: number }) {
  const still = useReducedMotion();
  return <Image source={source} autoplay={!still} contentFit="contain" accessible={false} style={{ width: size, height: size, marginBottom: -size * 0.1, pointerEvents: 'none' }} />;
}

const clips = {
  left: require('../../assets/images/cat/walk_left.webp') as number,
  right: require('../../assets/images/cat/walk_right.webp') as number,
  jump: require('../../assets/images/cat/jump.webp') as number,
  stretch: require('../../assets/images/cat/stretch.webp') as number,
  sleep: require('../../assets/images/cat/sleep_curl.webp') as number,
};
export type Clip = keyof typeof clips;
/** The kitten in motion, with its feet on the lower edge. `height` is the sitting kitten. The `children` stand there until the clip is loaded, and in place of it when motion is reduced. */
export function KittenClip({ clip, height, children }: { clip: Clip; height: number; children: ReactNode }) {
  const still = useReducedMotion();
  const [loaded, setLoaded] = useState(false);
  if (still) return children;
  // The sitting kitten takes 245 of the 340 lines of the drawing.
  const side = height * 340 / 245;
  return (
    <View style={{ width: side, height: side, alignItems: 'center', justifyContent: 'flex-end', pointerEvents: 'none' }}>
      {!loaded && children}
      <Image source={clips[clip]} onLoad={() => setLoaded(true)} contentFit="contain" accessible={false} style={{ position: 'absolute', left: 0, bottom: 0, width: side, height: side, opacity: loaded ? 1 : 0 }} />
    </View>
  );
}

/** The kitten as big as it has grown, breathing slowly. `size` is the side of its square picture. */
export function GrownKitten({ image, size }: { image: number; size: number }) {
  const reducedMotion = useReducedMotion();
  return <Animated.Image source={image} accessible={false} resizeMode="contain" style={{
    width: size, height: size, marginBottom: -size * 0.07, transformOrigin: '50% 93%', animationName: reducedMotion ? 'none' : sigh, animationDuration: 3000,
    animationIterationCount: 'infinite', animationTimingFunction: 'ease-in-out',
  }} />;
}
