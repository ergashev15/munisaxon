import { View } from 'react-native';
import Svg, { Circle, G, Path } from 'react-native-svg';
import { Bar } from '@/components/daily-goal';
import { Screen, usePageLayout } from '@/components/screen';
import { Text } from '@/components/text';
import { curriculum, isNodeDone, pathNodes } from '@/data/curriculum';
import type { AgeGroup } from '@/data/ages';
import { lessons } from '@/data/lessons';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';
import { theme } from '@/theme';

const emblems = {
  paw: <>
    <Path d="M41 52c0-5 8-14 13-14s13 9 13 14-6 6-13 4-13 1-13-4Z" />
    <Circle cx={38} cy={38} r={4} />
    <Circle cx={48} cy={29} r={4.5} />
    <Circle cx={60} cy={29} r={4.5} />
    <Circle cx={70} cy={38} r={4} />
  </>,
  book: <>
    <Path d="M54 32q-8-6-19-3v26q11-3 19 2 8-5 19-2V29q-11-3-19 3Z" />
    <Path fill="none" d="M54 32v25M41 37q4-1 8 1m-8 6q4-1 8 1" />
    <Path fill={theme.wash} d="M60 29v13l3-3 3 2V28Z" />
  </>,
  cap: <>
    <Path d="M41 38v13q13 10 26 0V38Z" />
    <Path d="m32 37 22-11 22 11-22 11Z" />
    <Path fill="none" d="M54 37h17v14" />
    <Circle cx={71} cy={52} r={3} fill={theme.wash} />
  </>,
  crown: <>
    <Path d="m35 32 11 8 8-13 8 13 11-8-5 24H40Z" />
    <Path fill={theme.wash} d="m50 44 4-5 4 5-4 5Z" />
    <Path d="M40 51h28" />
  </>,
  target: <>
    <Circle cx={52} cy={44} r={17} />
    <Circle cx={52} cy={44} r={11} fill={theme.card} />
    <Circle cx={52} cy={44} r={5} />
    <Path d="m52 44 12-12v-5l7-5v6h6l-6 6-7-2" />
  </>,
  flame: <>
    <Path d="M54 61c-19 0-20-19-10-28q0 5 3 7c5-6 7-12 5-18q13 7 12 19l4-5c6 12 0 25-14 25Z" />
    <Path fill={theme.action} d="M54 60q-12-2 1-17 11 15-1 17Z" />
  </>,
  bolt: <Path d="M55 23 38 46h13l-3 16 22-26H57l6-13Z" />,
  pair: <>
    <Path d="m34 33 21-6 7 26-21 6Z" />
    <Path fill={theme.card} d="m52 26 22 5-6 27-22-5Z" />
    <Path d="M61 39c6-5 11 3-2 9-9-10-2-16 2-9Z" />
  </>,
};

function Medal({ symbol, tint, size }: { symbol: keyof typeof emblems; tint: string; size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 108 108" accessible={false}>
      <G stroke={theme.ink} strokeWidth={2.6} strokeLinejoin="round" strokeLinecap="round" fill={tint}>
        <Path d="m32 55-14 42 15-5 9 10 12-36 12 36 9-10 15 5-14-42Z" />
        <Path stroke={theme.card} strokeWidth={4} d="m34 74-4 12m44-12 4 12" />
        <Circle cx={54} cy={45} r={37} />
        <Circle cx={54} cy={41} r={37} fill={theme.wash} />
        <Circle cx={54} cy={41} r={31} stroke="none" />
        <Circle cx={54} cy={41} r={29} stroke="none" fill={theme.wash} fillOpacity={0.65} />
        <Path stroke={theme.card} strokeWidth={4} fill="none" d="M28 33q3-12 15-16" />
        <G strokeWidth={2.2}>{emblems[symbol]}</G>
      </G>
    </Svg>
  );
}

type Badge = { symbol: keyof typeof emblems; tint: string; title: string; detail: string; value: number; goal: number };

