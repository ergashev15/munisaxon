import { Screen } from '@/components/screen';
import { Settings } from '@/components/settings';
import { t } from '@/i18n';

export default function SettingsScreen() {
  return <Screen back maxWidth={600} title={t('Sozlamalar')}><Settings /></Screen>;
}
