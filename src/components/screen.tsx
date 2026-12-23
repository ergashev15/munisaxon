import { ScrollView, useWindowDimensions, type ScrollViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const pageWidth = 1160;

export function usePageLayout() {
  const { width, fontScale } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const available = width - insets.left - insets.right;
  return {
    insets,
    available,
    gutter: available < 370 ? 14 : available < 700 ? 18 : 28,
    desktop: available >= 1000 && fontScale <= 1.15,
  };
}

type Props = ScrollViewProps & { maxWidth?: number };

export function Screen({ maxWidth = 760, contentContainerStyle, ...props }: Props) {
  const { gutter, insets } = usePageLayout();
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      {...props}
      contentContainerStyle={[{
        flexGrow: 1, width: '100%', maxWidth, alignSelf: 'center',
        paddingLeft: gutter + insets.left, paddingRight: gutter + insets.right,
        paddingTop: gutter, paddingBottom: Math.max(insets.bottom, 32), gap: 18,
      }, contentContainerStyle]}
    />
  );
}
