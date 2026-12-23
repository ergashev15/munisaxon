import { View } from 'react-native';
import { MotionPressable } from '@/components/motion-pressable';
import { Text } from '@/components/text';
import { useProgress } from '@/state/progress';
import { theme } from '@/theme';

export function Ages({ onChoose }: { onChoose?: () => void }) {
  const { ageGroup, setAgeGroup } = useProgress();

  return <View style={{ gap: 12 }}>
    <Text style={{ fontSize: 21, fontWeight: '900' }}>Yosh guruhi</Text>
    <View style={{ flexDirection: 'row', gap: 8 }}>
      {(['7-9', '10-12', '13-15'] as const).map(group => {
        const active = ageGroup === group;
        return <MotionPressable key={group} flex={1} accessibilityRole="button" accessibilityLabel={`${group} yosh`}
          accessibilityState={{ selected: active }} onPress={() => { void setAgeGroup(group); onChoose?.(); }}
          style={({ pressed }) => ({
            minHeight: 46, borderRadius: 15, alignItems: 'center', justifyContent: 'center',
            backgroundColor: active ? theme.primary : theme.cream, borderWidth: 1.5,
            borderColor: active ? theme.primary : theme.line, opacity: pressed ? 0.75 : 1,
            boxShadow: active && !pressed ? `0 3px 0 ${theme.primaryDark}` : undefined,
          })}>
          <Text style={{ color: active ? theme.card : theme.ink, fontSize: 17, fontWeight: '900' }}>{group.replace('-', '–')}</Text>
        </MotionPressable>;
      })}
    </View>
    <Text style={{ color: theme.muted, fontSize: 14, fontWeight: '700' }}>Mashqlar yoshingga moslanadi.</Text>
  </View>;
}
