import { useWindowDimensions, View } from 'react-native';
import Svg, { Circle, G, Path } from 'react-native-svg';
import { Icon } from '@/components/icon';
import { pageWidth, Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { lessons } from '@/data/lessons';
import { useProgress } from '@/state/progress';
import { surfaceShadow, theme } from '@/theme';

function Trophy({ width }: { width: number }) {
  return (
    <Svg width={width} height={width * 0.72} viewBox="0 0 240 172" accessible={false}>
      <Path fill={theme.line} d="M52 154a68 7 0 1 0 136 0 68 7 0 1 0-136 0" />
      <G stroke={theme.ink} strokeWidth={3.6} strokeLinejoin="round" strokeLinecap="round">
        <Path fill="#F5B971" d="M77 42H48q-7 0-6 8 4 40 43 45V82Q61 78 56 55h21ZM163 42h29q7 0 6 8-4 40-43 45V82q24-4 29-27h-21Z" />
        <Path fill="#F5C842" d="M111 100q4 24-15 32h48q-19-8-15-32Z" />
        <Path fill="#F5C842" d="M70 34h100q0 76-50 76T70 34Z" />
        <Path fill="#FFF0D5" stroke="none" d="M80 41h14q-2 31 12 52Q82 82 80 41" />
        <Path fill={theme.cream} strokeWidth={2.5} d="m120 44 4 8 9 1-6.5 6.5 1.5 9-8-4-8 4 1.5-9L107 53l9-1Z" />
        <Path fill="#F5B971" d="M69 23h102a7 7 0 0 1 0 14H69a7 7 0 0 1 0-14Z" />
        <Path stroke={theme.cream} d="M73 30h22" />
        <Path fill={theme.primary} d="M84 153v-14a8 8 0 0 1 8-8h56a8 8 0 0 1 8 8v14Z" />
        <Path stroke="#F5C842" strokeWidth={6} d="M105 142h30" />
        <Path strokeWidth={6} d="M103 74v3m34-3v3" />
        <Path fill="none" d="M114 82q6 8 12 0" />
        <Path stroke={theme.accent} strokeWidth={5} d="M96 83h6m36 0h6" />
      </G>
      <Path fill={theme.accent} d="m35 7 4 11 11 4-11 4-4 11-4-11-11-4 11-4ZM190 94l4 12 12 4-12 4-4 12-4-12-12-4 12-4Z" />
      <Path fill="#F5C842" d="m213 43 4 12 12 4-12 4-4 12-4-12-12-4 12-4ZM52 99l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" />
      <Path stroke="#DDC9F5" strokeWidth={8} strokeLinecap="round" d="m15 76 9-5m186-47 8-8M68 133l-7 5" />
      <Circle cx={24} cy={119} r={5} fill="#8CCDE9" />
      <Circle cx={218} cy={92} r={5} fill="#8CCDE9" />
    </Svg>
  );
}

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
    <Path fill={theme.cream} d="M60 29v13l3-3 3 2V28Z" />
  </>,
  cap: <>
    <Path d="M41 38v13q13 10 26 0V38Z" />
    <Path d="m32 37 22-11 22 11-22 11Z" />
    <Path fill="none" d="M54 37h17v14" />
    <Circle cx={71} cy={52} r={3} fill={theme.cream} />
  </>,
  crown: <>
    <Path d="m35 32 11 8 8-13 8 13 11-8-5 24H40Z" />
    <Path fill={theme.cream} d="m50 44 4-5 4 5-4 5Z" />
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
    <Path fill="#F5C842" d="M54 60q-12-2 1-17 11 15-1 17Z" />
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
        <Circle cx={54} cy={41} r={37} fill={theme.cream} />
        <Circle cx={54} cy={41} r={31} stroke="none" />
        <Circle cx={54} cy={41} r={29} stroke="none" fill={theme.cream} fillOpacity={0.65} />
        <Path stroke={theme.card} strokeWidth={4} fill="none" d="M28 33q3-12 15-16" />
        <G strokeWidth={2.2}>{emblems[symbol]}</G>
      </G>
    </Svg>
  );
}

function BadgeStatus({ earned }: { earned: boolean }) {
  if (earned) {
    return (
      <View style={{ borderRadius: 14, backgroundColor: theme.success, padding: 4 }}>
        <Icon name="check" size={16} color={theme.card} />
      </View>
    );
  }
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" accessible={false}>
      <Path stroke={theme.muted} fill="none" strokeWidth={2} d="M7 10V7a5 5 0 0 1 10 0v3" />
      <Path fill={theme.cream} stroke={theme.muted} strokeWidth={2} d="M6 10h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z" />
      <Path stroke={theme.muted} strokeLinecap="round" strokeWidth={2.5} d="M12 14v2" />
    </Svg>
  );
}

