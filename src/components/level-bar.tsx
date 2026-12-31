import { View } from 'react-native';
import { Bar } from '@/components/daily-goal';
import { Text } from '@/components/text';
import { levelOf, levelProgress, levels } from '@/data/levels';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';
import { theme, ui } from '@/theme';

/** The level of English and how many of its lessons are done. */
export function LevelBar({ light = false }: { /** On the dark card of the profile. */ light?: boolean }) {
  const { progress, stats, stage } = useProgress();
  const level = levelOf(stage);
  const { have, need } = levelProgress(level, { progress, stats });
  const title = `${t('{n}-daraja', { n: level + 1 })}: ${t(levels[level].title)}`;
  const color = light ? theme.card : theme.ink;
  return (
    <View accessible accessibilityLabel={`${title}. ${t('{a} / {b} dars tugatildi', { a: have, b: need })}`} style={{ alignSelf: 'stretch', gap: 6 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Text style={{ flex: 1, minWidth: 0, ...ui.type.body, fontWeight: '900', color }}>{title}</Text>
        <Text style={{ fontSize: 15, lineHeight: 21, fontWeight: '900', fontVariant: ['tabular-nums'], color }}>{have}/{need}</Text>
      </View>
      <Bar value={have / need} track={light ? '#3E7A60' : undefined} />
    </View>
  );
}
