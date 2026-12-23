import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { cubicBezier } from 'react-native-reanimated';
import { Text } from '@/components/text';
import { easeOut, theme } from '@/theme';

type Props = Omit<PressableProps, 'style' | 'children'> & {
  face?: string;
  edge?: string;
  border?: string;
  radius?: number;
  depth?: number;
  /** Placement of the whole key. */
  outer?: StyleProp<ViewStyle>;
  /** Layout of the content on its face. */
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

/** A key that sinks onto its own edge while it is held. Every pressable surface in the app uses it. */
export function Push({
  face = theme.card, edge = theme.line, border, radius = 18, depth = 4, outer, style, disabled, children, onPressIn, onPressOut, ...props
}: Props) {
  const [pressed, setPressed] = useState(false);
  // A key with its own height must not grow: on phones it would stretch to the height of its row.
  const fixed = StyleSheet.flatten(style)?.height !== undefined;
  return (
    <Pressable accessibilityRole="button" {...props} disabled={disabled} pressRetentionOffset={16}
      onPressIn={(event) => { setPressed(true); onPressIn?.(event); }}
      onPressOut={(event) => { setPressed(false); onPressOut?.(event); }}
      style={[{ paddingBottom: depth, borderRadius: radius }, outer]}>
      <View style={{ position: 'absolute', top: depth, left: 0, right: 0, bottom: 0, borderRadius: radius, backgroundColor: edge }} />
      <Animated.View style={[{
        flexGrow: fixed ? 0 : 1, borderRadius: radius, backgroundColor: face, borderWidth: border ? 2 : 0, borderColor: border,
        transform: [{ translateY: pressed ? depth : 0 }],
        transitionProperty: 'transform', transitionDuration: pressed ? 60 : 140, transitionTimingFunction: cubicBezier(...easeOut),
      }, style]}>{children}</Animated.View>
    </Pressable>
  );
}

const looks = {
  main: { face: theme.action, edge: theme.actionEdge, text: theme.ink },
  success: { face: theme.success, edge: theme.successEdge, text: theme.card },
  error: { face: theme.error, edge: theme.errorEdge, text: theme.card },
  quiet: { face: theme.card, edge: theme.line, text: theme.brand },
};

export function Button({ label, look = 'main', disabled, icon, ...props }: Omit<Props, 'children'> & { label: string; look?: keyof typeof looks; icon?: ReactNode }) {
  const { face, edge, text } = looks[look];
  return (
    <Push {...props} disabled={disabled} accessibilityState={{ disabled: !!disabled }}
      face={disabled ? '#DDE6CC' : face} edge={disabled ? '#DDE6CC' : edge} border={look === 'quiet' ? theme.line : undefined}
      style={{ minHeight: 52, flexDirection: 'row', gap: 10, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 22 }}>
      {icon}
      <Text style={{ color: disabled ? '#66785F' : text, fontSize: 18, lineHeight: 24, fontWeight: '900', textAlign: 'center' }}>{label}</Text>
    </Push>
  );
}
