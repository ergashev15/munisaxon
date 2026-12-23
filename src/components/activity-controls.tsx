import { Image, View } from 'react-native';
import { Icon } from '@/components/icon';
import { MotionPressable } from '@/components/motion-pressable';
import { Text } from '@/components/text';
import { wordImages } from '@/data/word-images';
import { surfaceShadow, theme } from '@/theme';

export function ActivityTools({ back, onBack, translated, onTranslate }: {
  back: string;
  onBack: () => void;
  translated?: boolean;
  onTranslate?: () => void;
}) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
      <MotionPressable accessibilityRole="button" onPress={onBack}
        style={({ pressed }) => ({ flexDirection: 'row', minHeight: 44, alignItems: 'center', gap: 4, opacity: pressed ? 0.6 : 1 })}>
        <View style={{ transform: [{ rotate: '180deg' }] }}><Icon name="chevron" size={18} /></View>
        <Text style={{ fontSize: 16, fontWeight: '800', color: theme.ink }}>{back}</Text>
      </MotionPressable>
      {onTranslate && (
        <MotionPressable accessibilityRole="button" accessibilityState={{ expanded: translated }} onPress={onTranslate}
          style={({ pressed }) => ({
            minHeight: 44, borderRadius: 18, paddingHorizontal: 14, justifyContent: 'center',
            backgroundColor: pressed ? theme.peach : theme.cream,
          })}>
          <Text style={{ fontSize: 15, fontWeight: '800', color: theme.primaryDark }}>
            {translated ? 'Tarjimani yashir' : 'Tarjimasini ko‘r'}
          </Text>
        </MotionPressable>
      )}
    </View>
  );
}

export function ListenButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <MotionPressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => ({
      backgroundColor: pressed ? theme.peach : theme.cream, borderColor: theme.line, borderWidth: 1.5,
      paddingHorizontal: 16, paddingVertical: 10, borderRadius: 22, minHeight: 48,
      flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
    })}>
      <Icon name="speaker" color={theme.primary} />
      <Text style={{ flexShrink: 1, color: theme.primaryDark, fontWeight: '900', fontSize: 17 }}>{label}</Text>
    </MotionPressable>
  );
}

export function ReadingLine({ line, translated, onListen }: {
  line: { english: string; uzbek: string; speaker?: string; imageKey?: string };
  translated: boolean;
  onListen: () => void;
}) {
  const reply = line.speaker === 'Do‘st';
  return (
    <View style={{ paddingLeft: reply ? 24 : 0, paddingRight: line.speaker && !reply ? 24 : 0 }}>
      <MotionPressable accessibilityRole="button" onPress={onListen} accessibilityHint="Gapni eshitish"
        style={({ pressed }) => ({
          flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, opacity: pressed ? 0.7 : 1,
          backgroundColor: reply ? theme.cream : theme.card, boxShadow: surfaceShadow,
          borderRadius: 22, borderBottomLeftRadius: line.speaker && !reply ? 5 : 22, borderBottomRightRadius: reply ? 5 : 22,
        })}>
        {line.imageKey && <Image source={wordImages[line.imageKey]} accessible={false} style={{ width: 52, height: 52, borderRadius: 10 }} />}
        <View style={{ flex: 1, gap: 3 }}>
          {line.speaker && <Text style={{ color: theme.primaryDark, fontWeight: '900', fontSize: 14 }}>{line.speaker}</Text>}
          <Text style={{ color: theme.ink, fontSize: 18, fontWeight: '800' }}>{line.english}</Text>
          {translated && <Text style={{ color: theme.muted, fontSize: 15, fontWeight: '600' }}>{line.uzbek}</Text>}
        </View>
        <Icon name="speaker" color={theme.primary} size={22} />
      </MotionPressable>
    </View>
  );
}

export function AnswerOption({ index, title, detail, correct, disabled, onPress }: {
  index: number;
  title: string;
  detail?: string;
  correct?: boolean;
  disabled?: boolean;
  onPress: () => void;
}) {
  return (
    <MotionPressable accessibilityRole="button" disabled={disabled} onPress={onPress} style={(state) => ({
      flexDirection: 'row', alignItems: 'center', gap: 12, padding: 11, minHeight: 58, borderRadius: 19,
      backgroundColor: correct ? '#E1F2E8' : theme.card, borderWidth: 2,
      borderColor: correct ? theme.success : !disabled && (state.pressed || ('hovered' in state && state.hovered)) ? theme.peach : theme.card,
    })}>
      <View style={{ width: 33, height: 33, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: correct ? theme.success : theme.cream }}>
        {correct ? <Icon name="check" size={20} color={theme.card} />
          : <Text style={{ color: theme.primaryDark, fontWeight: '900', fontSize: 16 }}>{String.fromCharCode(65 + index)}</Text>}
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={{ color: theme.ink, fontSize: 17, fontWeight: '800' }}>{title}</Text>
        {detail && <Text style={{ color: theme.muted, fontSize: 14, fontWeight: '600' }}>{detail}</Text>}
      </View>
    </MotionPressable>
  );
}
