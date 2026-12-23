import { View } from 'react-native';
import { Icon } from '@/components/icon';
import { Text } from '@/components/text';
import { ageInfo } from '@/data/ages';
import { t } from '@/i18n';
import { useProgress, xpToday } from '@/state/progress';
import { theme } from '@/theme';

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
    <View style={{ backgroundColor: theme.card, borderRadius: 22, borderWidth: 2, borderColor: theme.line, padding: 18, gap: 12 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Icon name="goal" size={28} />
        <Text style={{ flex: 1, fontSize: 19, lineHeight: 26, fontWeight: '900' }}>{t('Bugungi maqsad')}</Text>
        <Text style={{ fontSize: 16, lineHeight: 22, fontWeight: '800', color: theme.muted }}>{Math.min(xp, goal)}/{goal} XP</Text>
      </View>
      <Bar value={xp / goal} />
      <Text style={{ fontSize: 15, lineHeight: 22, color: theme.muted }}>{xp >= goal ? t('Bugungi maqsad bajarildi. Barakalla!') : t('Yana {n} XP yig‘sang, bugungi maqsad bajariladi.', { n: goal - xp })}</Text>
    </View>
  );
}
