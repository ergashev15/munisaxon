import type { StyleProp, TextStyle } from 'react-native';
import { View } from 'react-native';
import { Text } from '@/components/text';
import { theme, ui } from '@/theme';

/** English first, the learner's own language under it. Without `english`, for words that are not taught yet, only the own language. */
export function Both({ english, own, style, center }: { english?: string; own: string; style?: StyleProp<TextStyle>; center?: boolean }) {
  return (
    <View style={{ flexShrink: 1, minWidth: 0 }}>
      <Text style={[{ ...ui.type.card, fontWeight: '800', textAlign: center ? 'center' : undefined }, style]}>{english ?? own}</Text>
      {english && <Text style={{ fontSize: 15, lineHeight: 21, color: theme.muted, textAlign: center ? 'center' : undefined }}>{own}</Text>}
    </View>
  );
}
