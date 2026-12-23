import type { PressableProps } from 'react-native';
import { MotionPressable } from '@/components/motion-pressable';
import { Text } from '@/components/text';
import { theme } from '@/theme';

type Props = PressableProps & { label: string; secondary?: boolean };
export function ActionButton({ label, secondary = false, disabled, ...props }: Props) {
  return (
    <MotionPressable {...props} disabled={disabled} accessibilityRole="button" style={({ pressed }) => ({
      backgroundColor: secondary ? theme.cream : theme.primary, borderRadius: 18, minHeight: 54,
      borderWidth: secondary ? 1.5 : 0, borderColor: theme.peach,
      boxShadow: pressed ? 'none' : `0 3px 0 ${secondary ? theme.line : theme.primaryDark}`,
      alignItems: 'center', justifyContent: 'center', opacity: disabled ? 0.5 : pressed ? 0.85 : 1,
      paddingHorizontal: 18, paddingVertical: 11,
    })}>
      <Text style={{ color: secondary ? theme.primaryDark : theme.card, fontSize: 18, fontWeight: '900', textAlign: 'center' }}>{label}</Text>
    </MotionPressable>
  );
}
