import { router } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BackHandler, KeyboardAvoidingView, ScrollView, useWindowDimensions, View, type ScrollViewInstance, type ViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { cubicBezier, useReducedMotion, type CSSAnimationKeyframes } from 'react-native-reanimated';
import { SaveOffer } from '@/components/account';
import { Icon } from '@/components/icon';
import { Kitten } from '@/components/kitten';
import type { Status } from '@/components/player/parts';
import { Result } from '@/components/player/result';
import { BuildStep, ChoiceStep, LetterStep, PairsStep, NewStep, ReadStep, TipStep, VoiceStep, WordStep, type StepProps } from '@/components/player/steps';
import { KeepInView } from '@/components/player/words';
import { Button, Push } from '@/components/push';
import { playEffect, speak, stopSpeaking } from '@/components/speak';
import { Text } from '@/components/text';
import { styleOf } from '@/data/curriculum';
import type { Session, Step } from '@/data/session';
import type { Earned } from '@/data/stars';
import { t } from '@/i18n';
import { currentStreak, useProgress } from '@/state/progress';
import { easeOut, theme } from '@/theme';

const isWeb = process.env.EXPO_OS === 'web';
const slide: CSSAnimationKeyframes = { from: { opacity: 0, transform: [{ translateX: 28 }] }, to: { opacity: 1, transform: [{ translateX: 0 }] } };
const rise: CSSAnimationKeyframes = { from: { transform: [{ translateY: '100%' }] }, to: { transform: [{ translateY: '0%' }] } };

const praise = ['Barakalla!', 'Zo‘r!', 'To‘g‘ri!', 'Ajoyib!'];
const isGraded = (step: Step) => step.kind === 'choice' || step.kind === 'build' || step.kind === 'pairs';

function Progress({ value }: { value: number }) {
  return (
    <View accessible accessibilityRole="progressbar" accessibilityLabel={t('Dars jarayoni')} accessibilityValue={{ min: 0, max: 100, now: Math.round(value * 100) }}
      style={{ flex: 1, height: 16, borderRadius: 8, backgroundColor: theme.line, overflow: 'hidden' }}>
      <Animated.View style={{
        width: '100%', height: '100%', borderRadius: 8, backgroundColor: theme.action, transform: [{ translateX: `${(value - 1) * 100}%` }],
        transitionProperty: 'transform', transitionDuration: 320, transitionTimingFunction: cubicBezier(...easeOut),
      }} />
    </View>
  );
}

