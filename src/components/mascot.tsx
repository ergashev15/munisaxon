import { Image, View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';
import { theme } from '@/theme';

export function Mascot({ size = 210 }: { size?: number }) {
  const reducedMotion = useReducedMotion();
  return <Animated.View style={{
    width: size, height: size,
    animationName: reducedMotion ? 'none' : {
      '0%': { transform: [{ translateY: 0 }, { rotate: '-2deg' }] },
      '50%': { transform: [{ translateY: -7 }, { rotate: '2deg' }] },
      '100%': { transform: [{ translateY: 0 }, { rotate: '-2deg' }] },
    },
    animationDuration: '2800ms',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-in-out',
  }}>
    <Image
      source={require('../../assets/images/kitten-mascot.png')}
      accessibilityLabel="Jajji English mushukchasi"
      resizeMode="contain"
      style={{ width: size, height: size }}
    />
  </Animated.View>;
}

export function PawMark({ size = 47, color = theme.accent }: { size?: number; color?: string }) {
  const dot = size * 0.23;
  return <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ width: size, height: size }}>
    <View style={{ position: 'absolute', width: size * 0.54, height: size * 0.5, borderRadius: size * 0.28, backgroundColor: color, left: size * 0.23, bottom: 0 }} />
    <View style={{ position: 'absolute', width: dot, height: dot * 1.15, borderRadius: dot, backgroundColor: color, left: 0, top: size * 0.22, transform: [{ rotate: '-25deg' }] }} />
    <View style={{ position: 'absolute', width: dot, height: dot * 1.15, borderRadius: dot, backgroundColor: color, left: size * 0.2, top: 0, transform: [{ rotate: '-10deg' }] }} />
    <View style={{ position: 'absolute', width: dot, height: dot * 1.15, borderRadius: dot, backgroundColor: color, right: size * 0.2, top: 0, transform: [{ rotate: '10deg' }] }} />
    <View style={{ position: 'absolute', width: dot, height: dot * 1.15, borderRadius: dot, backgroundColor: color, right: 0, top: size * 0.22, transform: [{ rotate: '25deg' }] }} />
  </View>;
}
