import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Icon } from '@/components/icon';
import { Push } from '@/components/push';
import { Text } from '@/components/text';
import { WordPicture } from '@/components/word-picture';
import { theme, ui } from '@/theme';

/** A row with a moving picture that opens an activity. */
export function Tile({ imageKey, title, detail, done = false, onPress }: { imageKey: string; title: string; detail: string; done?: boolean; onPress: () => void }) {
  return (
    <Push onPress={onPress} border={theme.line} radius={18} outer={{ flexGrow: 1, flexShrink: 1, flexBasis: 280, maxWidth: 480, minWidth: 0 }}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12 }}>
      <View><WordPicture imageKey={imageKey} size={60} /></View>
      <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
        <Text style={{ ...ui.type.card, fontWeight: '800' }}>{title}</Text>
        <Text style={{ fontSize: 15, lineHeight: 21, color: theme.muted }}>{detail}</Text>
      </View>
      {done && <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: theme.action, alignItems: 'center', justifyContent: 'center' }}><Icon name="check" size={16} /></View>}
    </Push>
  );
}

export function TileGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={{ gap: 10 }}>
      <Text accessibilityRole="header" style={{ ...ui.type.section, fontWeight: '800' }}>{title}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>{children}</View>
    </View>
  );
}
