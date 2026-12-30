import { AccountPanel } from '@/components/account';
import { Screen } from '@/components/screen';
import { t } from '@/i18n';

export default function AccountScreen() {
  return <Screen back maxWidth={560} title={t('Hisob')}><AccountPanel /></Screen>;
}
