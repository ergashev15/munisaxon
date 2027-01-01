import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { cubicBezier } from 'react-native-reanimated';
import { Icon } from '@/components/icon';
import { Text } from '@/components/text';
import { useClear } from '@/state/clear';
import { easeOut, theme } from '@/theme';

type Props = Omit<PressableProps, 'style' | 'children'> & {
  face?: string;
  border?: string;
  radius?: number;
  /** Placement of the whole key. */
  outer?: StyleProp<ViewStyle>;
  /** Layout of the content on its face. */
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

/** A flat surface that shrinks a little while it is held. Every pressable surface in the app uses it. */
export function Push({ face = theme.card, border, radius = 18, outer, style, disabled, children, onPressIn, onPressOut, ...props }: Props) {
  const [pressed, setPressed] = useState(false);
  // A key with its own height must not grow: on phones it would stretch to the height of its row.
  const fixed = StyleSheet.flatten(style)?.height !== undefined;
  return (
    <Pressable accessibilityRole="button" {...props} disabled={disabled} pressRetentionOffset={16}
      onPressIn={(event) => { setPressed(true); onPressIn?.(event); }}
      onPressOut={(event) => { setPressed(false); onPressOut?.(event); }}
      style={[{ borderRadius: radius }, outer]}>
      <Animated.View style={[{
        flexGrow: fixed ? 0 : 1, borderRadius: radius, backgroundColor: face, borderWidth: border ? 2 : 0, borderColor: border,
        transform: [{ scale: pressed ? 0.97 : 1 }],
        transitionProperty: 'transform', transitionDuration: pressed ? 90 : 160, transitionTimingFunction: cubicBezier(...easeOut),
      }, style]}>{children}</Animated.View>
    </Pressable>
  );
}

/** The answer on a card with a picture. The card stays white: the drawings have white paper, which shows on any colour. */
export function AnswerBadge({ right }: { right: boolean }) {
  return (
    <View style={{ position: 'absolute', top: 6, right: 6, width: 28, height: 28, borderRadius: 14, backgroundColor: right ? theme.success : theme.error, alignItems: 'center', justifyContent: 'center' }}>
      <Icon name={right ? 'check' : 'close'} size={16} color={theme.card} />
    </View>
  );
}

const looks = {
  main: { face: theme.action, text: theme.ink },
  success: { face: theme.success, text: theme.card },
  error: { face: theme.error, text: theme.card },
  quiet: { face: theme.card, text: theme.brand },
};

export function Button({ label: said, own: meaning, look = 'main', disabled, icon, ...props }: Omit<Props, 'children'> & { label: string; /** The same in the learner's language, under an English label; alone as long as the English is not learned. */ own?: string; look?: keyof typeof looks; icon?: ReactNode }) {
  const { face, text } = looks[look];
  const clear = useClear();
  const both = !meaning || clear(said);
  const label = both ? said : meaning;
  const own = both ? meaning : undefined;
  return (
    <Push accessibilityLabel={own ? `${label}, ${own}` : undefined} {...props} disabled={disabled} accessibilityState={{ disabled: !!disabled }}
      face={disabled ? '#DDE6CC' : face} radius={26} border={look === 'quiet' ? theme.line : undefined}
      style={{ minHeight: 52, flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20, paddingVertical: 12 }}>
      {icon}
      <View style={{ flexShrink: 1, minWidth: 0 }}>
        <Text style={{ color: disabled ? '#66785F' : text, fontSize: 17, lineHeight: 23, fontWeight: '800', textAlign: 'center' }}>{label}</Text>
        {own && <Text style={{ color: disabled ? '#66785F' : text, fontSize: 14, lineHeight: 19, fontWeight: '600', textAlign: 'center' }}>{own}</Text>}
      </View>
    </Push>
  );
}
