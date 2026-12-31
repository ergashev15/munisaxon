import { useEffect, useState } from 'react';
import { Image, ScrollView, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { useReducedMotion } from 'react-native-reanimated';
import { Icon } from '@/components/icon';
import { Kitten, SadKitten } from '@/components/kitten';
import { giftName, LevelBar } from '@/components/level-bar';
import { Reveal } from '@/components/player/parts';
import { Button, Push } from '@/components/push';
import { playEffect } from '@/components/speak';
import { Text } from '@/components/text';
import { WordPicture } from '@/components/word-picture';
import { cares, cheapestFood, goods, isCaredFor, lineOf, starsLeft, thing } from '@/data/cat-home';
import { nextNode } from '@/data/curriculum';
import { prizeOf } from '@/data/house';
import { levelGifts, type Gift } from '@/data/level-gifts';
import { metWords } from '@/data/review';
import { EXAM_PASS, learnerLevel, type Earned } from '@/data/stars';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';
import { theme, tones, ui } from '@/theme';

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
function CatInvite({ onCat }: { onCat: (room?: string) => void }) {
  const { progress, stats } = useProgress();
  const { xp, home, reviewSchedule } = stats;
  const met = metWords(progress, reviewSchedule);
  const stars = starsLeft(xp, home);
  const hungry = !isCaredFor(home, 'food') && stars >= cheapestFood(met);
  const item = goods.find(({ key, price }) => met[key] && !home.owned.includes(key) && price <= stars);
  if (!hungry && !item) return null;
  return (
    <Push onPress={() => onCat()} border={theme.line} outer={{ width: '100%', maxWidth: 440 }} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 14, paddingVertical: 8 }}>
      {hungry || !item ? <SadKitten height={54} /> : <Image source={item.image} accessible={false} resizeMode="contain" style={{ width: 54, height: 54, borderRadius: 12 }} />}
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={{ fontSize: 19, lineHeight: 26, fontWeight: '900' }}>{hungry || !item ? lineOf(cares[0], { progress, stats }).ask : thing(item.key).english}</Text>
        <Text style={{ fontSize: 16, lineHeight: 23, color: theme.muted }}>{hungry ? t('Yulduzlaringga menga taom ol!') : t('Mushukcha uyiga olasanmi?')}</Text>
      </View>
      <Icon name="chevron" size={20} color={theme.brand} />
    </Push>
  );
}

/** What a passed exam has brought for the kitten's house. */
function Prize({ exam, onCat }: { exam: string; onCat: (room?: string) => void }) {
  const prize = prizeOf(exam);
  if (!prize) return null;
  return (
    <Push onPress={() => onCat(prize.room.id)} accessibilityLabel={`${t('Mushukchaga sovg‘a')}: ${t(prize.piece.own!)}`} border={theme.actionEdge} face={theme.actionSoft} outer={{ width: '100%', maxWidth: 440 }} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 12 }}>
      <Image source={prize.piece.image} accessible={false} resizeMode="contain" style={{ width: 72, height: 72 }} />
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={{ ...ui.type.label, fontWeight: '700', color: theme.muted }}>{t('Mushukchaga sovg‘a')}</Text>
        <Text style={{ ...ui.type.card, fontWeight: '900' }}>{t(prize.piece.own!)}</Text>
      </View>
      <Icon name="chevron" size={20} color={theme.brand} />
    </Push>
  );
}

const giftLabel = (kind: Gift['kind']) => ({ game: t('Yangi o‘yin'), story: t('Yangi hikoya'), talk: t('Yangi suhbat'), badge: t('Yangi nishon') })[kind];

