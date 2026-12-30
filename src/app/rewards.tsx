import { View } from 'react-native';
import Svg, { Circle, G, Path } from 'react-native-svg';
import { Bar } from '@/components/daily-goal';
import { Icon } from '@/components/icon';
import { MascotFace } from '@/components/mascot';
import { LevelBar } from '@/components/level-bar';
import { Push } from '@/components/push';
import { Screen, usePageLayout } from '@/components/screen';
import { openSheet } from '@/components/sheet';
import { Text } from '@/components/text';
import { curriculum, isNodeDone, mainNodes, ownNodes, pathNodes } from '@/data/curriculum';
import type { AgeGroup } from '@/data/ages';
import { lessons } from '@/data/lessons';
import { learnerLevel } from '@/data/stars';
import { t } from '@/i18n';
import { currentStreak, useProgress } from '@/state/progress';
import { theme, ui } from '@/theme';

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
  star: <Path strokeWidth={1.9} transform="translate(34 23) scale(1.13)" d="M13.8 4a2.5 2.5 0 0 1 4.4 0l3.5 6.3 6.8 1.3q3.6 1 1.1 4l-4.8 5 .8 6.4q.5 3.6-3 2.3L16 26.1l-6.6 3.2q-3.5 1.3-3-2.3l.8-6.4-4.8-5q-2.5-3 1.1-4l6.8-1.3Z" />,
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

