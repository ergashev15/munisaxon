import { router } from 'expo-router';
import { Mascot } from '@/components/mascot';
import { Button } from '@/components/push';
import { Screen } from '@/components/screen';
import { t } from '@/i18n';

export default function NotFoundScreen() {
  return (
    <Screen back maxWidth={480} title={t('Bunday sahifa yo‘q')} detail={t('Havola eskirgan bo‘lishi mumkin.')}>
      <Mascot size={180} />
      <Button label={t('Bosh sahifaga')} onPress={() => router.replace('/')} />
    </Screen>
  );
}