/** What the new level has opened; it can be tried at once. */
function Gifts({ gifts, onOpen }: { gifts: Gift[]; onOpen: (id: string) => void }) {
  return (
    <View style={{ width: '100%', maxWidth: 440, gap: 10 }}>
      {gifts.map((gift) => {
        const badge = gift.kind === 'badge';
        const row = <>
          {badge ? <Icon name="star" size={48} /> : <WordPicture imageKey={gift.coverKey} size={56} tinted />}
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={{ ...ui.type.label, fontWeight: '700', color: theme.muted }}>{giftLabel(gift.kind)}</Text>
            <Text style={{ ...ui.type.card, fontWeight: '900' }}>{badge ? t('Yutuqlarim') : giftName(gift)}</Text>
          </View>
        </>;
        const style = { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 12 } as const;
        return badge ? <View key="badge" accessible style={{ ...style, borderRadius: 18, borderWidth: 2, borderColor: theme.actionEdge, backgroundColor: theme.actionSoft }}>{row}</View>
          : <Push key={gift.id} onPress={() => onOpen(gift.id)} accessibilityLabel={`${giftLabel(gift.kind)}: ${giftName(gift)}`} border={theme.actionEdge} face={theme.actionSoft} style={style}>{row}<Icon name="chevron" size={20} color={theme.brand} /></Push>;
      })}
    </View>
  );
}

/** Between the parts of the page. */
const GAP = 14;

