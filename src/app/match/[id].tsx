import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { ActionButton } from '@/components/action-button';
import { Icon } from '@/components/icon';
import { MotionPressable } from '@/components/motion-pressable';
import { Screen } from '@/components/screen';
import { StudyProgress, StudyTitle, SummaryCard } from '@/components/study';
import { Text } from '@/components/text';
import { getLesson, type Word } from '@/data/lessons';
import { useProgress } from '@/state/progress';
import { surfaceShadow, theme } from '@/theme';

export default function MatchScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = getLesson(id);
  const { width, height } = useWindowDimensions();
  const { stats, completeMatch } = useProgress();
  const [selected, setSelected] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [mistake, setMistake] = useState(false);
  const [earned, setEarned] = useState(0);

  if (!lesson) {
    return (
      <Screen maxWidth={560}>
        <StudyTitle title="Bunday o‘yin topilmadi." />
        <ActionButton label="Bosh sahifaga" onPress={() => router.replace('/')} />
      </Screen>
    );
  }

  const pairs = lesson.words.slice(0, 3);
  const translations = [pairs[1], pairs[2], pairs[0]];
  const finished = matched.length === pairs.length;

  function chooseTranslation(english: string) {
    if (!selected || matched.includes(english)) return;
    if (selected !== english) {
      setMistake(true);
      return;
    }
    const next = [...matched, english];
    setMatched(next);
    setSelected(null);
    setMistake(false);
    if (next.length === pairs.length) {
      setEarned(stats.matched[lesson!.id] ? 0 : 5);
      void completeMatch(lesson!.id);
    }
  }

  function tile(word: Word, language: 'english' | 'uzbek') {
    const done = matched.includes(word.english);
    const isEnglish = language === 'english';
    const active = isEnglish && selected === word.english;
    const label = word[language];
    const disabled = done || (!isEnglish && !selected);

    return (
      <MotionPressable flex={1} accessibilityRole="button" accessibilityLabel={done ? `${label}, topildi` : label}
        accessibilityState={{ selected: active, disabled }} disabled={disabled}
        onPress={() => {
          if (isEnglish) {
            setSelected(word.english);
            setMistake(false);
          } else chooseTranslation(word.english);
        }}
        style={({ pressed }) => ({
          flexGrow: 1, minHeight: height < 700 ? 76 : 96, gap: 2, padding: 8, borderRadius: 22, borderWidth: 2,
          borderColor: done ? theme.success : active ? theme.primary : isEnglish ? theme.card : theme.line,
          backgroundColor: done ? '#E1F2E8' : active ? theme.peach : isEnglish ? theme.card : theme.cream,
          alignItems: 'center', justifyContent: 'center', boxShadow: surfaceShadow, opacity: pressed ? 0.75 : 1,
        })}>
        {done && <Icon name="check" color={theme.success} size={20} />}
        <Text style={{
          color: active ? theme.primaryDark : theme.ink, fontWeight: '900',
          fontSize: width < 370 || label.length > 11 ? 16 : 19, textAlign: 'center',
        }}>{label}</Text>
      </MotionPressable>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: lesson.title }} />
      <Screen maxWidth={580} contentContainerStyle={{ justifyContent: 'center' }}>
        {!finished ? (
          <>
            <StudyProgress label="Topilgan juftlar" step={matched.length} total={pairs.length} />
            <StudyTitle title="Juftini top!" detail="Avval inglizcha so‘zni, keyin uning o‘zbekcha tarjimasini bos." />
            <View style={{ gap: 12 }}>
              <View style={{ flexDirection: 'row', gap: 12 }}>
                {['Inglizcha', 'O‘zbekcha'].map((label) => (
                  <Text key={label} style={{ flex: 1, color: theme.primaryDark, textAlign: 'center', fontWeight: '900', fontSize: 16 }}>
                    {label}
                  </Text>
                ))}
              </View>
              {pairs.map((word, index) => (
                <View key={word.english} style={{ flexDirection: 'row', gap: 12 }}>
                  {tile(word, 'english')}
                  {tile(translations[index], 'uzbek')}
                </View>
              ))}
            </View>
            {mistake && <Text accessibilityLiveRegion="polite" style={{
              color: theme.error, fontSize: 17, fontWeight: '800', textAlign: 'center',
            }}>Bu boshqa so‘z. Yana urinib ko‘r!</Text>}
          </>
        ) : (
          <>
            <SummaryCard title="Hammasini topding!" detail="Uchta inglizcha so‘zni tarjimasi bilan bog‘lading."
              xp={earned} score={earned ? undefined : 'Yana bir bor mashq qilding!'} />
            <ActionButton label="Darslarga qaytish" onPress={() => router.replace('/')} />
          </>
        )}
      </Screen>
    </>
  );
}