function Fact({ icon, value, label, single }: { icon: 'flame' | 'star' | 'letters' | 'check'; value: number | string; label: string; single: boolean }) {
  return (
    <View accessible accessibilityLabel={`${label}: ${value}`} style={{ flexGrow: 1, flexBasis: single ? '100%' : '45%', minWidth: 0, gap: 4, backgroundColor: theme.card, borderRadius: 16, borderWidth: 2, borderColor: theme.line, padding: 12 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Icon name={icon} size={22} color={theme.brand} />
        <Text style={{ flex: 1, minWidth: 0, ...ui.type.metric, fontWeight: '900', fontVariant: ['tabular-nums'] }}>{value}</Text>
      </View>
      <Text style={{ ...ui.type.label, color: theme.muted }}>{label}</Text>
    </View>
  );
}

/** The learner's own page: who they are, what they have done and the badges. */
export default function ProfileScreen() {
  const { progress, stats, age, ageGroup, start, account, canSignIn } = useProgress();
  const { available, insets, fontScale } = usePageLayout();
  const wide = available >= 760;
  const single = available / fontScale < 250;
  // The introductory units are not needed for the last badge.
  const nodes = mainNodes(ageGroup);
  const own = ownNodes(ageGroup, start[ageGroup], { progress, stats });
  // Lessons of every age path count, so a badge that was earned stays after the age is changed.
  const finished = (Object.keys(curriculum) as AgeGroup[]).map((group) => {
    const all = pathNodes(group);
    const ids = all.filter((node) => isNodeDone(node, { progress, stats })).map((node) => node.id);
    return { group, ids, whole: mainNodes(group).every((node) => ids.includes(node.id)) };
  });
  const done = new Set(finished.flatMap((path) => path.ids)).size;
  const onPath = finished.some((path) => path.whole) ? nodes.length : nodes.filter((node) => isNodeDone(node, { progress, stats })).length;
  const perfect = stats.perfect || lessons.some((lesson) => progress[lesson.id] === lesson.words.length);
  const pairs = Object.keys(stats.matched).length + (stats.games['game-pairs'] ?? 0);
  const { level } = learnerLevel(stats.xp);
  const badges: Badge[] = [
    { symbol: 'paw', tint: '#FFD0B0', title: 'Birinchi qadam', detail: 'Birinchi darsni tugat', value: done, goal: 1 },
    { symbol: 'target', tint: '#FFB3CB', title: 'Xatosiz dars', detail: 'Bir darsni birorta xatosiz tugat', value: perfect ? 1 : 0, goal: 1 },
    { symbol: 'flame', tint: '#FF9C5C', title: 'Uch kun ketma-ket', detail: '3 kun ketma-ket shug‘ullan', value: stats.bestStreak, goal: 3 },
    { symbol: 'bolt', tint: theme.action, title: '100 yulduz', detail: '100 yulduz to‘pla', value: stats.xp, goal: 100 },
    { symbol: 'pair', tint: '#BFE0A8', title: 'Juftlik ustasi', detail: 'Juftlash o‘yinini 3 marta tugat', value: pairs, goal: 3 },
    { symbol: 'book', tint: '#B5D3F2', title: 'Bilimdon', detail: '5 ta darsni tugat', value: done, goal: 5 },
    { symbol: 'cap', tint: '#FFB3CB', title: 'Zo‘r o‘quvchi', detail: '15 ta darsni tugat', value: done, goal: 15 },
    { symbol: 'flame', tint: '#FFB3CB', title: 'Haftalik olov', detail: '7 kun ketma-ket shug‘ullan', value: stats.bestStreak, goal: 7 },
    { symbol: 'bolt', tint: '#B5D3F2', title: '1000 yulduz', detail: '1000 yulduz to‘pla', value: stats.xp, goal: 1000 },
    { symbol: 'star', tint: '#FFD0B0', title: '5-daraja', detail: '5-darajaga chiq', value: level, goal: 5 },
    { symbol: 'star', tint: '#BFE0A8', title: '10-daraja', detail: '10-darajaga chiq', value: level, goal: 10 },
    { symbol: 'star', tint: '#B5D3F2', title: '20-daraja', detail: '20-darajaga chiq', value: level, goal: 20 },
    { symbol: 'star', tint: theme.action, title: '30-daraja', detail: '30-darajaga chiq', value: level, goal: 30 },
    { symbol: 'crown', tint: theme.action, title: 'Yo‘l oxirigacha', detail: 'Yoshingga mos barcha darslarni tugat', value: onPath, goal: nodes.length },
  ];
  const earned = badges.filter((badge) => badge.value >= badge.goal).length;

  const pathDone = own.filter((node) => isNodeDone(node, { progress, stats })).length;

  return (
    <Screen contentContainerStyle={{ paddingTop: !account && canSignIn ? 12 : insets.top + 12 }}>
      <Push onPress={() => openSheet('settings')} accessibilityLabel={[account?.name ?? t('Mening profilim'), t('{n} yosh', { n: age ?? '' }), account && t('Hisobga kirilgan'), t('{n}-daraja', { n: level }), t('Sozlamalar')].filter(Boolean).join(', ')}
        face={theme.brand} radius={20} style={{ padding: 14, gap: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View>
            <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: theme.action, alignItems: 'center', justifyContent: 'center' }}><MascotFace size={42} /></View>
            {/* The tick says that somebody is signed in. */}
            {account && <View style={{ position: 'absolute', right: -4, bottom: -3, width: 23, height: 23, borderRadius: 12, borderWidth: 2, borderColor: theme.brand, backgroundColor: theme.card, alignItems: 'center', justifyContent: 'center' }}><Icon name="check" size={13} color={theme.success} /></View>}
          </View>
          <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
            <Text accessibilityRole="header" style={{ ...ui.type.section, fontWeight: '800', color: theme.card }}>{account?.name ?? t('Mening profilim')}</Text>
            <Text style={{ ...ui.type.label, fontWeight: '700', color: theme.card }}>{t('{n} yosh', { n: age ?? '' })}</Text>
          </View>
          <View style={{ alignSelf: 'flex-start', width: 48, height: 48, borderRadius: 14, backgroundColor: theme.card, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="gear" size={23} color={theme.brand} />
          </View>
        </View>
        <LevelBar light />
      </Push>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        <Fact single={single} icon="flame" value={currentStreak(stats)} label={t('Ketma-ket kunlar')} />
        <Fact single={single} icon="star" value={stats.xp} label={t('Jami yulduzlar')} />
        <Fact single={single} icon="letters" value={Object.keys(stats.reviewSchedule).length} label={t('O‘rganilgan so‘zlar')} />
        <Fact single={single} icon="check" value={`${pathDone}/${own.length}`} label={t('Tugatilgan darslar')} />
      </View>

      <View style={{ gap: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 10 }}>
          <Text accessibilityRole="header" style={{ flex: 1, ...ui.type.section, fontWeight: '800' }}>{t('Yutuqlarim')}</Text>
          <Text accessibilityLabel={t('{b} ta nishondan {a} tasi ochildi.', { a: earned, b: badges.length })} style={{ fontSize: 17, lineHeight: 24, fontWeight: '900', color: theme.muted }}>{earned}/{badges.length}</Text>
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {badges.map(({ symbol, tint, title, detail, value, goal }) => {
            const open = value >= goal;
            return (
              <View key={title} accessible accessibilityLabel={`${t(title)}. ${t(detail)}. ${Math.min(value, goal)}/${goal}`} style={{
                flexGrow: 1, flexBasis: single ? '100%' : wide ? '18%' : '45%', minWidth: 0, alignItems: 'center', gap: 6, padding: 12,
                borderRadius: 18, borderWidth: 2, borderColor: open ? theme.actionEdge : theme.line, backgroundColor: open ? theme.actionSoft : theme.card,
              }}>
                <View style={{ opacity: open ? 1 : 0.5 }}><Medal symbol={symbol} tint={open ? tint : '#D3E0BF'} size={56} /></View>
                <Text style={{ alignSelf: 'stretch', fontSize: 16, lineHeight: 22, fontWeight: '800', textAlign: 'center' }}>{t(title)}</Text>
                <Text style={{ alignSelf: 'stretch', flexGrow: 1, ...ui.type.label, textAlign: 'center', color: theme.muted }}>{t(detail)}</Text>
                {!open && goal > 1 && <View style={{ alignSelf: 'stretch', flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                  <View style={{ flex: 1 }}><Bar value={value / goal} /></View>
                  <Text style={{ fontSize: 13, lineHeight: 18, fontWeight: '800', color: theme.muted }}>{value}/{goal}</Text>
                </View>}
              </View>
            );
          })}
        </View>
      </View>
    </Screen>
  );
}
