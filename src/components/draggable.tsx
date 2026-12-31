import { useEffect, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { PanResponder, View, type ViewStyle } from 'react-native';

/** A finger that moves less than this is still a touch. */
const SLACK = 7;

/** Follows the finger. A short touch goes on to what is inside; `onDrop` gets the way the finger went, and the owner then puts the thing there. */
export function Draggable({ style, disabled, onLift, onDrop, children }: { style?: ViewStyle; disabled?: boolean; onLift?: () => void; onDrop: (dx: number, dy: number) => void; children: ReactNode }) {
  const [way, setWay] = useState<{ x: number; y: number } | null>(null);
  // The responder is made once, but has to use the newest functions.
  const now = useRef({ disabled, onLift, onDrop });
  now.current = { disabled, onLift, onDrop };
  /** When the last drag ended. */
  const dropped = useRef(0);
  const view = useRef<ComponentRef<typeof View>>(null);
  const [pan] = useState(() => {
    const moved = (_: unknown, { dx, dy, numberActiveTouches }: { dx: number; dy: number; numberActiveTouches: number }) => !now.current.disabled && numberActiveTouches === 1 && Math.hypot(dx, dy) > SLACK;
    return PanResponder.create({
      onMoveShouldSetPanResponder: moved, onMoveShouldSetPanResponderCapture: moved,
      onPanResponderGrant: () => { setWay({ x: 0, y: 0 }); now.current.onLift?.(); },
      onPanResponderMove: (_, { dx, dy }) => setWay({ x: dx, y: dy }),
      onPanResponderRelease: (_, { dx, dy }) => { dropped.current = Date.now(); setWay(null); now.current.onDrop(dx, dy); },
      onPanResponderTerminate: () => setWay(null),
      onPanResponderTerminationRequest: () => false,
    });
  });
  // A browser sends a click after every drag; it must not count as a touch.
  useEffect(() => {
    if (process.env.EXPO_OS !== 'web') return;
    const node = view.current as unknown as HTMLElement;
    const swallow = (event: Event) => { if (Date.now() - dropped.current < 80) { event.stopPropagation(); event.preventDefault(); } };
    node.addEventListener('click', swallow, true);
    return () => node.removeEventListener('click', swallow, true);
  }, []);
  return (
    <View ref={view} {...pan.panHandlers} style={[style, process.env.EXPO_OS === 'web' && ({ touchAction: 'none', userSelect: 'none' } as unknown as ViewStyle), way && { zIndex: 1499, transform: [{ translateX: way.x }, { translateY: way.y }, { scale: 1.06 }] }]}>
      {children}
    </View>
  );
}
