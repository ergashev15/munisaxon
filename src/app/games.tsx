import { useEffect, useState } from 'react';
import { View } from 'react-native';
import * as Speech from 'expo-speech';
import { AudioModule, RecordingPresets, setAudioModeAsync, useAudioPlayer, useAudioRecorder, useAudioRecorderState } from 'expo-audio';
import { ActionButton } from '@/components/action-button';
import { speakClearly } from '@/components/speak';
import { ActivityTools, AnswerOption, ListenButton } from '@/components/activity-controls';
import { ActivityList } from '@/components/activity-list';
import { MotionPressable } from '@/components/motion-pressable';
import { Mascot } from '@/components/mascot';
import { Screen, usePageLayout } from '@/components/screen';
import { StudyProgress, StudyTitle, SummaryCard, WordCard } from '@/components/study';
import { Text } from '@/components/text';
import { WordPicture } from '@/components/word-picture';
import { getLesson } from '@/data/lessons';
import { surfaceShadow, theme } from '@/theme';

type Game = 'listen' | 'sentence' | 'missing' | 'chat' | 'voice';
const games: { id: Game; title: string; detail: string; color: string; coverKey: string }[] = [
  { id: 'listen', coverKey: 'music:Headphones', title: 'Mushukchaga yordam ber', detail: 'Ko‘rsatmani tingla va kerakli rasmni tanla', color: '#E7E5FF' },
  { id: 'sentence', coverKey: 'actions:Write', title: 'Gap tuzish', detail: 'So‘zlarni tartib bilan joylashtir', color: '#E1F2E8' },
  { id: 'missing', coverKey: 'things:Ball', title: 'Nima yo‘qoldi?', detail: 'Yashirilgan rasmni eslab top', color: '#FFF0D5' },
  { id: 'chat', coverKey: 'animals:Cat', title: 'Mushukcha bilan suhbat', detail: 'Savollarga mos javob qaytar', color: '#FFE2E7' },
  { id: 'voice', coverKey: 'music:Microphone', title: 'Ovozimni eshitaman', detail: 'So‘zni ayt, yozib ol va eshit', color: '#DDF3F2' },
];
const pictureRounds = [
  { lesson: 'things', prompt: 'Put the ball in the box.', target: 'Quti', answer: 'Ball', options: ['Ball', 'Book', 'Car'] },
  { lesson: 'fruits', prompt: 'Put the banana in the basket.', target: 'Savat', answer: 'Banana', options: ['Banana', 'Pear', 'Grape'] },
  { lesson: 'animals', prompt: 'Put the cat on the mat.', target: 'Gilam', answer: 'Cat', options: ['Cat', 'Dog', 'Bird'] },
];
const sentences = [
  { uzbek: 'Men olmalarni yoqtiraman.', words: ['I', 'like', 'apples'], prompt: 'I like apples.' },
  { uzbek: 'Bu mening mushugim.', words: ['This', 'is', 'my', 'cat'], prompt: 'This is my cat.' },
  { uzbek: 'Menda kitob bor.', words: ['I', 'have', 'a', 'book'], prompt: 'I have a book.' },
];
const chats = [
  { question: 'What is your name?', options: ['My name is Mimi.', 'It is a ball.', 'I am seven.'], answer: 'My name is Mimi.' },
  { question: 'Do you like apples?', options: ['Yes, I like apples.', 'This is my book.', 'It is sunny.'], answer: 'Yes, I like apples.' },
  { question: 'How are you?', options: ['I am happy, thanks!', 'I have a cat.', 'The sky is blue.'], answer: 'I am happy, thanks!' },
];
const voiceWords = [
  { lessonId: 'animals', english: 'Cat' },
  { lessonId: 'things', english: 'Apple' },
  { lessonId: 'things', english: 'Book' },
  { lessonId: 'greetings', english: 'Hello' },
];

function speak(value: string) { speakClearly(value, 0.78); }

