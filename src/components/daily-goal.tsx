import { router } from 'expo-router';
import { View } from 'react-native';
import { Icon } from '@/components/icon';
import { Push } from '@/components/push';
import { Text } from '@/components/text';
import { ageInfo } from '@/data/ages';
import { t } from '@/i18n';
import { useProgress, xpToday } from '@/state/progress';
import { theme, ui } from '@/theme';

export function Bar({ value, color = theme.action, track = theme.line }: { value: number; color?: string; track?: string }) {
  return (
    <View style={{ height: 14, borderRadius: 7, backgroundColor: track, overflow: 'hidden' }}>
      <View style={{ height: 14, borderRadius: 7, backgroundColor: color, width: `${Math.min(1, value) * 100}%` }} />
    </View>
  );
}

export function DailyGoal() {
  const { stats, ageGroup } = useProgress();
  const goal = ageInfo[ageGroup].dailyXp;
  const xp = xpToday(stats);
  return (
    <View style={{ backgroundColor: theme.card, borderRadius: 18, borderWidth: 2, borderColor: theme.line, padding: ui.space.card, gap: 10 }}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
        <Icon name="goal" size={22} />
        <Text style={{ flexGrow: 1, flexShrink: 1, flexBasis: 120, minWidth: 0, ...ui.type.card, fontWeight: '800' }}>{t('Bugungi maqsad')}</Text>
        <Icon name="star" size={18} />
        <Text style={{ fontSize: 16, lineHeight: 22, fontWeight: '800', color: theme.muted }}>{Math.min(xp, goal)}/{goal}</Text>
      </View>
      <Bar value={xp / goal} />
      {xp >= goal && <Text style={{ fontSize: 15, lineHeight: 22, color: theme.muted }}>{t('Bugungi maqsad bajarildi. Barakalla!')}</Text>}
    </View>
  );
}

/** Today's goal in one line, for the top of the lesson path on a phone. */
export function GoalStrip() {
  const { stats, ageGroup } = useProgress();
  const goal = ageInfo[ageGroup].dailyXp;
  const xp = Math.min(xpToday(stats), goal);
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
    <View accessible accessibilityLabel={`${t('Bugungi maqsad')}: ${xp}/${goal}, ${t('Yulduzlar')}`} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 9, paddingHorizontal: 4 }}>
      <Icon name="goal" size={22} />
      <View style={{ flex: 1 }}><Bar value={xp / goal} color={xp >= goal ? theme.success : undefined} /></View>
      <Text maxFontSizeMultiplier={1.3} style={{ fontSize: 15, lineHeight: 20, fontWeight: '900', color: theme.muted }}>{xp}/{goal}</Text>
      <Icon name="star" size={18} />
    </View>
    {ageGroup === '6-8' && <Push onPress={() => router.push('/alphabet')} accessibilityLabel={t('Ingliz alifbosi')} radius={14} border={theme.line} style={{ height: 44, minWidth: 52, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 10 }}>
      <Text maxFontSizeMultiplier={1.2} style={{ fontSize: 17, lineHeight: 23, fontWeight: '900', color: theme.brand }}>Abc</Text>
    </Push>}
    </View>
  );
}
