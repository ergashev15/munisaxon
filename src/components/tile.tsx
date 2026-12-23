import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Icon } from '@/components/icon';
import { Push } from '@/components/push';
import { Text } from '@/components/text';
import { WordPicture } from '@/components/word-picture';
import { theme } from '@/theme';

/** A row with a moving picture that opens an activity. */
export function Tile({ imageKey, title, detail, done = false, onPress }: { imageKey: string; title: string; detail: string; done?: boolean; onPress: () => void }) {
  return (
    <Push onPress={onPress} border={theme.line} radius={22} outer={{ flexGrow: 1, flexBasis: 300, maxWidth: 480 }}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 12, paddingRight: 16, overflow: 'hidden' }}>
      <View style={{ padding: 3 }}><WordPicture imageKey={imageKey} size={76} /></View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={{ fontSize: 19, lineHeight: 26, fontWeight: '900' }}>{title}</Text>
        <Text style={{ fontSize: 15, lineHeight: 21, color: theme.muted }}>{detail}</Text>
      </View>
      {done && <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: theme.action, alignItems: 'center', justifyContent: 'center' }}><Icon name="check" size={16} /></View>}
    </Push>
  );
}

export function TileGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={{ gap: 12 }}>
      <Text accessibilityRole="header" style={{ fontSize: 22, lineHeight: 30, fontWeight: '900' }}>{title}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14 }}>{children}</View>
    </View>
  );
}
