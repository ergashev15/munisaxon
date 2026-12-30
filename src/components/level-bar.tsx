import { View } from 'react-native';
import { Bar } from '@/components/daily-goal';
import { Icon } from '@/components/icon';
import { Text } from '@/components/text';
import { learnerLevel } from '@/data/stars';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';
import { theme, ui } from '@/theme';

/** The learner's own level and the stars that are left to the next one. */
export function LevelBar({ light = false }: { /** On the dark card of the profile. */ light?: boolean }) {
  const { level, have, need } = learnerLevel(useProgress().stats.xp);
  const color = light ? theme.card : theme.ink;
  return (
    <View accessible accessibilityLabel={`${t('{n}-daraja', { n: level })}. ${t('Keyingi darajaga yana {n} yulduz', { n: need - have })}`} style={{ alignSelf: 'stretch', gap: 6 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Text style={{ flex: 1, minWidth: 0, ...ui.type.body, fontWeight: '900', color }}>{t('{n}-daraja', { n: level })}</Text>
        <Icon name="star" size={18} />
        <Text style={{ fontSize: 15, lineHeight: 21, fontWeight: '900', fontVariant: ['tabular-nums'], color }}>{have}/{need}</Text>
      </View>
      <Bar value={have / need} track={light ? '#3E7A60' : undefined} />
    </View>
  );
}
