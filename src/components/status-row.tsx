import { router } from 'expo-router';
import { View } from 'react-native';
import { Icon } from '@/components/icon';
import { Push } from '@/components/push';
import { Text } from '@/components/text';
import { t } from '@/i18n';
import { currentStreak, useProgress } from '@/state/progress';
import { theme } from '@/theme';

/** Age, streak, XP and the way to the parents' page. */
export function StatusRow() {
  const { stats, age } = useProgress();
  const streak = currentStreak(stats);
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <Push onPress={() => router.push('/age')} radius={14} depth={3} border={theme.line} accessibilityLabel={t('Yoshni o‘zgartirish, hozir {n} yosh', { n: age ?? '' })}
        style={{ height: 40, flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 12 }}>
        <Text maxFontSizeMultiplier={1.2} style={{ fontSize: 16, lineHeight: 22, fontWeight: '900', color: theme.brand }}>{t('{n} yosh', { n: age ?? '' })}</Text>
        <Icon name="down" size={15} color={theme.brand} />
      </Push>
      <View style={{ flex: 1 }} />
      <View accessible accessibilityLabel={t('Ketma-ket {n} kun', { n: streak })} style={{ flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 6 }}>
        <Icon name="flame" size={25} /><Text style={{ fontSize: 18, lineHeight: 25, fontWeight: '900' }}>{streak}</Text>
      </View>
      <View accessible accessibilityLabel={`${stats.xp} XP`} style={{ flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 6 }}>
        <Icon name="star" size={25} /><Text style={{ fontSize: 18, lineHeight: 25, fontWeight: '900' }}>{stats.xp}</Text>
      </View>
      <Push onPress={() => router.push('/parent')} radius={14} depth={3} border={theme.line} accessibilityLabel={t('Ota-ona uchun')} style={{ width: 42, height: 40, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="parent" size={22} color={theme.brand} />
      </Push>
    </View>
  );
}
