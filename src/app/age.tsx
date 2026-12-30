import { router } from 'expo-router';
import { AgeForm } from '@/components/age-form';
import { Screen } from '@/components/screen';
import { t } from '@/i18n';

export default function AgeScreen() {
  return <Screen back maxWidth={560} title={t('Yoshing nechada?')}><AgeForm onSaved={() => router.dismissTo('/')} /></Screen>;
}
