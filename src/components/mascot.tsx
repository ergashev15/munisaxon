import { View } from 'react-native';
import Animated, { useReducedMotion, type CSSAnimationKeyframes } from 'react-native-reanimated';

const layers = {
  tail: require('../../assets/images/mascot/tail.png') as number,
  body: require('../../assets/images/mascot/body.png') as number,
  head: require('../../assets/images/mascot/head.png') as number,
  blink: require('../../assets/images/mascot/blink.png') as number,
  happy: require('../../assets/images/mascot/happy.png') as number,
};

const turn = (value: string) => ({ transform: [{ rotate: value }] });
const wag: CSSAnimationKeyframes = { '0%': turn('0deg'), '50%': turn('-9deg'), '100%': turn('0deg') };
const nod: CSSAnimationKeyframes = { '0%': turn('-1.6deg'), '50%': turn('1.6deg'), '100%': turn('-1.6deg') };
const blink: CSSAnimationKeyframes = { '0%': { opacity: 0 }, '93%': { opacity: 0 }, '94%': { opacity: 1 }, '97%': { opacity: 1 }, '98%': { opacity: 0 }, '100%': { opacity: 0 } };
const breathe: CSSAnimationKeyframes = { '0%': { transform: [{ scaleY: 1 }] }, '50%': { transform: [{ scaleY: 1.018 }] }, '100%': { transform: [{ scaleY: 1 }] } };
const jump: CSSAnimationKeyframes = {
  '0%': { transform: [{ translateY: '0%' }, { scaleY: 1 }] }, '20%': { transform: [{ translateY: '0%' }, { scaleY: 0.92 }] },
  '50%': { transform: [{ translateY: '-12%' }, { scaleY: 1.03 }] }, '80%': { transform: [{ translateY: '0%' }, { scaleY: 0.94 }] },
  '100%': { transform: [{ translateY: '0%' }, { scaleY: 1 }] },
};

/** The kitten, drawn in layers: it wags its tail, tilts its head and blinks. When happy it jumps three times. */
export function Mascot({ size = 180, happy = false }: { size?: number; happy?: boolean }) {
  const reducedMotion = useReducedMotion();
  const box = { width: size, height: size * 585 / 640 };
  const layer = { position: 'absolute', ...box } as const;
  const loop = (frames: CSSAnimationKeyframes, duration: number) => ({
    animationName: reducedMotion ? 'none' as const : frames, animationDuration: duration,
    animationIterationCount: 'infinite' as const, animationTimingFunction: 'ease-in-out' as const,
  });
  return (
    <Animated.View accessible accessibilityRole="image" accessibilityLabel="Jajji English mushukchasi" style={{
      ...box, transformOrigin: '50% 90%', animationName: happy && !reducedMotion ? jump : 'none',
      animationDuration: 620, animationIterationCount: 3, animationTimingFunction: 'ease-in-out',
    }}>
      <Animated.View style={{ ...layer, transformOrigin: '50% 90%', ...loop(breathe, 3200) }}>
        <Animated.Image source={layers.tail} style={{ ...layer, transformOrigin: '66% 86%', ...loop(wag, happy ? 520 : 1500) }} />
        <Animated.Image source={layers.body} style={layer} />
        <Animated.View style={{ ...layer, transformOrigin: '49% 59%', ...loop(nod, 3600) }}>
          <Animated.Image source={layers.head} style={layer} />
          {happy
            ? <Animated.Image source={layers.happy} style={layer} />
            : <Animated.Image source={layers.blink} style={{ ...layer, opacity: 0, ...loop(blink, 4300), animationTimingFunction: 'linear' }} />}
        </Animated.View>
      </Animated.View>
    </Animated.View>
  );
}

export function MascotFace({ size }: { size: number }) {
  // The head fills x 134–494 and y 66–352 of the 640 × 585 drawing.
  const scale = size / 360;
  return (
    <View style={{ width: size, height: 286 * scale, overflow: 'hidden' }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Animated.Image source={layers.head} style={{ position: 'absolute', width: 640 * scale, height: 585 * scale, left: -134 * scale, top: -66 * scale }} />
    </View>
  );
}