export function Result({ earned, accuracy, streak, sounds, onDone, onAgain, onCat, onOpen, next, enough, onPractice, onFix, note, exam }: {
  /** The exam that was passed. */ exam?: string;
  /** To the mistakes of an exam that was not passed. */ onFix?: () => void; /** One more line under the title. */ note?: string;
  /** To the tasks of this day, while some are left. */ onPractice?: () => void;
  earned: Earned; accuracy: number | null; streak: number; sounds: boolean; onDone: () => void; /** To the kitten, to spend the stars. */ onCat: (room?: string) => void; /** Starts what the new level has opened. */ onOpen: (id: string) => void; onAgain?: () => void; next?: { title: string; open: () => void }; /** New lessons of today, once that is enough for one day. */ enough?: number;
}) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const small = height < 760;
  /** On the smallest phones the three numbers still stand in one row. */
  const tiny = width < 350;
  /** The kitten takes the height that the rest leaves free, so that the page needs no scrolling. */
  const [free, setFree] = useState(0);
  const [rest, setRest] = useState(0);
  const kitten = free && rest ? Math.min(200, Math.max(60, free - rest - GAP - 24)) : 110;
  const { progress, stats, start } = useProgress();
  const learner = { start, progress, stats };
  const from = learnerLevel(stats.xp - earned.stars).level;
  const gifts = earned.level ? Array.from({ length: earned.level - from }, (_, index) => levelGifts(from + 1 + index, learner)).flat() : [];
  /** One new thing is enough to look at; a badge only when nothing else opened. */
  const gift = exam ? undefined : gifts.find((item) => item.kind !== 'badge') ?? gifts[0];
  useEffect(() => { if (sounds) playEffect('finish'); }, [sounds]);
  const facts = [
    { icon: 'star' as const, value: `+${earned.stars}`, label: t('Yulduzlar') },
    ...(accuracy === null ? [] : [{ icon: 'goal' as const, value: `${accuracy}%`, label: t('Aniqlik') }]),
    { icon: 'flame' as const, value: String(streak), label: t('Ketma-ket kun') },
  ];
  const failed = earned.exam === 'failed';
  const title = earned.exam === 'passed' ? t('Sinovdan o‘tding!') : failed ? t('Yana bir urinib ko‘r') : earned.level ? t('{n}-darajaga chiqding!', { n: earned.level }) : accuracy === 100 ? t('Birorta xato yo‘q!') : accuracy !== null && accuracy < 60 ? t('Yaxshi harakat qilding!') : t('Dars tugadi!');
  return (
    <View style={{ flex: 1, backgroundColor: theme.ground, paddingTop: insets.top, paddingBottom: Math.max(insets.bottom, 18) }}>
      <ScrollView showsVerticalScrollIndicator={false} onLayout={({ nativeEvent }) => setFree(nativeEvent.layout.height)} contentContainerStyle={{ flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: GAP, paddingHorizontal: 20, paddingVertical: tiny ? 2 : 12 }}>
        <Kitten height={kitten} mood={earned.level || earned.exam === 'passed' ? 'levelUp' : earned.streakGrew ? 'streak' : enough ? 'sleepy' : accuracy !== null && accuracy < 60 ? 'cheer' : 'finished'} />
        <View onLayout={({ nativeEvent }) => setRest(nativeEvent.layout.height)} style={{ width: '100%', alignItems: 'center', gap: tiny ? 8 : GAP }}>
        <View style={{ gap: 6 }}>
          <Text accessibilityRole="header" style={{ fontSize: small ? 26 : 30, lineHeight: small ? 33 : 38, fontWeight: '900', textAlign: 'center' }}>{title}</Text>
          {!!note && <Text style={{ fontSize: 17, lineHeight: 25, fontWeight: '700', textAlign: 'center', maxWidth: 420 }}>{note}</Text>}
          {failed && <Text style={{ fontSize: 17, lineHeight: 25, fontWeight: '700', textAlign: 'center', maxWidth: 420 }}>{t('Sinovdan o‘tish uchun {n}% kerak.', { n: EXAM_PASS * 100 })}</Text>}
          {earned.tired && !failed && !!nextNode(start, { progress, stats }) && <Text style={{ fontSize: 17, lineHeight: 25, fontWeight: '700', textAlign: 'center', maxWidth: 420 }}>{t('Yangi dars ko‘proq yulduz beradi.')}</Text>}
          {!!enough && <Text style={{ fontSize: 17, lineHeight: 25, fontWeight: '700', textAlign: 'center', maxWidth: 420 }}>{t('Bugun {n} ta yangi dars o‘rganding, bu yetarli. Dam olsang, so‘zlar yaxshiroq esda qoladi.', { n: enough })}</Text>}
        </View>
        {exam && <Prize exam={exam} onCat={onCat} />}
        {gift && <Gifts gifts={[gift]} onOpen={onOpen} />}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', columnGap: tiny ? 8 : 16, rowGap: 12 }}>
          {facts.map((fact, index) => (
            <Reveal key={fact.label} delay={200 + index * 70}>
              <View accessible style={{ alignItems: 'center' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                  <Icon name={fact.icon} size={tiny ? 20 : 29} />
                  <Text style={{ fontSize: tiny ? 20 : 27, lineHeight: tiny ? 26 : 35, fontWeight: '900', fontVariant: ['tabular-nums'] }}>{fact.value}</Text>
                </View>
                <Text style={{ fontSize: tiny ? 12 : 15, color: theme.muted, fontWeight: '700' }}>{fact.label}</Text>
              </View>
            </Reveal>
          ))}
        </View>
        {!gift && !exam && !failed && <View style={{ width: '100%', maxWidth: 440, gap: 10, padding: 12, borderRadius: 18, borderWidth: 2, borderColor: theme.line, backgroundColor: theme.card }}>
          <LevelBar />
        </View>}
        {!gift && !exam && !failed && <CatInvite onCat={onCat} />}
        </View>
      </ScrollView>
      <View style={{ width: '100%', maxWidth: 480, alignSelf: 'center', paddingHorizontal: 20, gap: 10 }}>
        {/* After enough new lessons, resting comes first; going on stays possible. */}
        {failed && onFix && <Button label={t('Xatolarni takrorlash')} onPress={onFix} />}
        {onPractice && !failed && <Button label={t('Bugungi mashq')} onPress={onPractice} />}
        {enough && !failed && <Button label={t('Bugunga yetarli')} look={onPractice ? 'quiet' : 'main'} onPress={onDone} />}
        {next && !failed && !(enough && onPractice) && <Button label={t('Keyingi dars: {title}', { title: next.title })} look={enough || onPractice ? 'quiet' : 'main'} onPress={next.open} />}
        {(failed || (!enough && !(next && onPractice))) && <Button label={next || failed ? t('Bosh sahifaga') : t('Davom etish')} look={next || onPractice || failed ? 'quiet' : 'main'} onPress={onDone} />}
        {onAgain && !failed && <Button label={t('Yana bir marta')} look="quiet" onPress={onAgain} />}
      </View>
      <Confetti />
    </View>
  );
}
