import { useState } from 'react';
import { TextInput } from 'react-native';
import { Button } from '@/components/push';
import { Sheet, useCloseSheet } from '@/components/sheet';
import { Text } from '@/components/text';
import { t } from '@/i18n';
import { DISPLAY_NAME_LIMIT, isDisplayName, normalizeDisplayName } from '@/state/account-name';
import { useProgress } from '@/state/progress';
import { theme, ui } from '@/theme';

/** Offered once per account, also when Apple returns no name. It can be skipped: Apple does not allow asking for a name as a condition. */
export function ProfileName() {
  const { account, saveName, skipName } = useProgress();
  const [value, setValue] = useState(account?.name ?? '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const valid = isDisplayName(value);

  async function submit() {
    if (!valid || busy) return;
    setBusy(true);
    setError('');
    try { await saveName(normalizeDisplayName(value)); }
    catch { setError(t('Ism saqlanmadi. Internetni tekshirib, qayta urinib ko‘r.')); }
    finally { setBusy(false); }
  }

  return (
    <Sheet title={t('Seni qanday chaqiraylik?')} onClose={skipName} locked={busy}>
      <TextInput value={value} onChangeText={(next) => { setValue(next); setError(''); }} editable={!busy} maxLength={DISPLAY_NAME_LIMIT}
        accessibilityLabel={t('Ism yoki taxallus')}
        autoCapitalize="words" autoCorrect={false} textContentType="nickname" autoComplete="nickname"
        returnKeyType="done" onSubmitEditing={() => { void submit(); }}
        placeholder={t('Ism yoki taxallus')} placeholderTextColor={theme.muted}
        style={{ minHeight: 52, borderWidth: 2, borderColor: theme.line, borderRadius: 14, backgroundColor: theme.card, color: theme.ink, fontFamily: 'Nunito', fontSize: 17, lineHeight: 24, paddingHorizontal: 14, paddingVertical: 12 }} />
      {!!error && <Text accessibilityRole="alert" style={{ ...ui.type.body, color: theme.error }}>{error}</Text>}
      <Button label={busy ? t('Saqlanmoqda...') : t('Saqlash')} disabled={!valid || busy} onPress={() => { void submit(); }} />
      <Later />
    </Sheet>
  );
}

function Later() {
  return <Button label={t('Hozir emas')} look="quiet" onPress={useCloseSheet()} />;
}
