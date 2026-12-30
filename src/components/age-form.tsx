import { useState } from 'react';
import { Button } from '@/components/push';
import { AgeChoice, AgeSummary } from '@/components/welcome';
import { MIN_AGE } from '@/data/ages';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';

export function AgeForm({ onSaved }: { onSaved: () => void }) {
  const { age, setAge } = useProgress();
  const [picked, setPicked] = useState(age ?? MIN_AGE);
  return <>
    <AgeChoice value={picked} onPick={setPicked} />
    <AgeSummary age={picked} />
    <Button label={t('Saqlash')} onPress={() => { setAge(picked); onSaved(); }} />
  </>;
}
