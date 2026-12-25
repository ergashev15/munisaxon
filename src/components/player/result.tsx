import { useEffect } from 'react';
import { ScrollView, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { useReducedMotion } from 'react-native-reanimated';
import { Icon } from '@/components/icon';
import { Mascot } from '@/components/mascot';
import { Reveal } from '@/components/player/parts';
import { Button } from '@/components/push';
import { playEffect } from '@/components/speak';
import { Text } from '@/components/text';
import { t } from '@/i18n';
import { theme, tones } from '@/theme';

const pieces = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37) % 100, turn: (i * 83) % 360, delay: (i * 61) % 500, time: 1700 + (i * 97) % 900, size: 9 + (i % 3) * 4,
  color: [theme.action, tones[1].face, tones[3].face, theme.flame, theme.success][i % 5],
}));

/** Coloured confetti falls once when a lesson is finished. */
function Confetti() {
  const { height } = useWindowDimensions();
  if (useReducedMotion()) return null;
  return (
    <View style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {pieces.map((piece, index) => (
        <Animated.View key={index} style={{
          position: 'absolute', top: -20, left: `${piece.left}%`, width: piece.size, height: piece.size, backgroundColor: piece.color, opacity: 0,
          animationName: {
            '0%': { opacity: 1, transform: [{ translateY: 0 }, { rotate: `${piece.turn}deg` }] },
            '80%': { opacity: 1 },
            '100%': { opacity: 0, transform: [{ translateY: height * 0.8 }, { rotate: `${piece.turn + 320}deg` }] },
          },
          animationDuration: piece.time, animationDelay: piece.delay, animationTimingFunction: 'ease-out',
        }} />
      ))}
    </View>
  );
}

export function Result({ xp, accuracy, savesMistakes, streak, sounds, onDone, onAgain }: {
  xp: number; accuracy: number | null; /** Only missed words return in the practice section. */ savesMistakes: boolean; streak: number; sounds: boolean; onDone: () => void; onAgain?: () => void;
}) {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  useEffect(() => { if (sounds) playEffect('finish'); }, [sounds]);
  const facts = [
    { icon: 'star' as const, value: `+${xp}`, label: 'XP' },
    ...(accuracy === null ? [] : [{ icon: 'goal' as const, value: `${accuracy}%`, label: t('Aniqlik') }]),
    { icon: 'flame' as const, value: String(streak), label: t('Ketma-ket kun') },
  ];
  const title = accuracy === 100 ? t('Birorta xato yo‘q!') : accuracy !== null && accuracy < 60 ? t('Yaxshi harakat qilding!') : t('Dars tugadi!');
  return (
    <View style={{ flex: 1, backgroundColor: theme.ground, paddingTop: insets.top, paddingBottom: Math.max(insets.bottom, 18) }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: 22, padding: 20 }}>
        <Mascot size={height < 700 ? 170 : 230} happy />
        <View style={{ gap: 6 }}>
          <Text accessibilityRole="header" style={{ fontSize: 33, lineHeight: 41, fontWeight: '900', textAlign: 'center' }}>{title}</Text>
          {savesMistakes && accuracy !== null && accuracy < 100 && <Text style={{ fontSize: 17, lineHeight: 24, color: theme.muted, textAlign: 'center' }}>{t('Xato qilgan so‘zlaring mashq bo‘limida kutib turadi.')}</Text>}
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', columnGap: 30, rowGap: 12 }}>
          {facts.map((fact, index) => (
            <Reveal key={fact.label} delay={200 + index * 70}>
              <View accessible style={{ alignItems: 'center' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                  <Icon name={fact.icon} size={29} />
                  <Text style={{ fontSize: 27, lineHeight: 35, fontWeight: '900', fontVariant: ['tabular-nums'] }}>{fact.value}</Text>
                </View>
                <Text style={{ fontSize: 15, color: theme.muted, fontWeight: '700' }}>{fact.label}</Text>
              </View>
            </Reveal>
          ))}
        </View>
      </ScrollView>
      <View style={{ width: '100%', maxWidth: 480, alignSelf: 'center', paddingHorizontal: 20, gap: 10 }}>
        <Button label={t('Davom etish')} onPress={onDone} />
        {onAgain && <Button label={t('Yana bir marta')} look="quiet" onPress={onAgain} />}
      </View>
      <Confetti />
    </View>
  );
}
