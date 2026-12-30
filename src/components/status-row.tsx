import { View } from 'react-native';
import { Icon } from '@/components/icon';
import { Push } from '@/components/push';
import { usePageLayout } from '@/components/screen';
import { openSheet } from '@/components/sheet';
import { Text } from '@/components/text';
import { starsLeft } from '@/data/cat-home';
import { t } from '@/i18n';
import { currentStreak, useProgress } from '@/state/progress';
import { theme } from '@/theme';

/** Age, streak, the stars that can be spent and the way to the settings. */
export function StatusRow() {
  const { stats, age } = useProgress();
  const streak = currentStreak(stats);
  const { available, fontScale } = usePageLayout();
  // The word would push the settings off the smallest screens; screen readers still hear it.
  const short = available / fontScale < 350;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <Push onPress={() => openSheet('age')} radius={14} border={theme.line} accessibilityLabel={t('Yoshni o‘zgartirish, hozir {n} yosh', { n: age ?? '' })}
        style={{ height: 44, flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 12 }}>
        <Text maxFontSizeMultiplier={1.2} style={{ fontSize: 16, lineHeight: 22, fontWeight: '900', color: theme.brand }}>{short ? age : t('{n} yosh', { n: age ?? '' })}</Text>
        <Icon name="down" size={15} color={theme.brand} />
      </Push>
      <View style={{ flex: 1 }} />
      <View accessible accessibilityLabel={t('Ketma-ket {n} kun', { n: streak })} style={{ flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 6 }}>
        <Icon name="flame" size={25} /><Text style={{ fontSize: 18, lineHeight: 25, fontWeight: '900' }}>{streak}</Text>
      </View>
      <View accessible accessibilityLabel={t('{n} yulduz', { n: starsLeft(stats.xp, stats.home) })} style={{ flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 6 }}>
        <Icon name="star" size={25} /><Text style={{ fontSize: 18, lineHeight: 25, fontWeight: '900' }}>{starsLeft(stats.xp, stats.home)}</Text>
      </View>
      <Push onPress={() => openSheet('settings')} radius={14} border={theme.line} accessibilityLabel={t('Sozlamalar')} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="gear" size={24} color={theme.brand} />
      </Push>
    </View>
  );
}