export default function GamesScreen() {
  const { available, gutter } = usePageLayout();
  const [game, setGame] = useState<Game | null>(null);
  const [round, setRound] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [selectedPicture, setSelectedPicture] = useState<string | null>(null);
  const [wrong, setWrong] = useState(false);
  const [done, setDone] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [recordingUri, setRecordingUri] = useState<string | null>(null);
  const [audioError, setAudioError] = useState('');
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const recorderState = useAudioRecorderState(recorder);
  const player = useAudioPlayer(null);
  useEffect(() => () => { void Speech.stop(); }, []);

  function open(id: Game) {
    setGame(id); setRound(0); setSelected([]); setSelectedPicture(null); setWrong(false); setDone(false); setCompleted(false); setRevealed(false); setRecordingUri(null); setAudioError('');
  }
  function close() {
    void Speech.stop();
    if (recorderState.isRecording) {
      void recorder.stop().then(() => setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true })).catch(() => {});
    } else {
      void setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true }).catch(() => {});
    }
    setGame(null);
  }
  const length = game === 'voice' ? voiceWords.length : 3;
  function next() {
    if (round + 1 >= length) { setCompleted(true); return; }
    setRound(round + 1); setSelected([]); setSelectedPicture(null); setWrong(false); setRevealed(false); setRecordingUri(null); setAudioError('');
  }
  function check(value: string, answer: string) {
    if (value === answer) { setDone(true); setWrong(false); speak(answer); }
    else setWrong(true);
  }
  async function toggleRecording() {
    try {
      setAudioError('');
      if (recorderState.isRecording) {
        await recorder.stop();
        setRecordingUri(recorder.uri);
        await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
        return;
      }
      const permission = await AudioModule.requestRecordingPermissionsAsync();
      if (!permission.granted) { setAudioError('Mikrofonga ruxsat berilmadi. Qurilma sozlamalaridan ruxsatni yoqing.'); return; }
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      setRecordingUri(null);
      await recorder.prepareToRecordAsync(); recorder.record();
    } catch { setAudioError('Ovoz yozib bo‘lmadi. Qayta urinib ko‘r.'); }
  }
  function playRecording() {
    if (!recordingUri) return;
    void setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
    player.replace(recordingUri); player.play();
  }
  const picture = pictureRounds[round % pictureRounds.length];
  const pictureOptions = [picture.options[(round + 1) % 3], picture.options[(round + 2) % 3], picture.options[round % 3]];
  const lesson = getLesson(picture.lesson)!;
  const sentence = sentences[round % sentences.length];
  const chat = chats[round % chats.length];
  const sentenceTiles = [...sentence.words.map((word, index) => ({ word, index }))].reverse();
  const sentenceAnswer = selected.map((index) => sentence.words[index]).join(' ');

  if (!game) {
    return <ActivityList icon="gamepad" title="O‘ynab o‘rgan" description="O‘rgangan so‘zlaringni yangi usulda mashq qil."
      items={games} onOpen={open} />;
  }

  if (completed) {
    return (
      <Screen contentContainerStyle={{ justifyContent: 'center' }}>
        <SummaryCard title="Barakalla!" detail="O‘yin tugadi." />
        <ActionButton label="Barcha o‘yinlar" onPress={close} />
        <ActionButton label="Yana o‘ynash" secondary onPress={() => open(game)} />
      </Screen>
    );
  }

  const current = games.find((item) => item.id === game)!;
  const pictureSize = Math.min(132, Math.floor((available - 2 * gutter - 56) / 3));
  const voiceItem = voiceWords[round];
  const voiceWord = getLesson(voiceItem.lessonId)!.words.find((word) => word.english === voiceItem.english)!;

  return (
    <Screen key={round}>
      <ActivityTools back="Barcha o‘yinlar" onBack={close} />
      <StudyProgress label={current.title} step={round + 1} total={length} />
      {game === 'listen' && (
        <>
          <StudyTitle title="Qaysi rasm?" detail="Ko‘rsatmani tingla, rasmni tanla va joyiga qo‘y." />
          <ListenButton label="Ko‘rsatmani eshit" onPress={() => speak(picture.prompt)} />
          <View style={{ flexDirection: 'row', gap: 10 }}>
            {pictureOptions.map((name) => {
              const word = lesson.words.find((item) => item.english === name)!;
              const active = selectedPicture === name;
              return (
                <MotionPressable key={name} flex={1} accessibilityRole="button" accessibilityLabel={`${name} rasmi`}
                  accessibilityState={{ selected: active }} disabled={done} onPress={() => { setSelectedPicture(name); setWrong(false); }}
                  style={({ pressed }) => ({
                    backgroundColor: active ? (done ? '#E1F2E8' : theme.cream) : theme.card,
                    borderColor: active ? (done ? theme.success : theme.primary) : theme.card,
                    borderWidth: 2, borderRadius: 20, paddingVertical: 12, gap: 6, opacity: pressed ? 0.8 : 1,
                    alignItems: 'center', boxShadow: surfaceShadow,
                  })}>
                  <WordPicture lessonId={lesson.id} word={word} size={pictureSize} />
                  <Text style={{ fontSize: available < 370 ? 15 : 18, fontWeight: '900' }}>{name}</Text>
                </MotionPressable>
              );
            })}
          </View>
          {!done && <ActionButton label={`${picture.target}ga qo‘y`} disabled={!selectedPicture}
            onPress={() => { if (selectedPicture) check(selectedPicture, picture.answer); }} />}
        </>
      )}
      {game === 'sentence' && (
        <>
          <StudyTitle title={sentence.uzbek} detail={current.detail} />
          <View style={{ backgroundColor: theme.card, borderRadius: 22, minHeight: 108, padding: 16, justifyContent: 'center', boxShadow: surfaceShadow }}>
            <Text style={{ textAlign: 'center', color: sentenceAnswer ? theme.ink : theme.muted, fontSize: 23, fontWeight: '900' }}>
              {sentenceAnswer ? sentenceAnswer + (done ? '.' : '') : 'So‘zlarni tanla...'}
            </Text>
          </View>
          {!done && (
            <>
              <View style={{ flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap', gap: 10 }}>
                {sentenceTiles.map((tile) => {
                  const used = selected.includes(tile.index);
                  return (
                    <MotionPressable key={tile.index} accessibilityRole="button" disabled={used}
                      onPress={() => setSelected([...selected, tile.index])}
                      style={({ pressed }) => ({
                        minHeight: 50, borderRadius: 16, paddingHorizontal: 18, justifyContent: 'center',
                        backgroundColor: pressed ? theme.peach : theme.cream, opacity: used ? 0.4 : 1,
                        borderWidth: 1.5, borderColor: theme.peach, boxShadow: surfaceShadow,
                      })}>
                      <Text style={{ fontSize: 19, fontWeight: '900' }}>{tile.word}</Text>
                    </MotionPressable>
                  );
                })}
              </View>
              <ActionButton label="Tekshirish" disabled={selected.length !== sentence.words.length} onPress={() => check(sentenceAnswer + '.', sentence.prompt)} />
              <ActionButton label="Boshidan tuzish" secondary onPress={() => { setSelected([]); setWrong(false); }} />
            </>
          )}
        </>
      )}
      {game === 'missing' && (
        <>
          <StudyTitle title={revealed ? 'Qaysi rasm yo‘qoldi?' : 'Rasmlarni eslab qol'} detail={revealed ? undefined : 'Keyin «Yashirish»ni bos.'} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', backgroundColor: theme.card, borderRadius: 24, paddingVertical: 20, boxShadow: surfaceShadow }}>
            {pictureOptions.map((name) => {
              const word = lesson.words.find((item) => item.english === name)!;
              return revealed && !done && name === picture.answer ? (
                <View key={name} style={{ width: pictureSize, height: pictureSize, borderRadius: pictureSize / 2, alignItems: 'center', justifyContent: 'center', backgroundColor: current.color }}>
                  <Text style={{ fontSize: 38, fontWeight: '900', color: theme.primary }}>?</Text>
                </View>
              ) : <WordPicture key={name} lessonId={lesson.id} word={word} size={pictureSize} />;
            })}
          </View>
          {!revealed && <ActionButton label="Yashirish" onPress={() => setRevealed(true)} />}
        </>
      )}
      {game === 'chat' && (
        <>
          <View style={{ alignItems: 'center' }}><Mascot size={134} /></View>
          <ListenButton label={chat.question} onPress={() => speak(chat.question)} />
          <Text style={{ textAlign: 'center', color: theme.muted, fontSize: 16 }}>Mushukchaga to‘g‘ri javobni tanla.</Text>
        </>
      )}
      {(game === 'chat' || (game === 'missing' && revealed)) && (
        <View style={{ gap: 10 }}>
          {(game === 'chat' ? chat.options : pictureOptions).map((option, index) => {
            const answer = game === 'chat' ? chat.answer : picture.answer;
            return <AnswerOption key={option} index={index} title={option} correct={done && option === answer}
              disabled={done} onPress={() => check(option, answer)} />;
          })}
        </View>
      )}
      {game === 'voice' && (
        <>
          <Text style={{ color: theme.muted, fontSize: 16 }}>Namunani eshit, so‘zni o‘zing ayt va yozuvingni eshitib solishtir. Ovoz avtomatik baholanmaydi.</Text>
          <WordCard lessonId={voiceItem.lessonId} word={voiceWord} onListen={() => speak(voiceWord.english)} />
          <ActionButton label={recorderState.isRecording ? 'Yozishni to‘xtat' : 'Ovoz yozish'} onPress={() => { void toggleRecording(); }} />
          {recordingUri && <ListenButton label="Ovozimni eshitish" onPress={playRecording} />}
          {!!audioError && <Text accessibilityRole="alert" style={{ color: theme.error, fontWeight: '700' }}>{audioError}</Text>}
          <ActionButton label={round + 1 === length ? 'Tugatish' : 'Keyingi so‘z'} secondary disabled={recorderState.isRecording} onPress={next} />
        </>
      )}
      {wrong && <Text accessibilityRole="alert" style={{ color: theme.error, textAlign: 'center', fontWeight: '800' }}>Yana urinib ko‘r!</Text>}
      {done && (
        <>
          <Text style={{ color: theme.success, fontSize: 21, textAlign: 'center', fontWeight: '900' }}>Barakalla! To‘g‘ri topding.</Text>
          <ActionButton label={round + 1 === length ? 'Tugatish' : 'Keyingisi'} onPress={() => { setDone(false); next(); }} />
        </>
      )}
    </Screen>
  );
}
