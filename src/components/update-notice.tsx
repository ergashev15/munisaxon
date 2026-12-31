import { View } from 'react-native';
import { Icon } from '@/components/icon';
import { Push } from '@/components/push';
import { Text } from '@/components/text';
import { t } from '@/i18n';
import { theme, ui } from '@/theme';

/** Tells what a new version brings and starts it at once. */
export function UpdateNotice({ news, onStart, onClose }: { news: string[]; onStart: () => void; onClose: () => void }) {
  return (
    <View style={{ gap: 8, padding: 12, borderRadius: 18, borderWidth: 2, borderColor: theme.actionEdge, backgroundColor: theme.actionSoft }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Icon name="star" size={26} />
        <Text accessibilityRole="header" style={{ flex: 1, minWidth: 0, ...ui.type.card, fontWeight: '900' }}>{t('Yangi versiya tayyor!')}</Text>
        <Push onPress={onClose} accessibilityLabel={t('Yopish')} face="transparent" style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}><Icon name="close" size={18} color={theme.muted} /></Push>
      </View>
      {news.slice(0, 3).map((line) => (
        <View key={line} style={{ flexDirection: 'row', gap: 8, paddingLeft: 4 }}>
          <View style={{ marginTop: 3 }}><Icon name="check" size={16} color={theme.brand} /></View>
          <Text style={{ flex: 1, minWidth: 0, ...ui.type.label, fontWeight: '700' }}>{line}</Text>
        </View>
      ))}
      <Push onPress={onStart} accessibilityLabel={t('Yangilash')} radius={14} face={theme.action} style={{ minHeight: 48, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 14 }}>
        <Text style={{ fontSize: 17, lineHeight: 23, fontWeight: '900' }}>{t('Yangilash')}</Text>
      </Push>
    </View>
  );
}
