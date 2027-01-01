import { useEffect, useState } from 'react';
import { useWindowDimensions, View } from 'react-native';
import Animated, { useReducedMotion, type CSSAnimationKeyframes } from 'react-native-reanimated';
import { AudioModule, RecordingPresets, setAudioModeAsync, useAudioPlayer, useAudioRecorder, useAudioRecorderState } from 'expo-audio';
import { Icon } from '@/components/icon';
import { Kitten } from '@/components/kitten';
import { Lines, ListenKey, PromptView, Reveal, StepBody, StepTitle, type Status } from '@/components/player/parts';
import { LetterPicture } from '@/components/letter-picture';
import { AnswerBadge, Button, Push } from '@/components/push';
import { speak, stopSpeaking } from '@/components/speak';
import { Text } from '@/components/text';
import { WordPicture } from '@/components/word-picture';
import { plain, shuffle, type Step } from '@/data/session';
import { t } from '@/i18n';
import { theme } from '@/theme';

export type StepProps = {
  status: Status;
  /** Reports the current answer: right, wrong or not ready. `now` checks it at once. */
  onAnswer: (ok: boolean | null, now?: boolean) => void;
  onMistake: (key: string) => void;
  /** Small children do not need a separate "check" press. */
  instant: boolean;
  /** The exit question is open. */
  paused: boolean;
};

const shake: CSSAnimationKeyframes = {
  '0%': { transform: [{ translateX: 0 }] }, '25%': { transform: [{ translateX: -6 }] }, '50%': { transform: [{ translateX: 5 }] },
  '75%': { transform: [{ translateX: -3 }] }, '100%': { transform: [{ translateX: 0 }] },
};

function useShake(active: boolean) {
  const reducedMotion = useReducedMotion();
  return { animationName: active && !reducedMotion ? shake : 'none' as const, animationDuration: 260 };
}

const isWeb = process.env.EXPO_OS === 'web';

/** Number keys pick an option on a computer. */
function useNumberKeys(count: number, enabled: boolean, pick: (index: number) => void) {
  useEffect(() => {
    if (!isWeb || !enabled) return;
    const listen = (event: KeyboardEvent) => {
      const index = Number(event.key) - 1;
      if (index >= 0 && index < count) pick(index);
    };
    window.addEventListener('keydown', listen);
    return () => window.removeEventListener('keydown', listen);
  });
}

/** `say`: the learner says the word; the picture is smaller, to leave room for the buttons. */
export function WordStep({ step, say }: { step: Extract<Step, { kind: 'word' }>; say?: boolean }) {
  const { width, height } = useWindowDimensions();
  const { word, imageKey } = step;
  const size = Math.min(width * 0.6, say ? (height < 740 ? 120 : 170) : height < 740 ? 170 : 250);
  useEffect(() => { speak(word.english); }, [word.english]);
  return (
    <View style={{ flexGrow: 1, gap: 18 }}>
      <StepBody>
      <StepTitle>{say ? t('So‘zni ayt') : t('Yangi so‘z')}</StepTitle>
      <View style={{ backgroundColor: theme.card, borderRadius: 30, borderWidth: 2, borderColor: theme.line, overflow: 'hidden', alignItems: 'center', paddingTop: 24, paddingBottom: 22, gap: 14 }}>
        {!!imageKey && <WordPicture imageKey={imageKey} size={size} label={t(word.uzbek)} />}
        {!!word.definition
          && <Text style={{ fontSize: 19, lineHeight: 28, fontWeight: '700', color: theme.muted, textAlign: 'center', paddingHorizontal: 24, paddingVertical: imageKey ? 0 : 26 }}>{word.definition}</Text>}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 18 }}>
          <ListenKey text={word.english} size={56} />
          <View style={{ flexShrink: 1 }}>
            <Text style={{ fontSize: word.english.length > 10 ? 30 : 38, lineHeight: 46, fontWeight: '900' }}>{word.english}</Text>
            <Text style={{ fontSize: 20, lineHeight: 27, fontWeight: '700', color: theme.muted }}>{t(word.uzbek)}</Text>
          </View>
        </View>
      </View>
      </StepBody>
    </View>
  );
}

