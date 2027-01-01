import type { ReactNode } from 'react';
import Animated, { cubicBezier, useReducedMotion, type CSSAnimationKeyframes } from 'react-native-reanimated';
import { easeOut } from '@/theme';

const pop: CSSAnimationKeyframes = { from: { opacity: 0, transform: [{ scale: 0.94 }] }, to: { opacity: 1, transform: [{ scale: 1 }] } };

/** Short entrance for something that has just been revealed. */
export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reducedMotion = useReducedMotion();
  return <Animated.View style={{
    animationName: reducedMotion ? 'none' : pop, animationDuration: 220, animationDelay: delay, animationFillMode: 'both',
    animationTimingFunction: cubicBezier(...easeOut),
  }}>{children}</Animated.View>;
}
