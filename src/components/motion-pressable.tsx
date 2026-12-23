import { useState } from 'react';
import { Pressable, type PressableProps } from 'react-native';
import Animated, { cubicBezier, useReducedMotion } from 'react-native-reanimated';

type Props = PressableProps & { flex?: number };

export function MotionPressable({ children, disabled, flex, onPressIn, onPressOut, ...props }: Props) {
  const [pressed, setPressed] = useState(false);
  const reducedMotion = useReducedMotion();

  return <Animated.View style={{
    flex,
    transform: [{ scale: pressed && !reducedMotion ? 0.97 : 1 }],
    transitionProperty: 'transform',
    transitionDuration: reducedMotion ? '0ms' : '120ms',
    transitionTimingFunction: cubicBezier(0.23, 1, 0.32, 1),
  }}>
    <Pressable
      {...props}
      disabled={disabled}
      pressRetentionOffset={16}
      onPressIn={(event) => { setPressed(true); onPressIn?.(event); }}
      onPressOut={(event) => { setPressed(false); onPressOut?.(event); }}
    >{children}</Pressable>
  </Animated.View>;
}
