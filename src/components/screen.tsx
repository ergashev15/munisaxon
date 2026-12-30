import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Keyboard, KeyboardAvoidingView, ScrollView, useWindowDimensions, View, type ScrollViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/icon';
import { Push } from '@/components/push';
import { Text } from '@/components/text';
import { t } from '@/i18n';
import { theme, ui } from '@/theme';

export const pageWidth = 980;

export function usePageLayout() {
  const { width, fontScale } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const available = width - insets.left - insets.right;
  return {
    insets, available, fontScale,
    gutter: available < 370 ? 14 : available < 700 ? 16 : 28,
    /** Menu at the side, and from `rail` on a second column with today's numbers. */
    side: available >= 900 && fontScale <= 1.3,
    rail: available >= 1160 && fontScale <= 1.3,
  };
}

/** True while the keyboard of a phone is open. */
export function useTyping() {
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    const ios = process.env.EXPO_OS === 'ios';
    const shown = Keyboard.addListener(ios ? 'keyboardWillShow' : 'keyboardDidShow', () => setTyping(true));
    const hidden = Keyboard.addListener(ios ? 'keyboardWillHide' : 'keyboardDidHide', () => setTyping(false));
    return () => { shown.remove(); hidden.remove(); };
  }, []);
  return typing;
}

type Props = ScrollViewProps & { maxWidth?: number; title?: string; detail?: string; back?: boolean };

export function Screen({ maxWidth = pageWidth, title, detail, back = false, contentContainerStyle, children, ...props }: Props) {
  const { gutter, insets, available } = usePageLayout();
  // The three buttons of older Android phones stand on the page itself, so nothing may scroll behind them.
  const strip = process.env.EXPO_OS === 'android' && back && insets.bottom > 30 ? insets.bottom : 0;
  const page = (
    <ScrollView keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets {...props} contentContainerStyle={[{
      flexGrow: 1, width: '100%', maxWidth, alignSelf: 'center', gap: ui.space.section,
      paddingLeft: gutter + insets.left, paddingRight: gutter + insets.right,
      paddingTop: back ? insets.top + 12 : 16, paddingBottom: strip ? 24 : Math.max(insets.bottom, 24),
    }, contentContainerStyle]}>
      {back && <Push onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} accessibilityLabel={t('Orqaga')} face="transparent"
        outer={{ alignSelf: 'flex-start', marginLeft: -10, marginBottom: -10 }} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ transform: [{ rotate: '180deg' }] }}><Icon name="arrow" size={24} color={theme.muted} /></View>
      </Push>}
      {title && <View style={{ gap: 4 }}>
        <Text accessibilityRole="header" style={{ ...(available < 700 ? ui.type.title : { fontSize: 32, lineHeight: 40 }), fontWeight: '800' }}>{title}</Text>
        {detail && <Text style={{ ...ui.type.body, color: theme.muted }}>{detail}</Text>}
      </View>}
      {children}
    </ScrollView>
  );
  // iOS moves the page above the keyboard by itself; Android needs the page to become shorter.
  return process.env.EXPO_OS === 'android' ? <KeyboardAvoidingView behavior="padding" style={{ flex: 1, backgroundColor: theme.ground, paddingBottom: strip }}>{page}</KeyboardAvoidingView> : page;
}
