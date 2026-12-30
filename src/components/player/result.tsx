import { useEffect } from 'react';
import { Image, ScrollView, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { useReducedMotion } from 'react-native-reanimated';
import { Icon } from '@/components/icon';
import { Kitten, SadKitten } from '@/components/kitten';
import { Reveal } from '@/components/player/parts';
import { Button, Push } from '@/components/push';
import { playEffect } from '@/components/speak';
import { Text } from '@/components/text';
import { cheapestFood, isCaredFor, shopItems, starsLeft, thing } from '@/data/cat-home';
import { metWords } from '@/data/review';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';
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

/** What the new stars are good for: food for the hungry kitten, or the next thing for its room. */
function CatInvite({ onCat }: { onCat: () => void }) {
  const { progress, stats: { xp, home, reviewSchedule } } = useProgress();
  const met = metWords(progress, reviewSchedule);
  const stars = starsLeft(xp, home);
  const hungry = !isCaredFor(home, 'food') && stars >= cheapestFood(met);
  const item = shopItems.find(({ key, price }) => met[key] && !home.owned.includes(key) && price <= stars);
  if (!hungry && !item) return null;
  return (
    <Push onPress={onCat} border={theme.line} outer={{ width: '100%', maxWidth: 440 }} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14 }}>
      {hungry || !item ? <SadKitten height={64} /> : <Image source={item.image} accessible={false} resizeMode="contain" style={{ width: 60, height: 60 }} />}
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={{ fontSize: 19, lineHeight: 26, fontWeight: '900' }}>{hungry || !item ? 'I am hungry.' : thing(item.key).english}</Text>
        <Text style={{ fontSize: 16, lineHeight: 23, color: theme.muted }}>{hungry ? t('Yulduzlaringga menga taom ol!') : t('Mushukcha uyiga olasanmi?')}</Text>
      </View>
      <Icon name="chevron" size={20} color={theme.brand} />
    </Push>
  );
}

export function Result({ xp, accuracy, streak, sounds, onDone, onAgain, onCat, next, enough }: {
  xp: number; accuracy: number | null; streak: number; sounds: boolean; onDone: () => void; /** To the kitten, to spend the stars. */ onCat: () => void; onAgain?: () => void; next?: { title: string; open: () => void }; /** New lessons of today, once that is enough for one day. */ enough?: number;
}) {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  useEffect(() => { if (sounds) playEffect('finish'); }, [sounds]);
  const facts = [
    { icon: 'star' as const, value: `+${xp}`, label: t('Yulduzlar') },
    ...(accuracy === null ? [] : [{ icon: 'goal' as const, value: `${accuracy}%`, label: t('Aniqlik') }]),
    { icon: 'flame' as const, value: String(streak), label: t('Ketma-ket kun') },
  ];
  const title = accuracy === 100 ? t('Birorta xato yo‘q!') : accuracy !== null && accuracy < 60 ? t('Yaxshi harakat qilding!') : t('Dars tugadi!');
  return (
    <View style={{ flex: 1, backgroundColor: theme.ground, paddingTop: insets.top, paddingBottom: Math.max(insets.bottom, 18) }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: 22, padding: 20 }}>
        <View style={{ marginTop: 30 }}><Kitten height={height < 700 ? 140 : 180} mood={enough ? 'sleepy' : accuracy !== null && accuracy < 60 ? 'cheer' : 'finished'} /></View>
        <View style={{ gap: 6 }}>
          <Text accessibilityRole="header" style={{ fontSize: 33, lineHeight: 41, fontWeight: '900', textAlign: 'center' }}>{title}</Text>
          {!!enough && <Text style={{ fontSize: 17, lineHeight: 25, fontWeight: '700', textAlign: 'center', maxWidth: 420 }}>{t('Bugun {n} ta yangi dars o‘rganding, bu yetarli. Dam olsang, so‘zlar yaxshiroq esda qoladi.', { n: enough })}</Text>}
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
        <CatInvite onCat={onCat} />
      </ScrollView>
      <View style={{ width: '100%', maxWidth: 480, alignSelf: 'center', paddingHorizontal: 20, gap: 10 }}>
        {/* After enough new lessons, resting comes first; going on stays possible. */}
        {enough && <Button label={t('Bugunga yetarli')} onPress={onDone} />}
        {next && <Button label={t('Keyingi dars: {title}', { title: next.title })} look={enough ? 'quiet' : 'main'} onPress={next.open} />}
        {!enough && <Button label={next ? t('Bosh sahifaga') : t('Davom etish')} look={next ? 'quiet' : 'main'} onPress={onDone} />}
        {onAgain && <Button label={t('Yana bir marta')} look="quiet" onPress={onAgain} />}
      </View>
      <Confetti />
    </View>
  );
}
