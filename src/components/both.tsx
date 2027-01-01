import type { StyleProp, TextStyle } from 'react-native';
import { View } from 'react-native';
import { Text } from '@/components/text';
import { useClear } from '@/state/clear';
import { theme, ui } from '@/theme';

/** English first, the learner's own language under it. As long as a word of the English is not learned, only the own language. */
export function Both({ english: said, own, style, center }: { english?: string; own: string; style?: StyleProp<TextStyle>; center?: boolean }) {
  const clear = useClear();
  const english = said && clear(said) ? said : undefined;
  return (
    <View style={{ flexShrink: 1, minWidth: 0 }}>
      <Text style={[{ ...ui.type.card, fontWeight: '800', textAlign: center ? 'center' : undefined }, style]}>{english ?? own}</Text>
      {english && <Text style={{ fontSize: 15, lineHeight: 21, color: theme.muted, textAlign: center ? 'center' : undefined }}>{own}</Text>}
    </View>
  );
}