export function LetterStep({ step: { letter: item } }: { step: Extract<Step, { kind: 'letter' }> }) {
  const { width, height } = useWindowDimensions();
  const { letter, word, uzbek } = item;
  useEffect(() => { speak([letter, word]); }, [letter, word]);
  return (
    <View style={{ flexGrow: 1, gap: 18 }}>
      <StepBody>
      <StepTitle>{t('Yangi harf')}</StepTitle>
      <View style={{ backgroundColor: theme.card, borderRadius: 30, borderWidth: 2, borderColor: theme.line, overflow: 'hidden', alignItems: 'center', paddingTop: 14, paddingBottom: 22, gap: 12 }}>
        <Text maxFontSizeMultiplier={1.1} style={{ fontSize: 92, lineHeight: 116, fontWeight: '900', color: theme.brand }}>{letter} {letter.toLowerCase()}</Text>
        <LetterPicture item={item} size={Math.min(width * 0.45, height < 740 ? 120 : 180)} />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 18 }}>
          <ListenKey text={[letter, word]} size={56} />
          <View style={{ flexShrink: 1 }}>
            <Text style={{ fontSize: 32, lineHeight: 41, fontWeight: '900' }}>{word}</Text>
            <Text style={{ fontSize: 20, lineHeight: 27, fontWeight: '700', color: theme.muted }}>{t(uzbek)}</Text>
          </View>
        </View>
      </View>
      </StepBody>
    </View>
  );
}