export default function RewardsScreen() {
  const { progress, stats, ageGroup } = useProgress();
  const { available } = usePageLayout();
  const wide = available >= 760;
  const nodes = pathNodes(ageGroup);
  // Lessons of every age path count, so a badge that was earned stays after the age is changed.
  const finished = (Object.keys(curriculum) as AgeGroup[]).map((group) => {
    const all = pathNodes(group);
    const ids = all.filter((node) => isNodeDone(node, { progress, stats })).map((node) => node.id);
    return { group, ids, whole: ids.length === all.length };
  });
  const done = new Set(finished.flatMap((path) => path.ids)).size;
  const onPath = finished.some((path) => path.whole) ? nodes.length : finished.find((path) => path.group === ageGroup)!.ids.length;
  const perfect = stats.perfect || lessons.some((lesson) => progress[lesson.id] === lesson.words.length);
  const pairs = Object.keys(stats.matched).length + (stats.games['game-pairs'] ?? 0);
  const badges: Badge[] = [
    { symbol: 'paw', tint: '#FFD0B0', title: 'Birinchi qadam', detail: 'Birinchi darsni tugat', value: done, goal: 1 },
    { symbol: 'target', tint: '#FFB3CB', title: 'Xatosiz dars', detail: 'Bir darsni birorta xatosiz tugat', value: perfect ? 1 : 0, goal: 1 },
    { symbol: 'flame', tint: '#FF9C5C', title: 'Uch kun ketma-ket', detail: '3 kun ketma-ket shug‘ullan', value: stats.bestStreak, goal: 3 },
    { symbol: 'bolt', tint: theme.action, title: '100 XP', detail: '100 XP to‘pla', value: stats.xp, goal: 100 },
    { symbol: 'pair', tint: '#BFE0A8', title: 'Juftlik ustasi', detail: 'Juftlash o‘yinini 3 marta tugat', value: pairs, goal: 3 },
    { symbol: 'book', tint: '#B5D3F2', title: 'Bilimdon', detail: '5 ta darsni tugat', value: done, goal: 5 },
    { symbol: 'cap', tint: '#FFB3CB', title: 'Zo‘r o‘quvchi', detail: '15 ta darsni tugat', value: done, goal: 15 },
    { symbol: 'flame', tint: '#FFB3CB', title: 'Haftalik olov', detail: '7 kun ketma-ket shug‘ullan', value: stats.bestStreak, goal: 7 },
    { symbol: 'bolt', tint: '#B5D3F2', title: '1000 XP', detail: '1000 XP to‘pla', value: stats.xp, goal: 1000 },
    { symbol: 'crown', tint: theme.action, title: 'Yo‘l oxirigacha', detail: 'Yoshingga mos barcha darslarni tugat', value: onPath, goal: nodes.length },
  ];
  const earned = badges.filter((badge) => badge.value >= badge.goal).length;

  return (
    <Screen title={t('Yutuqlarim')} detail={t('{b} ta nishondan {a} tasi ochildi.', { a: earned, b: badges.length })}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 40, rowGap: 4 }}>
        {badges.map((badge) => {
          const { symbol, tint, title, detail, value, goal } = badge;
          const open = value >= goal;
          return (
            <View key={title} accessible accessibilityLabel={`${t(title)}. ${t(detail)}. ${Math.min(value, goal)}/${goal}`} style={{
              width: wide ? '46%' : '100%', flexGrow: 1, flexDirection: 'row', alignItems: 'center', gap: 16,
              paddingVertical: 14, borderBottomWidth: 2, borderBottomColor: theme.line,
            }}>
              <View style={{ opacity: open ? 1 : 0.45 }}><Medal symbol={symbol} tint={open ? tint : '#D3E0BF'} size={78} /></View>
              <View style={{ flex: 1, gap: 5 }}>
                <Text style={{ fontSize: 19, lineHeight: 26, fontWeight: '900' }}>{t(title)}</Text>
                <Text style={{ fontSize: 15, lineHeight: 21, color: theme.muted }}>{t(detail)}</Text>
                {!open && goal > 1 && <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <View style={{ flex: 1 }}><Bar value={value / goal} /></View>
                  <Text style={{ fontSize: 14, lineHeight: 20, fontWeight: '800', color: theme.muted }}>{value}/{goal}</Text>
                </View>}
              </View>
            </View>
          );
        })}
      </View>
    </Screen>
  );
}
