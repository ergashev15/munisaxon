import * as Speech from 'expo-speech';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { ActionButton } from '@/components/action-button';
import { speakClearly } from '@/components/speak';
import { ActivityTools, AnswerOption, ListenButton, ReadingLine } from '@/components/activity-controls';
import { ActivityList } from '@/components/activity-list';
import { Screen } from '@/components/screen';
import { StudyProgress, StudyTitle } from '@/components/study';
import { Text } from '@/components/text';
import { stories } from '@/data/conversations';
import { useProgress } from '@/state/progress';
import { theme } from '@/theme';

function speak(text: string) {
  speakClearly(text, 0.76);
}

export default function StoriesScreen() {
  const { stats, completeStory } = useProgress();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [showTranslation, setShowTranslation] = useState(false);
  const [wrong, setWrong] = useState(false);
  const [finished, setFinished] = useState(false);
  const story = stories.find((item) => item.id === selectedId);
  useEffect(() => () => { void Speech.stop(); }, []);

  function open(id: string) {
    setSelectedId(id);
    setQuestionIndex(0);
    setShowTranslation(false);
    setWrong(false);
    setFinished(false);
  }

  function close() {
    void Speech.stop();
    setSelectedId(null);
  }

  function answer(value: string) {
    if (!story || finished) return;
    if (value !== story.questions[questionIndex].answer) {
      setWrong(true);
      return;
    }
    setWrong(false);
    if (questionIndex + 1 < story.questions.length) setQuestionIndex(questionIndex + 1);
    else {
      setFinished(true);
      void completeStory(story.id);
    }
  }

  if (!story) {
    return <ActivityList icon="book" title="Mimini tingla" description="Qisqa hikoyani eshit va ikki savolga javob ber."
      items={stories.map((item) => ({
        ...item, detail: `${item.lines.length} ta gap · ${item.questions.length} ta savol`, completed: stats.stories[item.id],
      }))}
      onOpen={open} />;
  }

  const question = story.questions[questionIndex];
  return (
    <Screen>
      <ActivityTools back="Hikoyalar" onBack={close} translated={showTranslation} onTranslate={() => setShowTranslation(!showTranslation)} />
      <StudyTitle title={story.title} />
      <ListenButton label="Hikoyani eshitish" onPress={() => speak(story.lines.map((line) => line.english).join(' '))} />
      <View style={{ gap: 12 }}>
        {story.lines.map((line) => (
          <ReadingLine key={line.english} line={line} translated={showTranslation} onListen={() => speak(line.english)} />
        ))}
      </View>
      {!finished ? (
        <View style={{ gap: 10 }}>
          <StudyProgress label="Savol" step={questionIndex + 1} total={story.questions.length} />
          <Text style={{ color: theme.ink, fontWeight: '900', fontSize: 20 }}>{question.prompt}</Text>
          {question.choices.map((option, index) => (
            <AnswerOption key={option} title={option} index={index} onPress={() => answer(option)} />
          ))}
          {wrong && <Text accessibilityRole="alert" style={{ color: theme.error, fontWeight: '800', textAlign: 'center' }}>Hikoyani yana eshitib ko‘r</Text>}
        </View>
      ) : <Text style={{ color: theme.success, fontSize: 21, fontWeight: '900', textAlign: 'center' }}>Hikoyani tushunding!</Text>}
      <ActionButton label="Boshqa hikoyalar" secondary={!finished} onPress={close} />
    </Screen>
  );
}
