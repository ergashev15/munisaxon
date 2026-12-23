import type { ReactNode } from 'react';
import { useWindowDimensions, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { Icon } from '@/components/icon';
import { Mascot } from '@/components/mascot';
import { MotionPressable } from '@/components/motion-pressable';
import { Text } from '@/components/text';
import { WordPicture } from '@/components/word-picture';
import { getLesson, type Word } from '@/data/lessons';
import { surfaceShadow, theme } from '@/theme';

export function StudyProgress({ label, step, total }: { label: string; step: number; total: number }) {
  return (
    <View accessible accessibilityRole="progressbar" accessibilityLabel={label}
      accessibilityValue={{ min: 0, now: step, max: total }} style={{ gap: 8 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <Text style={{ color: theme.ink, fontWeight: '800', fontSize: 16, flexShrink: 1 }}>{label}</Text>
        <Text style={{ color: theme.primaryDark, fontSize: 16, fontWeight: '900', fontVariant: ['tabular-nums'] }}>
          {step} / {total}
        </Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 4 }}>
        {Array.from({ length: total }, (_, i) => (
          <View key={i} style={{
            flex: 1, height: 9, borderRadius: 6, backgroundColor: i < step ? theme.accent : theme.card,
          }} />
        ))}
      </View>
    </View>
  );
}

export function StudyTitle({ title, detail }: { title: string; detail?: string }) {
  const { width } = useWindowDimensions();
  return (
    <View style={{ gap: 4 }}>
      <Text accessibilityRole="header" style={{
        color: theme.ink, fontWeight: '900', fontSize: width < 370 ? 24 : width < 600 ? 27 : 32, textAlign: 'center',
      }}>{title}</Text>
      {detail && <Text style={{ color: theme.muted, textAlign: 'center', fontWeight: '600', fontSize: 16 }}>{detail}</Text>}
    </View>
  );
}

function Sparkles() {
  return (
    <Svg width={40} height={70} viewBox="0 0 40 70" accessible={false}>
      <Path fill={theme.card} d="M18 6Q20 21 33 22Q20 24 18 39Q16 24 3 22Q16 21 18 6Z" />
      <Path fill={theme.accent} d="M31 47Q32 54 39 55Q32 56 31 64Q30 56 23 55Q30 54 31 47Z" />
      <Circle cx={6} cy={51} r={2.6} fill={theme.card} />
    </Svg>
  );
}

function StudyArt({ color, children }: { color: string; children: ReactNode }) {
  return (
    <View style={{
      backgroundColor: color, borderRadius: 21, alignItems: 'center', justifyContent: 'center',
      paddingVertical: 14, overflow: 'hidden',
    }}>
      <View style={{ position: 'absolute', top: '15%', left: '6%' }}><Sparkles /></View>
      <View style={{ position: 'absolute', bottom: '13%', right: '6%', transform: [{ rotate: '180deg' }] }}>
        <Sparkles />
      </View>
      {children}
    </View>
  );
}

const frame = { backgroundColor: theme.card, borderRadius: 28, padding: 8, boxShadow: surfaceShadow };

type WordCardProps = {
  lessonId: string;
  word: Word;
  onListen?: () => void;
};

export function WordCard({ lessonId, word, onListen }: WordCardProps) {
  const { width, height } = useWindowDimensions();
  const compact = height < 740;
  const size = Math.min(Math.floor(width * 0.52), compact ? 138 : height < 860 ? 184 : 216);

  return (
    <View style={frame}>
      <StudyArt color={getLesson(lessonId)?.color ?? theme.background}>
        <View style={{ padding: 5, backgroundColor: theme.card, borderRadius: size * 0.18 + 5 }}>
          <WordPicture lessonId={lessonId} word={word} size={size} />
        </View>
      </StudyArt>
      <View style={{ padding: compact ? 10 : 16, alignItems: 'center', gap: compact ? 10 : 14 }}>
        <View style={{ alignSelf: 'stretch' }}>
          {onListen && <Text style={{
            color: theme.ink, fontSize: width < 370 || word.english.length > 10 ? 32 : 40, fontWeight: '900', textAlign: 'center',
          }}>{word.english}</Text>}
          <Text style={{
            color: onListen ? theme.muted : theme.ink, fontSize: onListen ? 22 : 30, fontWeight: '800', textAlign: 'center',
          }}>{word.uzbek}</Text>
        </View>
        {onListen && (
          <MotionPressable onPress={onListen} accessibilityRole="button" accessibilityLabel={`${word.english} so‘zini eshitish`}
            style={({ pressed }) => ({
              backgroundColor: pressed ? theme.peach : theme.cream, borderRadius: 24, borderWidth: 1.5,
              borderColor: theme.line, paddingHorizontal: 22, paddingVertical: 8, minHeight: 46,
              flexDirection: 'row', gap: 9, alignItems: 'center', justifyContent: 'center',
            })}>
            <Icon name="speaker" color={theme.primary} size={23} />
            <Text style={{ color: theme.primaryDark, fontWeight: '900', fontSize: 17 }}>Eshitish</Text>
          </MotionPressable>
        )}
        {onListen && <Text style={{ color: theme.muted, fontSize: 12, fontWeight: '700', textAlign: 'center' }}>
          Ovoz past bo‘lsa, telefonning media ovozini oshiring.
        </Text>}
      </View>
    </View>
  );
}

export function SummaryCard({ title, detail, xp, score }: {
  title: string;
  detail: string;
  xp?: number;
  score?: string;
}) {
  const { height } = useWindowDimensions();
  return (
    <View style={frame}>
      <StudyArt color={theme.peach}>
        <Mascot size={height < 740 ? 126 : 170} />
      </StudyArt>
      <View style={{ padding: 16, gap: 13 }}>
        <StudyTitle title={title} detail={detail} />
        {score && <Text style={{ color: theme.ink, textAlign: 'center', fontSize: 18, fontWeight: '800' }}>{score}</Text>}
        {!!xp && <View style={{
          flexDirection: 'row', alignItems: 'center', alignSelf: 'center', gap: 8, backgroundColor: theme.cream,
          paddingHorizontal: 18, paddingVertical: 8, borderRadius: 22,
        }}>
          <Icon name="star" />
          <Text style={{ color: theme.primaryDark, fontWeight: '900', fontSize: 19 }}>+{xp} XP</Text>
        </View>}
      </View>
    </View>
  );
}
