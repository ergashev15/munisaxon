import { router } from 'expo-router';
import * as Speech from 'expo-speech';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { ActionButton } from '@/components/action-button';
import { Screen } from '@/components/screen';
import { speakClearly } from '@/components/speak';
import { StudyProgress, StudyTitle, SummaryCard, WordCard } from '@/components/study';
import { Text } from '@/components/text';
import { wordKey } from '@/data/lessons';
import { dateKey, getReviewCards, type ReviewCard } from '@/data/review';
import { useProgress } from '@/state/progress';
import { theme } from '@/theme';

export default function PracticeScreen() {
  const { progress, stats, ready, recordReview, completePractice } = useProgress();
  const [cards, setCards] = useState<ReviewCard[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [remembered, setRemembered] = useState(0);
  const [finished, setFinished] = useState(false);
  const [earned, setEarned] = useState(0);

  useEffect(() => {
    if (ready && !loaded) {
      setCards(getReviewCards(progress, stats.difficult, stats.reviewSchedule, stats.reviewCount));
      setLoaded(true);
    }
  }, [ready, loaded, progress, stats.difficult, stats.reviewSchedule, stats.reviewCount]);
  useEffect(() => () => { void Speech.stop(); }, []);

  const card = cards[index];

  function next(known: boolean) {
    if (!card) return;
    const key = wordKey(card.lessonId, card.word.english);
    if (known) setRemembered((value) => value + 1);
    void recordReview(key, known);

    if (index + 1 < cards.length) {
      setIndex(index + 1);
      setRevealed(false);
    } else {
      setEarned(stats.practiceDay === dateKey(new Date()) ? 0 : 5);
      void completePractice();
      setFinished(true);
    }
  }

  function listen() {
    speakClearly(card.word.english);
  }

  return (
    <Screen maxWidth={560} contentContainerStyle={{ justifyContent: 'center' }}>
      <StudyTitle title="Takrorlash" />
      {!ready || !loaded ? (
        <Text style={{ color: theme.muted, fontSize: 18, textAlign: 'center' }}>So‘zlar yuklanmoqda...</Text>
      ) : !card ? (
        <>
          <SummaryCard title="Hozircha mashq yo‘q"
            detail="Avval darsni tugat yoki keyingi takrorlash kuni qaytib kel." />
          <ActionButton label="Bosh sahifaga" onPress={() => router.dismissTo('/')} />
        </>
      ) : !finished ? (
        <>
          <StudyProgress label={revealed ? 'Javobni tekshir' : 'Inglizchasi nima?'} step={index + 1} total={cards.length} />
          <WordCard lessonId={card.lessonId} word={card.word} onListen={revealed ? listen : undefined} />
          {revealed ? (
            <View style={{ gap: 12 }}>
              <ActionButton label="Esladim" onPress={() => next(true)} />
              <ActionButton label="Yana mashq qilaman" secondary onPress={() => next(false)} />
            </View>
          ) : (
            <ActionButton label="Javobni ko‘r" onPress={() => setRevealed(true)} />
          )}
        </>
      ) : (
        <>
          <SummaryCard title="Ajoyib mashq!" detail={`${remembered} / ${cards.length} ta so‘zni eslading.`}
            xp={earned} score={earned ? undefined : 'Bugun yana mashq qilding!'} />
          <ActionButton label="Bosh sahifaga" onPress={() => router.dismissTo('/')} />
        </>
      )}
    </Screen>
  );
}
