import { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, TextInput, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MascotFace } from '@/components/mascot';
import { Button } from '@/components/push';
import { Text } from '@/components/text';
import { t } from '@/i18n';
import { DISPLAY_NAME_LIMIT, isDisplayName, normalizeDisplayName } from '@/state/account-name';
import { useProgress } from '@/state/progress';
import { theme, ui } from '@/theme';

/** Offered once per account, also when Apple returns no name. It can be skipped: Apple does not allow asking for a name as a condition. */
export function ProfileName() {
  const { account, saveName, skipName } = useProgress();
  const insets = useSafeAreaInsets();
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

  return <Animated.View entering={FadeIn.duration(180)} accessibilityViewIsModal style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 9, backgroundColor: theme.ground }}>
  <KeyboardAvoidingView behavior={process.env.EXPO_OS === 'web' ? undefined : 'padding'} style={{ flex: 1 }}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', width: '100%', maxWidth: 480, alignSelf: 'center', paddingHorizontal: 20, paddingTop: insets.top + 20, paddingBottom: Math.max(insets.bottom, 20), gap: 16 }}>
      <MascotFace size={64} />
      <Text accessibilityRole="header" style={{ ...ui.type.title, fontWeight: '800' }}>{t('Seni qanday chaqiraylik?')}</Text>
      <View style={{ gap: 6 }}>
        <Text nativeID="display-name-label" style={{ ...ui.type.body, fontWeight: '800' }}>{t('Ism yoki taxallus')}</Text>
        <TextInput value={value} onChangeText={(next) => { setValue(next); setError(''); }} editable={!busy} maxLength={DISPLAY_NAME_LIMIT}
          accessibilityLabel={t('Ism yoki taxallus')} accessibilityLabelledBy="display-name-label"
          autoCapitalize="words" autoCorrect={false} textContentType="nickname" autoComplete="nickname"
          returnKeyType="done" onSubmitEditing={() => { void submit(); }}
          placeholder={t('Ism yoki taxallus')} placeholderTextColor={theme.muted}
          style={{ minHeight: 52, borderWidth: 2, borderColor: theme.line, borderRadius: 14, backgroundColor: theme.card, color: theme.ink, fontFamily: 'Nunito', fontSize: 17, lineHeight: 24, paddingHorizontal: 14, paddingVertical: 12 }} />
      </View>
      {!!error && <Text accessibilityRole="alert" style={{ ...ui.type.body, color: theme.error }}>{error}</Text>}
      <Button label={busy ? t('Saqlanmoqda...') : t('Davom etish')} disabled={!valid || busy} onPress={() => { void submit(); }} />
      <Button label={t('Hozir emas')} look="quiet" disabled={busy} onPress={skipName} />
    </ScrollView>
  </KeyboardAvoidingView>
  </Animated.View>;
}