export function TipStep({ step }: { step: Extract<Step, { kind: 'tip' }> }) {
  return (
    <View style={{ gap: 18 }}>
      <StepTitle>{step.title}</StepTitle>
      <View style={{ backgroundColor: theme.brand, borderRadius: 24, padding: 22 }}>
        <Text style={{ color: theme.action, fontSize: 25, lineHeight: 34, fontWeight: '900' }}>{step.pattern}</Text>
      </View>
      <Text style={{ fontSize: 18, lineHeight: 27, fontWeight: '700' }}>{step.text}</Text>
      {step.examples.map((item) => (
        <View key={item.en} style={{ flexDirection: 'row', gap: 14, alignItems: 'center' }}>
          {item.scenes && <View style={{ backgroundColor: theme.card, borderRadius: 16, borderWidth: 2, borderColor: theme.line, padding: 4 }}><WordPicture imageKey={item.scenes[0]} size={88} /></View>}
          <ListenKey text={item.en} size={46} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 19, lineHeight: 26, fontWeight: '900' }}>{item.en}</Text>
            <Text style={{ fontSize: 16, lineHeight: 23, color: theme.muted }}>{t(item.uz)}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

/** What a story or talk says for the first time. */
export function NewStep({ step }: { step: Extract<Step, { kind: 'new' }> }) {
  return (
    <View style={{ gap: 14 }}>
      <StepTitle>{step.title}</StepTitle>
      {step.words.map(({ english, uzbek }) => (
        <View key={english} style={{ flexDirection: 'row', gap: 14, alignItems: 'center' }}>
          <ListenKey text={english} size={46} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 19, lineHeight: 26, fontWeight: '900' }}>{english}</Text>
            <Text style={{ fontSize: 16, lineHeight: 23, color: theme.muted }}>{t(uzbek)}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

export function ReadStep({ step }: { step: Extract<Step, { kind: 'read' }> }) {
  return (
    <View style={{ gap: 18 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={{ flex: 1, minWidth: 0 }}><StepTitle>{step.title}</StepTitle></View>
        <Kitten mood="reading" height={76} />
      </View>
      <Lines lines={step.lines} />
    </View>
  );
}

export function ChoiceStep({ step, status, onAnswer, instant, paused }: StepProps & { step: Extract<Step, { kind: 'choice' }> }) {
  const { width, height } = useWindowDimensions();
  const [selected, setSelected] = useState<string | null>(null);
  const memory = step.prompt.memory;
  const [hidden, setHidden] = useState(!memory);
  const reaction = useShake(status === 'wrong');
  const locked = status !== 'idle';
  const picture = step.layout !== 'text';

  function pick(id: string) {
    if (locked) return;
    setSelected(id);
    // Enter should now check the answer, not press the same option again.
    if (isWeb) (document.activeElement as HTMLElement | null)?.blur();
    onAnswer(id === step.answer, instant);
  }
  useNumberKeys(step.options.length, hidden && !locked && !paused, (index) => pick(step.options[index].id));

  const wide = Math.min(width, 640);
  const columns = picture ? (step.options.length === 4 || (step.layout === 'picture' && width < 600 && height >= 740) ? 2 : 3) : 1;
  const cell = (wide - 40 - (columns - 1) * 12) / columns;
  const imageSize = Math.min(cell - 24, height < 740 ? 104 : 140);

  return (
    <View style={{ flexGrow: 1, gap: 20 }}>
      <StepBody>
      {!step.prompt.lines && <StepTitle>{memory && !hidden ? t('Rasmlarni eslab qol') : step.title}</StepTitle>}
      {memory ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 14, backgroundColor: theme.card, borderRadius: 26, borderWidth: 2, borderColor: theme.line, padding: 16 }}>
          {memory.map((key) => {
            const size = Math.min(120, (wide - 100) / Math.min(memory.length, 3));
            return hidden && !locked && key.endsWith(`:${step.answer}`)
              ? <View key={key} style={{ width: size, height: size, borderRadius: 22, backgroundColor: theme.actionSoft, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: 44, fontWeight: '900', color: theme.berry }}>?</Text>
              </View>
              : <WordPicture key={key} imageKey={key} size={size} still />;
          })}
        </View>
      ) : <PromptView prompt={step.prompt} />}
      {/* After a text the question stands right above its answers, where the eye goes next. */}
      {step.prompt.lines && <StepTitle>{step.title}</StepTitle>}
      {!hidden && <Button label={t('Yashirish')} onPress={() => setHidden(true)} />}
      {hidden && <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
        {step.options.map((option, index) => {
          const active = selected === option.id;
          const right = locked && option.id === step.answer;
          const wrong = status === 'wrong' && active;
          const colors = right ? [theme.successSoft, theme.success] : wrong ? [theme.errorSoft, theme.error] : active ? [theme.actionSoft, theme.actionEdge] : [theme.card, theme.line];
          return (
            <Animated.View key={option.id} style={[{ width: picture ? cell : '100%' }, wrong ? reaction : undefined]}>
              <Push disabled={locked} onPress={() => pick(option.id)} accessibilityLabel={option.label} accessibilityState={{ selected: active, disabled: locked }}
                face={picture ? theme.card : colors[0]} border={colors[1]}
                style={picture
                  ? { alignItems: 'center', justifyContent: 'center', paddingVertical: 12, overflow: 'hidden' }
                  : { minHeight: 58, flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 14, paddingVertical: 10 }}>
                {step.layout === 'letter' ? <Text style={{ fontSize: 46, lineHeight: 60, fontWeight: '900', color: theme.brand }}>{option.label}</Text>
                  : picture ? <><WordPicture imageKey={option.imageKey!} size={imageSize} still />{(right || wrong) && <AnswerBadge right={right} />}</> : <>
                  <View style={{ width: 30, height: 30, borderRadius: 10, borderWidth: 2, borderColor: colors[1], alignItems: 'center', justifyContent: 'center' }}>
                    {right ? <Icon name="check" size={17} color={theme.success} /> : wrong ? <Icon name="close" size={17} color={theme.error} />
                      : <Text style={{ fontSize: 14, lineHeight: 18, fontWeight: '900', color: theme.muted }}>{index + 1}</Text>}
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 18, lineHeight: 25, fontWeight: '800' }}>{option.label}</Text>
                    {option.detail && <Text style={{ fontSize: 15, lineHeight: 21, color: theme.muted }}>{option.detail}</Text>}
                  </View>
                </>}
              </Push>
            </Animated.View>
          );
        })}
      </View>}
      </StepBody>
    </View>
  );
}

export function BuildStep({ step, status, onAnswer }: StepProps & { step: Extract<Step, { kind: 'build' }> }) {
  const [chosen, setChosen] = useState<number[]>([]);
  const reaction = useShake(status === 'wrong');
  const locked = status !== 'idle';
  const letters = step.joiner === '';
  const size = letters ? { minWidth: 46, minHeight: 50, paddingHorizontal: 10 } : { minHeight: 48, paddingHorizontal: 15 };
  const needed = plain(letters ? step.say! : step.solution);

  function change(next: number[]) {
    setChosen(next);
    const built = plain(next.map((index) => step.tiles[index]).join(step.joiner));
    onAnswer(next.length ? built === needed : null);
  }

  const tile = (index: number, onPress: () => void, colors = [theme.card, theme.line]) => (
    <Push onPress={onPress} disabled={locked} accessibilityLabel={step.tiles[index]} face={colors[0]} border={colors[1]} radius={14}
      style={{ ...size, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: letters ? 23 : 18, lineHeight: letters ? 29 : 25, fontWeight: '800' }}>{step.tiles[index]}</Text>
    </Push>
  );
  const answerColors = status === 'right' ? [theme.successSoft, theme.success] : status === 'wrong' ? [theme.errorSoft, theme.error] : undefined;

  return (
    <View style={{ flexGrow: 1, gap: 20 }}>
      <StepBody>
      <StepTitle>{step.title}</StepTitle>
      <PromptView prompt={step.prompt} />
      <Animated.View style={[{
        minHeight: 72, borderTopWidth: 2, borderBottomWidth: 2, borderColor: theme.line, paddingVertical: 8,
        flexDirection: 'row', flexWrap: 'wrap', gap: letters ? 6 : 8, alignItems: 'center', justifyContent: letters ? 'center' : 'flex-start',
      }, reaction]}>
        {chosen.map((index, position) => <Reveal key={index}>{tile(index, () => change(chosen.filter((_, i) => i !== position)), answerColors)}</Reveal>)}
      </Animated.View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 9, justifyContent: 'center' }}>
        {step.tiles.map((label, index) => chosen.includes(index)
          ? <View key={index} style={{ paddingBottom: 4 }}><View style={{ ...size, borderRadius: 14, backgroundColor: theme.line, justifyContent: 'center' }}>
            <Text style={{ fontSize: letters ? 23 : 18, lineHeight: letters ? 29 : 25, fontWeight: '800', opacity: 0 }} aria-hidden>{label}</Text>
          </View></View>
          : <View key={index}>{tile(index, () => change([...chosen, index]))}</View>)}
      </View>
      </StepBody>
    </View>
  );
}

export function PairsStep({ step, status, onAnswer, onMistake }: StepProps & { step: Extract<Step, { kind: 'pairs' }> }) {
  const [columns] = useState(() => ({ english: shuffle(step.pairs), uzbek: shuffle(step.pairs) }));
  const [picked, setPicked] = useState<{ side: 'english' | 'uzbek'; key: string } | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [miss, setMiss] = useState<string[]>([]);
  const reaction = useShake(miss.length > 0);

  useEffect(() => {
    if (!miss.length) return;
    const timer = setTimeout(() => setMiss([]), 550);
    return () => clearTimeout(timer);
  }, [miss]);

  function pick(side: 'english' | 'uzbek', key: string, english: string) {
    if (side === 'english') speak(english);
    if (!picked || picked.side === side) { setPicked({ side, key }); setMiss([]); return; }
    setPicked(null);
    if (picked.key !== key) {
      setMiss([`${picked.side}:${picked.key}`, `${side}:${key}`]);
      onMistake(side === 'english' ? key : picked.key);
      return;
    }
    const next = [...matched, key];
    setMatched(next);
    if (next.length === step.pairs.length) onAnswer(true, true);
  }

  return (
    <View style={{ flexGrow: 1, gap: 22 }}>
      <StepBody>
      <StepTitle>{step.title}</StepTitle>
      <View style={{ flexDirection: 'row', gap: 14 }}>
        {(['english', 'uzbek'] as const).map((side) => (
          <View key={side} style={{ flex: 1, gap: 12 }}>
            {columns[side].map((pair) => {
              const done = matched.includes(pair.key);
              const active = picked?.side === side && picked.key === pair.key;
              const wrong = miss.includes(`${side}:${pair.key}`);
              const colors = done ? [theme.successSoft, theme.successSoft] : wrong ? [theme.errorSoft, theme.error] : active ? [theme.actionSoft, theme.actionEdge] : [theme.card, theme.line];
              return (
                <Animated.View key={pair.key} style={wrong ? reaction : undefined}>
                  <Push disabled={done || status !== 'idle'} onPress={() => pick(side, pair.key, pair.english)} face={colors[0]} border={colors[1]}
                    accessibilityState={{ selected: active, disabled: done }} style={{ minHeight: 58, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8, paddingVertical: 8 }}>
                    <Text style={{ fontSize: pair[side].length > 13 ? 16 : 18, lineHeight: 23, fontWeight: '800', textAlign: 'center', color: done ? theme.success : theme.ink }}>{pair[side]}</Text>
                  </Push>
                </Animated.View>
              );
            })}
          </View>
        ))}
      </View>
      </StepBody>
    </View>
  );
}

export function VoiceStep({ step }: { step: Extract<Step, { kind: 'voice' }> }) {
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const { isRecording } = useAudioRecorderState(recorder);
  const player = useAudioPlayer(null);
  const [said, setSaid] = useState(false);
  const [error, setError] = useState('');

  // Leaving the lesson must hand the microphone back.
  useEffect(() => () => { void setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true }).catch(() => {}); }, []);

  async function toggle() {
    try {
      setError('');
      if (isRecording) {
        await recorder.stop();
        setSaid(true);
        await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
        // The learner hears the own voice at once, without looking for a button.
        if (recorder.uri) { stopSpeaking(); player.replace(recorder.uri); player.play(); }
        return;
      }
      stopSpeaking();
      const permission = await AudioModule.requestRecordingPermissionsAsync();
      if (!permission.granted) { setError(t('Mikrofonga ruxsat berilmadi. Qurilma sozlamalaridan ruxsatni yoq.')); return; }
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      await recorder.prepareToRecordAsync();
      recorder.record();
    } catch {
      setError(t('Ovoz yozib bo‘lmadi. Mikrofonni tekshirib, qayta urinib ko‘r.'));
    }
  }

  return (
    <View style={{ gap: 18 }}>
      <WordStep step={{ kind: 'word', word: step.word, imageKey: step.imageKey }} say />
      <Button look={isRecording ? 'error' : 'quiet'} label={isRecording ? t('Aytib bo‘ldim') : said ? t('Qayta aytish') : t('Aytish')} onPress={() => { void toggle(); }}
        icon={<Icon name={isRecording ? 'stop' : 'mic'} size={24} color={isRecording ? theme.card : theme.brand} />} />
      {!!error && <Text accessibilityRole="alert" style={{ color: theme.error, fontSize: 16, fontWeight: '800' }}>{error}</Text>}
    </View>
  );
}
