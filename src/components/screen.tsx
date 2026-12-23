import { router } from 'expo-router';
import { ScrollView, useWindowDimensions, View, type ScrollViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/icon';
import { Push } from '@/components/push';
import { Text } from '@/components/text';
import { t } from '@/i18n';
import { theme } from '@/theme';

export const pageWidth = 980;

export function usePageLayout() {
  const { width, fontScale } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const available = width - insets.left - insets.right;
  return {
    insets, available,
    gutter: available < 370 ? 14 : available < 700 ? 18 : 28,
    /** Menu at the side, and from `rail` on a second column with today's numbers. */
    side: available >= 900 && fontScale <= 1.3,
    rail: available >= 1160 && fontScale <= 1.3,
  };
}

type Props = ScrollViewProps & { maxWidth?: number; title?: string; detail?: string; back?: boolean };

export function Screen({ maxWidth = pageWidth, title, detail, back = false, contentContainerStyle, children, ...props }: Props) {
  const { gutter, insets, available } = usePageLayout();
  return (
    <ScrollView {...props} contentContainerStyle={[{
      flexGrow: 1, width: '100%', maxWidth, alignSelf: 'center', gap: 22,
      paddingLeft: gutter + insets.left, paddingRight: gutter + insets.right,
      paddingTop: back ? insets.top + 14 : 24, paddingBottom: Math.max(insets.bottom, 36),
    }, contentContainerStyle]}>
      {back && <Push onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} accessibilityLabel={t('Orqaga')} border={theme.line} radius={14} depth={3}
        outer={{ alignSelf: 'flex-start' }} style={{ width: 46, height: 44, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ transform: [{ rotate: '180deg' }] }}><Icon name="arrow" size={22} color={theme.brand} /></View>
      </Push>}
      {title && <View style={{ gap: 4 }}>
        <Text accessibilityRole="header" style={{ fontSize: available < 700 ? 29 : 36, lineHeight: available < 700 ? 37 : 45, fontWeight: '900' }}>{title}</Text>
        {detail && <Text style={{ fontSize: 17, lineHeight: 25, color: theme.muted }}>{detail}</Text>}
      </View>}
      {children}
    </ScrollView>
  );
}
