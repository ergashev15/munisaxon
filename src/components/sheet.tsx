import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { BackHandler, KeyboardAvoidingView, PanResponder, Pressable, ScrollView, StyleSheet, useWindowDimensions, View, type ViewStyle } from 'react-native';
import Animated, { Easing, runOnJS, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { Icon } from '@/components/icon';
import { Push } from '@/components/push';
import { usePageLayout } from '@/components/screen';
import { Text } from '@/components/text';
import { t } from '@/i18n';
import { theme, ui } from '@/theme';

export type SheetName = 'settings' | 'language';
/** The open sheets, the last one on top. Kept outside the screens, so that a sheet can cover the menu as well. */
let open: SheetName[] = [];
const listeners = new Set<() => void>();
const change = (next: SheetName[]) => { open = next; listeners.forEach((listener) => listener()); };
export const openSheet = (name: SheetName) => { if (open.at(-1) !== name) change([...open, name]); };
export const closeSheets = () => { if (open.length) change([]); };
export const backSheet = () => change(open.slice(0, -1));
export const useSheets = () => useSyncExternalStore((listener) => { listeners.add(listener); return () => listeners.delete(listener); }, () => open, () => open);

const CloseContext = createContext<() => void>(() => {});
/** Closes the sheet around the caller with its movement. */
export const useCloseSheet = () => useContext(CloseContext);

// On the web, `box-none` works only in a style sheet: taps beside the panel must reach the shade behind it.
const styles = StyleSheet.create({ place: { flex: 1, alignItems: 'center', pointerEvents: 'box-none' } });
const drawer = Easing.bezier(0.32, 0.72, 0, 1);

/** A panel that rises from the bottom edge; on wide screens a window in the middle. It closes by the cross, a tap beside it, the back button or a pull on its head. */
export function Sheet({ title, onClose, onBack, locked = false, covered = false, children }: {
  title: string; onClose: () => void; /** Shown as an arrow when another sheet is under this one. */ onBack?: () => void; /** Cannot be closed while something is being saved. */ locked?: boolean; /** Another sheet or page is over this one. */ covered?: boolean; children: ReactNode;
}) {
  const { height } = useWindowDimensions();
  const { insets, available, gutter } = usePageLayout();
  const still = useReducedMotion();
  const wide = available >= 700;
  /** 0 is closed, 1 is open. */
  const shown = useSharedValue(0);
  const pulled = useSharedValue(0);
  const [size, setSize] = useState(0);
  const closing = useRef(false);
  const started = useRef(0);

  const close = () => {
    if (locked || closing.current) return;
    closing.current = true;
    shown.set(withTiming(0, { duration: still ? 120 : 200, easing: drawer }, (done) => { if (done) runOnJS(onClose)(); }));
  };
  const latest = useRef({ close, locked, size });
  useEffect(() => { latest.current = { close, locked, size }; });
  useEffect(() => { shown.set(withTiming(1, { duration: still ? 120 : 340, easing: drawer })); }, [shown, still]);

  useEffect(() => {
    if (covered) return;
    const leave = () => { if (onBack && !latest.current.locked) onBack(); else latest.current.close(); };
    if (process.env.EXPO_OS === 'web') {
      const key = (event: KeyboardEvent) => { if (event.key === 'Escape') leave(); };
      window.addEventListener('keydown', key);
      return () => window.removeEventListener('keydown', key);
    }
    const back = BackHandler.addEventListener('hardwareBackPress', () => { leave(); return true; });
    return () => back.remove();
  }, [onBack, covered]);

  const [pull] = useState(() => PanResponder.create({
    onMoveShouldSetPanResponder: (_, { dx, dy }) => !latest.current.locked && Math.abs(dy) > 6 && Math.abs(dy) > Math.abs(dx),
    onPanResponderGrant: () => { started.current = Date.now(); },
    onPanResponderTerminationRequest: () => false,
    onPanResponderMove: (_, { dy }) => { pulled.set(dy > 0 ? dy : dy * 0.12); },
    onPanResponderRelease: (_, { dy }) => {
      // A slow pull closes it past a third of its height, a flick at once.
      if (dy > 24 && (dy > latest.current.size * 0.35 || dy / (Date.now() - started.current) > 0.45)) latest.current.close();
      else pulled.set(withTiming(0, { duration: 220, easing: drawer }));
    },
    onPanResponderTerminate: () => { pulled.set(withTiming(0, { duration: 220, easing: drawer })); },
  }));

  const scrim = useAnimatedStyle(() => ({ opacity: shown.get() }));
  const panel = useAnimatedStyle(() => (still ? { opacity: shown.get(), transform: [{ translateY: pulled.get() }] }
    : wide ? { opacity: shown.get(), transform: [{ translateY: pulled.get() + (1 - shown.get()) * 32 }] }
      : { opacity: 1, transform: [{ translateY: pulled.get() + (1 - shown.get()) * height }] }));

  return (
    <View accessibilityViewIsModal={!covered} aria-hidden={covered} importantForAccessibility={covered ? 'no-hide-descendants' : 'auto'} role="dialog" aria-modal aria-label={title} style={{ position: 'absolute', inset: 0, zIndex: 8 }}>
      <Animated.View style={[{ position: 'absolute', inset: 0, backgroundColor: 'rgba(14, 34, 26, 0.5)' }, scrim]}>
        <Pressable accessible={false} aria-hidden tabIndex={-1} onPress={close} style={{ flex: 1 }} />
      </Animated.View>
      <KeyboardAvoidingView behavior={process.env.EXPO_OS === 'web' ? undefined : 'padding'} style={[styles.place, { justifyContent: wide ? 'center' : 'flex-end', paddingTop: insets.top + 16, paddingBottom: wide ? 24 : 0 }]}>
        <Animated.View onLayout={(event) => setSize(event.nativeEvent.layout.height)} style={[{
          width: '100%', maxWidth: 560, flexShrink: 1, backgroundColor: theme.ground, overflow: 'hidden',
          borderTopLeftRadius: 26, borderTopRightRadius: 26, borderBottomLeftRadius: wide ? 26 : 0, borderBottomRightRadius: wide ? 26 : 0,
        }, panel]}>
          <View {...pull.panHandlers} style={{ ...(process.env.EXPO_OS === 'web' ? { userSelect: 'none' } as ViewStyle : {}), paddingTop: 10, paddingBottom: 8, paddingLeft: gutter + insets.left, paddingRight: gutter + insets.right, gap: 6 }}>
            {!wide && <View style={{ alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: '#B9CBA2' }} />}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              {onBack && <Push onPress={onBack} disabled={locked} accessibilityLabel={t('Orqaga')} face="transparent" outer={{ marginLeft: -10 }} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
                <View style={{ transform: [{ rotate: '180deg' }] }}><Icon name="arrow" size={24} color={theme.muted} /></View>
              </Push>}
              <Text accessibilityRole="header" style={{ flex: 1, minWidth: 0, fontSize: 23, lineHeight: 30, fontWeight: '800' }}>{title}</Text>
              <Push onPress={close} disabled={locked} accessibilityLabel={t('Yopish')} face="transparent" outer={{ marginRight: -10 }} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="close" size={24} color={theme.muted} />
              </Push>
            </View>
          </View>
          <ScrollView keyboardShouldPersistTaps="handled" style={{ flexGrow: 0, flexShrink: 1 }} contentContainerStyle={{ gap: ui.space.section, paddingTop: 4, paddingLeft: gutter + insets.left, paddingRight: gutter + insets.right, paddingBottom: wide ? 24 : Math.max(insets.bottom, 20) }}>
            <CloseContext.Provider value={close}>{children}</CloseContext.Provider>
          </ScrollView>
        </Animated.View>
      </KeyboardAvoidingView>
    </View>
  );
}
