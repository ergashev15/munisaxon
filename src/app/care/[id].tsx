import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, ScrollView, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Both } from '@/components/both';
import { Icon } from '@/components/icon';
import { Kitten, KittenScene } from '@/components/kitten';
import { AnswerBadge, Button, Push } from '@/components/push';
import { playEffect, speak, stopSpeaking } from '@/components/speak';
import { Text } from '@/components/text';
import { WordPicture } from '@/components/word-picture';
import { careRequests, cares, catStage, foodPrice, growsWith, illFilm, isCaredFor, lineOf, requestText, starsLeft } from '@/data/cat-home';
import { heldImages } from '@/data/held-images';
import { metWords } from '@/data/review';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';
import { theme } from '@/theme';

/** The kitten asks for three things in English; the learner hears the word and gives the right one. */
export default function CareScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const care = cares.find((item) => item.id === id);
  const { progress, stats, style, sounds, careForCat, feedCat } = useProgress();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  // Chosen once: what is saved at the end must not change the questions on the screen.
  const [requests] = useState(() => (care ? careRequests(care.id, style, metWords(progress, stats.reviewSchedule), starsLeft(stats.xp, stats.home), stats.home.fed?.keys) : []));
  // Food can be bought again and again; the other care is for once a day.
  const [allowed] = useState(() => !!care && requests.length > 0 && (care.id === 'food' || !isCaredFor(stats.home, care.id)));
  /** The film of the kitten growing, when this care has made it bigger. */
  const [grown, setGrown] = useState<number>();
  const [turn, setTurn] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const done = turn >= requests.length;
  const request = requests[turn];
  const right = !!request && picked === request.target.key;
  const target = request?.target.english;
  const say = request?.say;
  const repeat = (item: typeof request) => speak(item.say ?? [item.target.english, 'Please']);
  const ask = care && lineOf(care, { progress, stats }).ask;

  useEffect(() => {
    if (!allowed || !care) { router.replace('/cat'); return; }
    if (say) speak(say);
    else if (target && ask) speak(turn === 0 ? [ask, target, 'Please'] : [target, 'Please']);
    return stopSpeaking;
  }, [allowed, ask, care, say, target, turn]);

  if (!allowed || !care) return <View style={{ flex: 1, backgroundColor: theme.ground }} />;

  const leave = () => (router.canGoBack() ? router.back() : router.replace('/cat'));
  const pick = (key: string) => {
    if (right) return;
    setPicked(key);
    const ok = key === request.target.key;
    // The right food is paid for the moment it is given; a wrong one costs nothing.
    if (ok && care.id === 'food') feedCat(key);
    if (sounds) playEffect(ok ? 'correct' : 'wrong');
    if (!ok) setTimeout(() => repeat(request), 500);
  };
  const go = () => {
    setPicked(null);
    setTurn(turn + 1);
    if (turn + 1 < requests.length) return;
    const { home } = stats;
    const after = catStage({ ...home, careCount: home.careCount + (growsWith(home, care.id) ? 1 : 0) });
    if (after !== catStage(home)) setGrown(after.grow);
    careForCat(care.id);
    if (sounds) playEffect('finish');
    setTimeout(() => speak(care.id === 'sleep' ? 'Good night!' : 'I am happy, thanks!'), 900);
  };
  const cell = Math.min(168, (Math.min(width, 640) - 52) / 2);
  const scene = height < 700 ? 176 : 250;
  const stage = Math.min(width - 40, scene * 1.5);
  const picture = done ? grown ?? (care.id === 'sleep' ? care.action : require('../../../assets/images/cat/satisfied.webp') as number) : right ? request.film ?? care.action : care.id === 'doctor' && turn === 0 && !picked ? illFilm : null;

  return (
    <View style={{ flex: 1, backgroundColor: theme.ground, paddingTop: insets.top, paddingBottom: Math.max(insets.bottom, 16) }}>
      <Stack.Screen options={{ title: `${t(care.title)} | Jajji English` }} />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 8, width: '100%', maxWidth: 640, alignSelf: 'center' }}>
        <Push onPress={leave} accessibilityLabel={t('Chiqish')} face="transparent" style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="close" size={24} color={theme.muted} />
        </Push>
        <View style={{ flex: 1, flexDirection: 'row', gap: 6 }}>
          {requests.map(({ target: item }, index) => <View key={item.key} style={{ flex: 1, height: 14, borderRadius: 7, backgroundColor: index < turn || (index === turn && right) ? theme.action : theme.line }} />)}
        </View>
        {care.id === 'food' && <View accessible accessibilityLabel={t('{n} yulduz', { n: starsLeft(stats.xp, stats.home) })} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Icon name="star" size={24} /><Text style={{ fontSize: 18, lineHeight: 25, fontWeight: '900' }}>{starsLeft(stats.xp, stats.home)}</Text>
        </View>}
      </View>
      <ScrollView contentContainerStyle={{ flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: 18, paddingHorizontal: 20, paddingTop: 24, paddingBottom: 20 }}>
        <View style={{ width: stage, height: scene, borderRadius: 24, overflow: 'hidden', alignItems: 'center', justifyContent: 'flex-end', paddingBottom: scene * 0.06 }}>
          <Image source={care.scene} accessible={false} resizeMode="cover" style={{ position: 'absolute', left: 0, top: 0, width: stage, height: scene }} />
          {picture ? <KittenScene key={`${turn}-${picture}`} source={picture} size={scene * 0.98} /> : <Kitten key={`${turn}-${picked}`} mood={picked ? 'incorrect' : 'asking'} height={scene * 0.68} />}
          {right && request.held && <Image source={heldImages[request.target.key]} accessible={false} resizeMode="contain" style={{ position: 'absolute', right: stage * 0.05, bottom: scene * 0.05, width: scene * 0.32, height: scene * 0.32 }} />}
        </View>
        {done ? <>
          <Text accessibilityRole="header" style={{ fontSize: 28, lineHeight: 36, fontWeight: '900', textAlign: 'center' }}>{care.id === 'sleep' ? 'Good night!' : 'I am happy, thanks!'}</Text>
          <Text style={{ fontSize: 18, lineHeight: 26, color: theme.muted, textAlign: 'center' }}>{care.id === 'sleep' ? t('Xayrli tun!') : t('Men xursandman, rahmat!')}</Text>
          {!!grown && <Both center english="Look, your kitten grew!" own={t('Qara, mushukchang ulg‘aydi!')} style={{ color: theme.brand }} />}
        </> : <>
          {/* On phones a growing card would stretch over the free height of the page. */}
          <View>
          <View style={{ position: 'absolute', top: -7, alignSelf: 'center', width: 18, height: 18, borderRadius: 3, backgroundColor: theme.card, borderLeftWidth: 2, borderTopWidth: 2, borderColor: theme.line, transform: [{ rotate: '45deg' }], zIndex: 1 }} />
          <Push onPress={() => repeat(request)} accessibilityLabel={say ?? requestText(care.id, request.target.english)} accessibilityHint={t('Eshitish uchun bos')} border={theme.line}
            style={{ flexGrow: 0, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 18, paddingVertical: 12 }}>
            <Icon name="speaker" size={28} color={theme.brand} />
            <View style={{ flexShrink: 1 }}>
              <Text style={{ fontSize: 24, lineHeight: 32, fontWeight: '900' }}>{say ?? requestText(care.id, request.target.english)}</Text>
              {!!picked && <Text accessibilityLiveRegion="polite" style={{ fontSize: 17, lineHeight: 24, color: theme.muted }}>{t(request.uz ?? request.target.uzbek)}</Text>}
            </View>
          </Push>
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12 }}>
            {request.options.map((option) => {
              const chosen = picked === option.key;
              return (
                <Push key={option.key} disabled={right} onPress={() => pick(option.key)} accessibilityLabel={care.id === 'food' ? `${option.english}, ${t('{n} yulduz', { n: foodPrice(option.key) })}` : option.english} accessibilityState={{ selected: chosen, disabled: right }}
                  border={chosen ? (right ? theme.success : theme.error) : theme.line}
                  style={{ width: cell, alignItems: 'center', paddingVertical: 12 }}>
                  <WordPicture imageKey={option.key} size={Math.min(cell - 40, height < 700 ? 84 : 116)} still />
                  {chosen && <AnswerBadge right={right} />}
                  {care.id === 'food' && <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, paddingTop: 6 }}>
                    <Icon name="star" size={18} /><Text style={{ fontSize: 17, lineHeight: 23, fontWeight: '900' }}>{foodPrice(option.key)}</Text>
                  </View>}
                </Push>
              );
            })}
          </View>
        </>}
      </ScrollView>
      <View style={{ paddingHorizontal: 20, width: '100%', maxWidth: 640, alignSelf: 'center' }}>
        <Button label={t('Davom etish')} disabled={!done && !right} onPress={done ? leave : go} look={right ? 'success' : 'main'} />
      </View>
    </View>
  );
}
