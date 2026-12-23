import { Text as NativeText, type TextProps } from 'react-native';
import { theme } from '@/theme';

export function Text({ style, ...props }: TextProps) {
  return <NativeText {...props} style={[{ fontFamily: 'Nunito', fontWeight: '600', color: theme.ink }, style]} />;
}
