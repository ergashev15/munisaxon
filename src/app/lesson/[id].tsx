import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { Mascot } from '@/components/mascot';
import { Player } from '@/components/player';
import { Button } from '@/components/push';
import { Text } from '@/components/text';
import { describeNode, nextNode, pathNodes } from '@/data/curriculum';
import { ageInfo } from '@/data/ages';
import { countDueReviews } from '@/data/review';
import { buildSession } from '@/data/session';
import { t } from '@/i18n';
import { newToday, useProgress } from '@/state/progress';
import { theme } from '@/theme';

/** With this many words waiting, the review comes before the next new lesson. */
const REVIEW_FIRST = 5;

function LessonSession({ id, onAgain }: { id: string; onAgain: () => void }) {
  const { ageGroup, progress, stats, start } = useProgress();
  // Built once: the answers recorded at the end must not reshuffle the lesson that is on screen.
  const [session] = useState(() => buildSession(id, ageGroup, { progress, difficult: stats.difficult, schedule: stats.reviewSchedule }));
  const exit = () => (router.canGoBack() ? router.back() : router.replace('/'));

  const path = pathNodes(ageGroup);
  const onPath = path.some((node) => node.id === id);
  const following = onPath || id === 'review' ? nextNode(ageGroup, start[ageGroup], { progress, stats }, id) : undefined;
  // Words whose day has come are repeated before anything new.
  const next = onPath && countDueReviews(progress, stats.reviewSchedule) >= REVIEW_FIRST ? { id: 'review', title: t('Takrorlash') } : following && { id: following.id, title: describeNode(following).title };
  const today = newToday(stats);

  if (!session || session.steps.length === 0) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 18, padding: 24, backgroundColor: theme.ground }}>
        <Mascot size={170} />
        <Text style={{ fontSize: 22, lineHeight: 30, fontWeight: '900', textAlign: 'center', maxWidth: 420 }}>
          {session ? t('Hozir takrorlaydigan so‘z yo‘q. Yangi dars boshla!') : t('Bunday dars topilmadi.')}
        </Text>
        <Button label={t('Bosh sahifaga')} onPress={() => router.replace('/')} outer={{ minWidth: 240 }} />
      </View>
    );
  }
  return <>
    <Stack.Screen options={{ title: `${session.title} | Jajji English` }} />
    <Player session={session} onExit={exit} onAgain={session.kind === 'game' ? onAgain : undefined}
      enough={onPath && today >= ageInfo[ageGroup].dailyLessons ? today : undefined} next={next && { title: next.title, open: () => router.replace({ pathname: '/lesson/[id]', params: { id: next.id } }) }} />
  </>;
}

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [round, setRound] = useState(0);
  return <LessonSession key={`${id}-${round}`} id={id} onAgain={() => setRound(round + 1)} />;
}
