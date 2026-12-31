import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { Mascot } from '@/components/mascot';
import { Player } from '@/components/player';
import { Button } from '@/components/push';
import { Text } from '@/components/text';
import { describeNode, nextNode, pathNodes } from '@/data/curriculum';
import { examState, FIX } from '@/data/exam';
import { countDueReviews } from '@/data/review';
import { todayTasks } from '@/data/tasks';
import { buildSession } from '@/data/session';
import { t } from '@/i18n';
import { newToday, useProgress } from '@/state/progress';
import { DAILY_LESSONS } from '@/data/styles';
import { theme } from '@/theme';

/** With this many words waiting, the review comes before the next new lesson. */
const REVIEW_FIRST = 5;

function LessonSession({ id, onAgain }: { id: string; onAgain: () => void }) {
  const { stage, progress, stats, start } = useProgress();
  // Built once: the answers recorded at the end must not reshuffle the lesson that is on screen.
  const [session] = useState(() => buildSession(id, stage, { progress, difficult: stats.difficult, schedule: stats.reviewSchedule, missed: stats.exam?.missed }));
  // Looked at once: an exam that has just failed still shows its result.
  const [gate] = useState(() => examState(stats, id));
  const exit = () => (router.canGoBack() ? router.back() : router.replace('/'));

  const onPath = pathNodes.some((node) => node.id === id);
  const exam = id.startsWith('exam-');
  // An exam that was not passed leads nowhere yet.
  const following = exam && progress[id] === undefined ? undefined : onPath || id === 'review' ? nextNode(start, { progress, stats }, id) : undefined;
  // Words whose day has come are repeated before anything new.
  const next = onPath && countDueReviews(progress, stats.reviewSchedule) >= REVIEW_FIRST ? { id: 'review', title: t('Takrorlash') } : following && { id: following.id, title: describeNode(following).title };
  const today = newToday(stats);
  // A lesson leads on to the other tasks of the day.
  const practice = (onPath || id === FIX) && todayTasks(start, { progress, stats }).some((task) => !task.done);

  const wait = stats.exam ? examState(stats, stats.exam.id).minutes : 0;

  if (!gate.open) {
    const go = (target: string) => router.replace({ pathname: '/lesson/[id]', params: { id: target } });
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 18, padding: 24, backgroundColor: theme.ground }}>
        <Mascot size={170} />
        <Text style={{ fontSize: 22, lineHeight: 30, fontWeight: '900', textAlign: 'center', maxWidth: 420 }}>
          {gate.repeat ? t('Avval sinovdagi xatolaringni takrorla') : t('Sinov {n} daqiqadan keyin ochiladi.', { n: gate.minutes })}
        </Text>
        {gate.repeat ? <Button label={t('Xatolarni takrorlash')} onPress={() => go(FIX)} outer={{ minWidth: 240 }} />
          : <Button label={t('Mashq')} onPress={() => router.replace('/practice')} outer={{ minWidth: 240 }} />}
        <Button label={t('Bosh sahifaga')} look="quiet" onPress={() => router.replace('/')} outer={{ minWidth: 240 }} />
      </View>
    );
  }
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
    <Player session={session} onExit={exit} onAgain={session.kind === 'game' && id !== FIX ? onAgain : undefined} onFix={() => router.replace({ pathname: '/lesson/[id]', params: { id: FIX } })} note={id === FIX && wait ? t('Sinov {n} daqiqadan keyin ochiladi.', { n: wait }) : undefined} onPractice={practice ? () => router.replace('/practice') : undefined}
      enough={onPath && today >= DAILY_LESSONS ? today : undefined} next={next && { title: next.title, open: () => router.replace({ pathname: '/lesson/[id]', params: { id: next.id } }) }} />
  </>;
}

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [round, setRound] = useState(0);
  return <LessonSession key={`${id}-${round}`} id={id} onAgain={() => setRound(round + 1)} />;
}
