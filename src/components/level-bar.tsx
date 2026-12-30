import { View } from 'react-native';
import { Bar } from '@/components/daily-goal';
import { Icon } from '@/components/icon';
import { Text } from '@/components/text';
import { nextGift, type Gift } from '@/data/level-gifts';
import { learnerLevel } from '@/data/stars';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';
import { theme, ui } from '@/theme';

export const giftName = (gift: Gift) => (gift.kind === 'badge' ? t('nishon') : t(gift.title));

/** The learner's own level, the stars that are left to the next one, and what opens next. */
export function LevelBar({ light = false }: { /** On the dark card of the profile. */ light?: boolean }) {
  const { progress, stats, ageGroup, start } = useProgress();
  const { level, have, need } = learnerLevel(stats.xp);
  const next = nextGift(level, { group: ageGroup, start: start[ageGroup], progress, stats });
  const opens = next && `${t('{n}-daraja', { n: next.level })}: ${giftName(next.gift)}`;
  const color = light ? theme.card : theme.ink;
  return (
    <View accessible accessibilityLabel={`${t('{n}-daraja', { n: level })}. ${t('Keyingi darajaga yana {n} yulduz', { n: need - have })}${opens ? `. ${opens}` : ''}`} style={{ alignSelf: 'stretch', gap: 6 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Text style={{ flex: 1, minWidth: 0, ...ui.type.body, fontWeight: '900', color }}>{t('{n}-daraja', { n: level })}</Text>
        <Icon name="star" size={18} />
        <Text style={{ fontSize: 15, lineHeight: 21, fontWeight: '900', fontVariant: ['tabular-nums'], color }}>{have}/{need}</Text>
      </View>
      <Bar value={have / need} track={light ? '#3E7A60' : undefined} />
      {opens && <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Icon name="lock" size={16} color={light ? theme.card : theme.muted} />
        <Text style={{ flex: 1, minWidth: 0, ...ui.type.label, fontWeight: '700', color: light ? theme.card : theme.muted }}>{opens}</Text>
      </View>}
    </View>
  );
}
