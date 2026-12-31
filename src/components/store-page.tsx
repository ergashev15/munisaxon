import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Kitten } from '@/components/kitten';
import { Button } from '@/components/push';
import { Text } from '@/components/text';
import { t } from '@/i18n';
import { openStore } from '@/state/store';
import { theme, ui } from '@/theme';

/** Stands in place of the app until it is updated in the store. */
export function StorePage() {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: theme.ground, alignItems: 'center', justifyContent: 'center', gap: 28, paddingHorizontal: 24, paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }}>
      <Kitten mood="star" height={200} />
      <View style={{ gap: 8 }}>
        <Text accessibilityRole="header" style={{ fontSize: 28, lineHeight: 36, fontWeight: '900', textAlign: 'center' }}>{t('Yangi darslar tayyor!')}</Text>
        <Text style={{ ...ui.type.body, color: theme.muted, textAlign: 'center' }}>{t('Davom etish uchun ilovani yangila.')}</Text>
      </View>
      <View style={{ width: '100%', maxWidth: 420 }}><Button label={t('Yangilash')} onPress={openStore} /></View>
    </View>
  );
}
