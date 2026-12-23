import { router } from 'expo-router';
import { useState } from 'react';
import { Button } from '@/components/push';
import { Screen } from '@/components/screen';
import { AgeChoice, AgeSummary } from '@/components/welcome';
import { MIN_AGE } from '@/data/ages';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';

export default function AgeScreen() {
  const { age, setAge } = useProgress();
  const [picked, setPicked] = useState(age ?? MIN_AGE);
  return (
    <Screen back maxWidth={560} title={t('Yoshing nechada?')} detail={t('Darslar yoshingga qarab o‘zgaradi. To‘plagan XP va natijalaring saqlanadi.')}>
      <AgeChoice value={picked} onPick={setPicked} />
      <AgeSummary age={picked} />
      <Button label={t('Saqlash')} onPress={() => { setAge(picked); router.dismissTo('/'); }} />
    </Screen>
  );
}
