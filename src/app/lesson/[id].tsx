import { router, Stack, useLocalSearchParams } from 'expo-router';
import * as Speech from 'expo-speech';
import { useEffect, useState } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { ActionButton } from '@/components/action-button';
import { speakClearly } from '@/components/speak';
import { Icon } from '@/components/icon';
import { MotionPressable } from '@/components/motion-pressable';
import { Screen } from '@/components/screen';
import { StudyProgress, StudyTitle, SummaryCard, WordCard } from '@/components/study';
import { Text } from '@/components/text';
import { WordPicture } from '@/components/word-picture';
import { getExerciseKind, getLetterTiles } from '@/data/exercises';
import { getChoices, getLesson, wordKey, type Word } from '@/data/lessons';
import { useProgress } from '@/state/progress';
import { surfaceShadow, theme } from '@/theme';

type Phase = 'learn' | 'quiz' | 'result';

const instructions = {
  picture: { title: 'To‘g‘ri rasmni top!', detail: 'Inglizcha so‘zga mos rasmni bos.' },
  listenPicture: { title: 'Eshitib, rasmni tanla!', detail: 'So‘zni eshitib, mos rasmni bos.' },
  listenWord: { title: 'Eshitib, so‘zni tanla!', detail: 'Ovozni eshitib, mos inglizcha so‘zni bos.' },
  translateUzbek: { title: 'Tarjimasini top!', detail: 'Inglizcha so‘zning o‘zbekchasini tanla.' },
  translateEnglish: { title: 'Tarjimasini top!', detail: 'O‘zbekcha so‘zning inglizchasini tanla.' },
  spell: { title: 'So‘zni tuz!', detail: 'Harflarni tartib bilan bosib, inglizcha so‘zni yoz.' },
  listenSpell: { title: 'Eshitib, so‘zni tuz!', detail: 'So‘zni eshit va harflarni tartib bilan bos.' },
};

