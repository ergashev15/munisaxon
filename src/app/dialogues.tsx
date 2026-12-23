import * as Speech from 'expo-speech';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { ActionButton } from '@/components/action-button';
import { speakClearly } from '@/components/speak';
import { ActivityTools, AnswerOption, ReadingLine } from '@/components/activity-controls';
import { ActivityList } from '@/components/activity-list';
import { Screen } from '@/components/screen';
import { StudyTitle } from '@/components/study';
import { Text } from '@/components/text';
import { conversations } from '@/data/conversations';
import { useProgress } from '@/state/progress';
import { theme } from '@/theme';

function speak(text: string) {
  speakClearly(text, 0.78);
}

export default function DialoguesScreen() {
  const { stats, completeDialogue } = useProgress();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showTranslation, setShowTranslation] = useState(false);
  const [choice, setChoice] = useState<string | null>(null);
  const [wrong, setWrong] = useState(false);
  const conversation = conversations.find((item) => item.id === selectedId);
  useEffect(() => () => { void Speech.stop(); }, []);

  function open(id: string) {
    setSelectedId(id);
    setShowTranslation(false);
    setChoice(null);
    setWrong(false);
  }

  function close() {
    void Speech.stop();
    setSelectedId(null);
  }

  function answer(value: string) {
    if (!conversation || choice) return;
    if (value === conversation.answer) {
      setChoice(value);
      setWrong(false);
      speak(value);
      void completeDialogue(conversation.id);
    } else setWrong(true);
  }

  if (!conversation) {
    return <ActivityList icon="chat" title="Gaplashib o‘rgan" description="Qisqa suhbatni eshit, so‘ng mos javobni tanla."
      items={conversations.map((item) => ({
        ...item, detail: `${item.lines.length} ta gap · 1 ta javob`, completed: stats.dialogues[item.id],
      }))}
      onOpen={open} />;
  }

  return (
    <Screen>
      <ActivityTools back="Suhbatlar" onBack={close} translated={showTranslation} onTranslate={() => setShowTranslation(!showTranslation)} />
      <StudyTitle title={conversation.title} detail="Har bir gapni bosib eshit." />
      <View style={{ gap: 13 }}>
        {conversation.lines.map((line) => (
          <ReadingLine key={line.english} line={line} translated={showTranslation} onListen={() => speak(line.english)} />
        ))}
      </View>
      <View style={{ gap: 10 }}>
        <Text style={{ color: theme.ink, fontSize: 20, fontWeight: '900' }}>{conversation.prompt}</Text>
        {conversation.choices.map((option, index) => (
          <AnswerOption key={option.english} index={index} title={option.english} detail={option.uzbek}
            disabled={!!choice} correct={choice === option.english} onPress={() => answer(option.english)} />
        ))}
      </View>
      {wrong && <Text accessibilityRole="alert" style={{ color: theme.error, textAlign: 'center', fontWeight: '800' }}>Yana bir bor eshitib ko‘r</Text>}
      {choice && <Text style={{ color: theme.success, fontSize: 19, textAlign: 'center', fontWeight: '900' }}>To‘g‘ri! Suhbat tugadi</Text>}
      <ActionButton label="Boshqa suhbatlar" secondary={!choice} onPress={close} />
    </Screen>
  );
}
