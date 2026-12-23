import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { Mascot } from '@/components/mascot';
import { Player } from '@/components/player';
import { Button } from '@/components/push';
import { Text } from '@/components/text';
import { buildSession } from '@/data/session';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';
import { theme } from '@/theme';

function LessonSession({ id, onAgain }: { id: string; onAgain: () => void }) {
  const { ageGroup, progress, stats } = useProgress();
  // Built once: the answers recorded at the end must not reshuffle the lesson that is on screen.
  const [session] = useState(() => buildSession(id, ageGroup, { progress, difficult: stats.difficult, schedule: stats.reviewSchedule }));
  const exit = () => (router.canGoBack() ? router.back() : router.replace('/'));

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
    <Player session={session} onExit={exit} onAgain={session.kind === 'game' ? onAgain : undefined} />
  </>;
}

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [round, setRound] = useState(0);
  return <LessonSession key={`${id}-${round}`} id={id} onAgain={() => setRound(round + 1)} />;
}