/** Plays a list of steps: check, feedback, and a second try at the end for everything answered wrongly. */
export function Player({ session, onExit, onAgain, next: following, enough, onPractice, onFix, note }: {
  session: Session; onExit: () => void; onAgain?: () => void; /** The lesson that comes after this one on the path. */ next?: { title: string; open: () => void };
  /** How many new lessons were finished today, once that is enough for one day. */ enough?: number;
  /** To the mistakes of an exam. */ onFix?: () => void; note?: string;
  /** To the other tasks of this day. */ onPractice?: () => void;
}) {
  const insets = useSafeAreaInsets();
  const { width, height, fontScale } = useWindowDimensions();
  const reducedMotion = useReducedMotion();
  const { style, sounds, stats, completeSession, offerAccount, accountOffered } = useProgress();
  /** Where to go after the question about an account. */
  const [offer, setOffer] = useState<(() => void) | null>(null);
  const [queue, setQueue] = useState(session.steps);
  const [position, setPosition] = useState(0);
  const [done, setDone] = useState(0);
  const [status, setStatus] = useState<Status>('idle');
  const [answer, setAnswer] = useState<boolean | null>(null);
  const [combo, setCombo] = useState(0);
  const [missed, setMissed] = useState<string[]>([]);
  const [leaving, setLeaving] = useState(false);
  const [earned, setEarned] = useState<Earned | null>(null);
  const later = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const scroll = useRef<ScrollViewInstance>(null);
  useEffect(() => stopSpeaking, []);
  const offset = useRef(0);
  /** Scrolls only when the line stands outside the part of the page between the bar and the button. */
  const keepInView = useCallback((view: ViewInstance) => view.measureInWindow((_, y, __, size) => {
    const top = insets.top + 70;
    const bottom = height - insets.bottom - 110;
    if (y < top || y + size > bottom) scroll.current?.scrollTo({ y: Math.max(0, offset.current + y + size - bottom + 24), animated: !reducedMotion });
  }), [insets.top, insets.bottom, height, reducedMotion]);

  const step = queue[position];
  const graded = isGraded(step);
  const retry = position >= session.steps.length;

  function miss(key: string) {
    setMissed((current) => (current.includes(key) ? current : [...current, key]));
  }

  function check(ok: boolean | null = answer) {
    if (status !== 'idle' || ok === null) return;
    setStatus(ok ? 'right' : 'wrong');
    if (sounds) playEffect(ok ? 'correct' : 'wrong');
    if (ok) {
      setCombo(combo + 1);
      setDone(done + 1);
    } else {
      setCombo(0);
      if ('key' in step) miss(step.key);
      setQueue([...queue, step]);
    }
    // The answer is heard after the short sound, so the two do not overlap.
    if ('say' in step && step.say) {
      const say = step.say;
      later.current = setTimeout(() => speak(say), sounds ? 450 : 0);
    }
  }
  useEffect(() => () => clearTimeout(later.current), []);

  function next() {
    clearTimeout(later.current);
    stopSpeaking();
    if (!graded) setDone(done + 1);
    if (position + 1 >= queue.length) {
      setEarned(completeSession(session, missed));
      return;
    }
    setPosition(position + 1);
    setStatus('idle');
    setAnswer(null);
    scroll.current?.scrollTo({ y: 0, animated: false });
  }

  const forward = () => (graded && status === 'idle' ? check() : next());
  const canGo = !graded || status !== 'idle' || answer !== null;

  useEffect(() => {
    if (!isWeb || earned !== null) return;
    const listen = (event: KeyboardEvent) => {
      // A focused button already answers Enter by itself.
      const onButton = (event.target as HTMLElement | null)?.getAttribute?.('role') === 'button';
      if (event.key === 'Enter' && canGo && !leaving && !onButton) { event.preventDefault(); forward(); }
      if (event.key === 'Escape') setLeaving(!leaving);
    };
    window.addEventListener('keydown', listen);
    return () => window.removeEventListener('keydown', listen);
  });

  // The Android back button asks first, as the cross does; on the result screen it goes back as usual.
  useEffect(() => {
    if (process.env.EXPO_OS !== 'android' || earned !== null) return;
    const back = BackHandler.addEventListener('hardwareBackPress', () => { setLeaving((open) => !open); return true; });
    return () => back.remove();
  }, [earned]);

  if (earned !== null) {
    const total = session.keys.length;
    if (offer) return <SaveOffer onDone={offer} />;
    const leave = (go: () => void) => { if (!offerAccount) { go(); return; } accountOffered(); setOffer(() => go); };
    return <Result earned={earned} streak={currentStreak(stats)} sounds={sounds} onDone={() => leave(onExit)} exam={earned.exam === 'passed' ? session.id : undefined} onCat={(room) => leave(() => { router.replace('/cat'); if (room) router.push({ pathname: '/room/[id]', params: { id: room } }); })} onOpen={(id) => leave(() => router.replace({ pathname: '/lesson/[id]', params: { id } }))} onAgain={onAgain} enough={enough} note={note} onFix={onFix && (() => leave(onFix))} onPractice={onPractice && (() => leave(onPractice))} next={following && { title: following.title, open: () => leave(following.open) }}
      accuracy={total ? Math.round((total - session.keys.filter((key) => missed.includes(key)).length) / total * 100) : null} />;
  }

  const instant = (styleOf(session.id) ?? style) === 'easy';
  const props: StepProps = {
    status, instant, paused: leaving, onMistake: miss,
    onAnswer: (ok, now) => { setAnswer(ok); if (now) check(ok); },
  };
  const solution = 'solution' in step ? step.solution : '';
  const right = status === 'right';
  const comboText = combo >= 3 ? t('Ketma-ket {n} ta to‘g‘ri!', { n: combo }) : t(praise[position % praise.length]);
  const bar = leaving ? theme.card : right ? theme.successSoft : status === 'wrong' ? theme.errorSoft : theme.ground;
  const sheet = leaving || status !== 'idle';

  return (
    <KeyboardAvoidingView behavior={process.env.EXPO_OS === 'web' ? undefined : 'padding'} style={{ flex: 1, backgroundColor: theme.ground, paddingTop: insets.top }}>
      <View style={{ width: '100%', maxWidth: 860, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingTop: width > 700 ? 22 : 8, paddingBottom: 8 }}>
        <Push onPress={() => setLeaving(true)} accessibilityLabel={t('Darsdan chiqish')} face="transparent" style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="close" size={24} color={theme.muted} />
        </Push>
        <Progress value={done / session.steps.length} />
      </View>
      {/* While the exit question is open, the exercise behind it must not take answers. */}
      <ScrollView ref={scroll} scrollEventThrottle={32} onScroll={(event) => { offset.current = event.nativeEvent.contentOffset.y; }} style={{ pointerEvents: leaving ? 'none' : 'auto' }} aria-hidden={leaving} importantForAccessibility={leaving ? 'no-hide-descendants' : 'auto'} keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1, width: '100%', maxWidth: 640, alignSelf: 'center', paddingHorizontal: 20, paddingTop: 12, paddingBottom: 28, justifyContent: width > 700 ? 'center' : 'flex-start' }}>
        <Animated.View key={position} style={{ flexGrow: width > 700 ? 0 : 1, gap: 8, animationName: reducedMotion || position === 0 ? 'none' : slide, animationDuration: 240, animationTimingFunction: cubicBezier(...easeOut) }}>
          {retry && <Text style={{ color: theme.berry, fontWeight: '900', fontSize: 15 }}>{t('Yana bir urinib ko‘r')}</Text>}
          {step.kind === 'word' && <WordStep step={step} />}
          {step.kind === 'letter' && <LetterStep step={step} />}
          {step.kind === 'tip' && <TipStep step={step} />}
          {step.kind === 'read' && <KeepInView value={keepInView}><ReadStep step={step} /></KeepInView>}
          {step.kind === 'new' && <NewStep step={step} />}
          {step.kind === 'voice' && <VoiceStep step={step} />}
          {step.kind === 'choice' && <ChoiceStep step={step} {...props} />}
          {step.kind === 'build' && <BuildStep step={step} {...props} />}
          {step.kind === 'pairs' && <PairsStep step={step} {...props} />}
        </Animated.View>
      </ScrollView>
      <View style={{ overflow: 'hidden' }}>
        <Animated.View key={leaving ? 'leave' : sheet ? `said-${position}` : 'bar'} style={{
          backgroundColor: bar, borderTopWidth: 2, borderTopColor: sheet ? bar : theme.line, paddingTop: 16, paddingBottom: Math.max(insets.bottom, 16),
          animationName: sheet && !reducedMotion ? rise : 'none', animationDuration: 240, animationTimingFunction: cubicBezier(...easeOut),
        }}>
          <View style={{ width: '100%', maxWidth: 640, alignSelf: 'center', paddingHorizontal: 20, gap: 14 }}>
            {leaving ? <>
              <Text accessibilityRole="alert" style={{ fontSize: 20, lineHeight: 27, fontWeight: '900' }}>{t('Darsdan chiqasanmi? Bu darsdagi natija saqlanmaydi.')}</Text>
              <Button label={t('Darsni davom ettirish')} onPress={() => setLeaving(false)} />
              <Button label={t('Chiqish')} look="quiet" onPress={onExit} />
            </> : <>
              {status !== 'idle' && <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View accessibilityLiveRegion="polite" style={{ flex: 1, minWidth: 0, gap: 3 }}>
                <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
                  <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: right ? theme.success : theme.error, alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name={right ? 'check' : 'close'} size={19} color={theme.card} />
                  </View>
                  <Text style={{ flex: 1, fontSize: 21, lineHeight: 28, fontWeight: '900', color: right ? theme.successEdge : theme.errorEdge }}>{right ? comboText : t('To‘g‘ri javob:')}</Text>
                </View>
                {!!solution && <Text style={{ fontSize: 18, lineHeight: 26, fontWeight: '800', color: right ? theme.successEdge : theme.errorEdge }}>{solution}</Text>}
              </View>
              {width / fontScale >= 300 && <Kitten mood={right ? 'correct' : 'incorrect'} height={68} />}
              </View>}
              {(status !== 'idle' || step.kind !== 'pairs') && !(instant && step.kind === 'choice' && status === 'idle') && (
                <Button label={graded && status === 'idle' ? t('Tekshirish') : t('Davom etish')} disabled={!canGo} onPress={forward}
                  look={right ? 'success' : status === 'wrong' ? 'error' : 'main'} />
              )}
            </>}
          </View>
        </Animated.View>
      </View>
    </KeyboardAvoidingView>
  );
}