function speak(word: string) {
  speakClearly(word);
}

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = getLesson(id);
  const { width, height } = useWindowDimensions();
  const { ageGroup, completeLesson, markMistake, clearMistake } = useProgress();
  const [phase, setPhase] = useState<Phase>('learn');
  const [index, setIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [failed, setFailed] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [selectedTiles, setSelectedTiles] = useState<number[]>([]);

  useEffect(() => () => { void Speech.stop(); }, []);

  if (!lesson) {
    return (
      <Screen maxWidth={560}>
        <StudyTitle title="Bunday dars topilmadi." />
        <ActionButton label="Bosh sahifaga" onPress={() => router.replace('/')} />
      </Screen>
    );
  }

  const word = lesson.words[index];
  const total = lesson.words.length;
  const step = phase === 'learn' ? index + 1 : phase === 'quiz' ? total + index + 1 : total * 2;
  const exercise = getExerciseKind(ageGroup, index);
  const pictureQuestion = exercise === 'picture' || exercise === 'listenPicture';
  const audioQuestion = exercise === 'listenWord' || exercise === 'listenPicture' || exercise === 'listenSpell';
  const spellingQuestion = exercise === 'spell' || exercise === 'listenSpell';
  const uzbekChoices = exercise === 'translateUzbek';
  const choices = phase === 'quiz' && !spellingQuestion ? getChoices(lesson.words, index, ageGroup === '7-9' ? 3 : 4) : [];
  const pictureSize = Math.min(height < 740 ? 74 : 110, Math.floor(width * (choices.length === 3 ? 0.2 : 0.27)));
  const { letters, tiles } = getLetterTiles(word.english, lesson.words[(index + 1) % total].english, ageGroup === '13-15');
  const builtWord = selectedTiles.map((tileIndex) => tiles[tileIndex].letter).join('');

  function nextLearn() {
    if (index + 1 < total) setIndex(index + 1);
    else { setIndex(0); setPhase('quiz'); }
  }

  function choose(choice: Word) {
    if (answered) return;
    if (choice.english === word.english) {
      if (!failed) {
        setCorrectCount((count) => count + 1);
        void clearMistake(wordKey(lesson!.id, word.english));
      }
      setAnswered(true);
    } else {
      setFailed(true);
      void markMistake(wordKey(lesson!.id, word.english));
    }
  }

  function checkSpelling() {
    if (answered || selectedTiles.length !== letters.length) return;
    if (builtWord === letters.join('')) {
      if (!failed) {
        setCorrectCount((count) => count + 1);
        void clearMistake(wordKey(lesson!.id, word.english));
      }
      setAnswered(true);
    } else {
      setFailed(true);
      setSelectedTiles([]);
      void markMistake(wordKey(lesson!.id, word.english));
    }
  }

  function nextQuestion() {
    if (index + 1 < total) {
      setIndex(index + 1);
      setFailed(false);
      setAnswered(false);
      setSelectedTiles([]);
    } else {
      void completeLesson(lesson!.id, correctCount);
      setPhase('result');
    }
  }

  function choiceButton(choice: Word, position: number) {
    const correct = answered && choice.english === word.english;
    const label = uzbekChoices ? choice.uzbek : choice.english;
    return (
      <MotionPressable key={choice.english} flex={pictureQuestion ? 1 : undefined}
        accessibilityLabel={pictureQuestion ? `${choice.uzbek} rasmi` : label}
        onPress={() => choose(choice)} disabled={answered} accessibilityRole="button"
        style={({ pressed }) => ({
          minHeight: 60, padding: pictureQuestion ? 7 : 11, borderRadius: 20, borderWidth: 2,
          borderColor: correct ? theme.success : pressed ? theme.peach : theme.card,
          backgroundColor: correct ? '#E1F2E8' : pressed ? theme.cream : theme.card,
          boxShadow: surfaceShadow, flexDirection: 'row', gap: 12, alignItems: 'center', justifyContent: 'center',
        })}>
        {pictureQuestion ? (
          <WordPicture lessonId={lesson!.id} word={choice} size={pictureSize} />
        ) : (
          <>
            <View style={{
              backgroundColor: lesson!.color, width: 32, height: 32, borderRadius: 11,
              alignItems: 'center', justifyContent: 'center',
            }}>
              <Text style={{ fontSize: 16, fontWeight: '900' }}>{'ABCD'[position]}</Text>
            </View>
            <Text style={{ flex: 1, fontSize: 20, fontWeight: '800' }}>{label}</Text>
          </>
        )}
        {correct && <View style={[
          { backgroundColor: theme.success, padding: 4, borderRadius: 16 },
          pictureQuestion && { position: 'absolute', bottom: 4, right: 4 },
        ]}>
          <Icon name="check" size={17} color={theme.card} />
        </View>}
      </MotionPressable>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: lesson.title }} />
      <Screen maxWidth={580} contentContainerStyle={{ justifyContent: 'center', gap: height < 740 ? 14 : 18 }}>
        {phase !== 'result' && (
          <StudyProgress label={phase === 'learn' ? 'Yangi so‘zlar' : 'Kichik sinov'} step={step} total={total * 2} />
        )}
        {phase === 'learn' && (
          <>
            <StudyTitle title="Ko‘r, eshit, eslab qol!" />
            <WordCard lessonId={lesson.id} word={word} onListen={() => speak(word.english)} />
            <ActionButton label={index + 1 === total ? 'Mashqlarni boshlash →' : 'Keyingi so‘z →'} onPress={nextLearn} />
          </>
        )}
        {phase === 'quiz' && (
          <>
            <StudyTitle {...instructions[exercise]} />
            {audioQuestion ? (
              <MotionPressable onPress={() => speak(word.english)} accessibilityRole="button" accessibilityLabel="So‘zni eshitish"
                style={({ pressed }) => ({
                  backgroundColor: pressed ? theme.peach : theme.cream, borderRadius: 22, minHeight: 80, padding: 14,
                  flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 11, boxShadow: surfaceShadow,
                })}>
                <Icon name="speaker" color={theme.primary} size={32} />
                <Text style={{ color: theme.primaryDark, fontSize: 19, fontWeight: '900', flexShrink: 1 }}>Eshitish uchun bos</Text>
              </MotionPressable>
            ) : (
              <View style={{ backgroundColor: theme.primary, borderRadius: 22, minHeight: 80, justifyContent: 'center', padding: 14 }}>
                <Text style={{ color: theme.card, fontSize: width < 370 ? 27 : 32, fontWeight: '900', textAlign: 'center' }}>
                  {pictureQuestion || uzbekChoices ? word.english : word.uzbek}
                </Text>
              </View>
            )}
            {spellingQuestion ? (
              <>
                <View style={{
                  minHeight: 66, borderWidth: 2, borderColor: answered ? theme.success : theme.line, borderRadius: 20,
                  backgroundColor: theme.cream, padding: 8, flexDirection: 'row', flexWrap: 'wrap',
                  justifyContent: 'center', alignItems: 'center', gap: 5,
                }}>
                  {selectedTiles.length === 0 && <Text style={{ color: theme.muted, fontSize: 16 }}>Harflarni tanla...</Text>}
                  {selectedTiles.map((tileIndex, position) => (
                    <MotionPressable key={tileIndex} accessibilityRole="button" disabled={answered}
                      accessibilityLabel={`${tiles[tileIndex].letter} harfini olib tashlash`}
                      onPress={() => setSelectedTiles((current) => current.filter((_, i) => i !== position))}
                      style={{
                        backgroundColor: theme.card, borderColor: answered ? theme.success : theme.peach, borderWidth: 2,
                        borderRadius: 12, minWidth: 40, minHeight: 44, alignItems: 'center', justifyContent: 'center',
                      }}>
                      <Text style={{ fontSize: 20, fontWeight: '900' }}>{tiles[tileIndex].letter}</Text>
                    </MotionPressable>
                  ))}
                </View>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 9 }}>
                  {tiles.map((tile) => {
                    const used = selectedTiles.includes(tile.tileIndex);
                    return (
                      <MotionPressable key={tile.tileIndex} accessibilityRole="button" accessibilityLabel={`${tile.letter} harfi`}
                        disabled={answered || used || selectedTiles.length === letters.length}
                        onPress={() => setSelectedTiles((current) => [...current, tile.tileIndex])}
                        style={({ pressed }) => ({
                          minWidth: 48, minHeight: 52, paddingHorizontal: 9, borderRadius: 15, boxShadow: surfaceShadow,
                          backgroundColor: theme.card, alignItems: 'center', justifyContent: 'center', opacity: used ? 0.25 : pressed ? 0.7 : 1,
                        })}>
                        <Text style={{ fontSize: 23, fontWeight: '900' }}>{tile.letter}</Text>
                      </MotionPressable>
                    );
                  })}
                </View>
                {!answered && <ActionButton label="Tekshirish" onPress={checkSpelling} disabled={selectedTiles.length !== letters.length} />}
              </>
            ) : pictureQuestion ? (
              <View style={{ gap: 12 }}>
                {choices.length === 3 ? (
                  <View style={{ flexDirection: 'row', gap: 10 }}>{choices.map(choiceButton)}</View>
                ) : (
                  <>
                    <View style={{ flexDirection: 'row', gap: 10 }}>{choices.slice(0, 2).map(choiceButton)}</View>
                    <View style={{ flexDirection: 'row', gap: 10 }}>{choices.slice(2).map(choiceButton)}</View>
                  </>
                )}
              </View>
            ) : (
              <View style={{ gap: 12 }}>{choices.map(choiceButton)}</View>
            )}
            {(failed || answered) && (
              <Text accessibilityLiveRegion="polite" style={{
                color: answered ? theme.success : theme.error, fontSize: 18, fontWeight: '900', textAlign: 'center',
              }}>{answered ? 'Barakalla!' : 'Yana urinib ko‘r!'}</Text>
            )}
            {answered && <ActionButton label={index + 1 === total ? 'Natijani ko‘r →' : 'Davom etish →'} onPress={nextQuestion} />}
          </>
        )}
        {phase === 'result' && (
          <>
            <SummaryCard title="Barakalla!" detail={`Sen ${lesson.title.toLowerCase()} darsini tugatding!`}
              score={`${correctCount}/${total} birinchi urinishda to‘g‘ri`} xp={10 + correctCount * 2} />
            <ActionButton label="Juftini top" onPress={() => router.replace({ pathname: '/match/[id]', params: { id: lesson.id } })} />
            <ActionButton label="Darslarga qaytish" secondary onPress={() => router.replace('/')} />
            <ActionButton label="Qayta mashq qilish" secondary onPress={() => {
              setPhase('learn'); setIndex(0); setCorrectCount(0); setFailed(false); setAnswered(false); setSelectedTiles([]);
            }} />
          </>
        )}
      </Screen>
    </>
  );
}