export default function RewardsScreen() {
  const { progress, stats, ready } = useProgress();
  const { width, fontScale } = useWindowDimensions();
  const space = Math.min(width, pageWidth) / Math.max(1, fontScale);
  const wide = space >= 820;
  const compact = space < 340;
  const completed = lessons.filter((lesson) => progress[lesson.id] !== undefined).length;
  const perfect = lessons.some((lesson) => progress[lesson.id] === lesson.words.length);
  const badges = [
    { symbol: 'paw', tint: theme.peach, title: 'Birinchi qadam', detail: '1 ta darsni tugat', earned: completed >= 1 },
    { symbol: 'book', tint: '#8CCDE9', title: 'Bilimdon', detail: '5 ta mavzuni tugat', earned: completed >= 5 },
    { symbol: 'cap', tint: '#DDC9F5', title: 'Zo‘r o‘quvchi', detail: '10 ta mavzuni tugat', earned: completed >= 10 },
    { symbol: 'crown', tint: '#F5C842', title: 'Barcha mavzular', detail: `${lessons.length} ta mavzuni tugat`, earned: completed >= lessons.length },
    { symbol: 'target', tint: '#ED8CB8', title: 'Xatosiz dars', detail: 'Bir darsdagi hamma mashqni to‘g‘ri top', earned: perfect },
    { symbol: 'flame', tint: theme.accent, title: 'Uch kun ketma-ket', detail: '3 kun ketma-ket dars qil', earned: stats.streak >= 3 },
    { symbol: 'bolt', tint: '#F5C842', title: '100 XP', detail: '100 ball to‘pla', earned: stats.xp >= 100 },
    { symbol: 'pair', tint: '#D8E8B7', title: 'Juftlik ustasi', detail: '3 ta juftlash o‘yinini tugat', earned: Object.keys(stats.matched).length >= 3 },
  ] as const;
  const earnedCount = badges.filter((badge) => badge.earned).length;

  return (
    <Screen maxWidth={pageWidth}>
      <View style={{
        backgroundColor: theme.cream, borderRadius: 28, boxShadow: surfaceShadow,
        flexDirection: 'row', alignItems: 'center', gap: 8,
        paddingHorizontal: wide ? 36 : 18, paddingVertical: wide ? 14 : 18,
      }}>
        <View style={{ flex: 1, gap: 10 }}>
          <Text accessibilityRole="header" style={{ color: theme.ink, fontSize: wide ? 36 : 26, fontWeight: '900' }}>
            Mening yutuqlarim
          </Text>
          <Text style={{ color: theme.primaryDark, fontSize: wide ? 18 : 15, fontWeight: '800' }}>
            {ready ? `${earnedCount} / ${badges.length} yutuq ochildi` : 'Yutuqlar yuklanmoqda…'}
          </Text>
          <View style={{ flexDirection: 'row', maxWidth: 420, gap: 4 }}>
            {badges.map((badge, index) => (
              <View key={badge.symbol} style={{
                flex: 1, height: wide ? 12 : 9, borderRadius: 8,
                backgroundColor: index < earnedCount ? theme.primary : theme.line,
              }} />
            ))}
          </View>
        </View>
        {space >= 285 && <Trophy width={wide ? 220 : Math.min(170, width * 0.3)} />}
      </View>

      {ready && <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: wide ? 18 : 12 }}>
        {badges.map(({ symbol, tint, title, detail, earned }) => (
          <View key={symbol} accessible accessibilityLabel={`${title}. ${earned ? 'Yutuq ochildi.' : 'Hali ochilmagan.'} ${detail}.`} style={{
            flexBasis: wide ? '22%' : compact ? '100%' : '45%', flexGrow: 1, boxShadow: surfaceShadow,
            backgroundColor: earned ? theme.cream : theme.card, borderRadius: 24,
            borderWidth: 2, borderColor: earned ? theme.peach : theme.card,
            flexDirection: compact ? 'row' : 'column', alignItems: 'center', gap: 8,
            paddingHorizontal: wide ? 18 : 10, paddingVertical: wide ? 20 : 14,
          }}>
            <Medal symbol={symbol} tint={tint} size={wide ? 104 : compact ? 62 : 82} />
            <View style={{ flex: compact ? 1 : undefined, gap: 4, alignSelf: compact ? 'center' : 'stretch' }}>
              <Text style={{ textAlign: compact ? 'left' : 'center', color: theme.ink, fontSize: wide ? 19 : 16, fontWeight: '900' }}>
                {title}
              </Text>
              <Text style={{ textAlign: compact ? 'left' : 'center', color: theme.muted, fontSize: wide ? 15 : 13, fontWeight: '700' }}>
                {detail}
              </Text>
            </View>
            <View style={compact ? undefined : { position: 'absolute', right: 12, top: 12 }}>
              <BadgeStatus earned={earned} />
            </View>
          </View>
        ))}
      </View>}
    </Screen>
  );
}
