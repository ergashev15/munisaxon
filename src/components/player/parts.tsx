import { useEffect, useState, type ReactNode } from 'react';
import { useWindowDimensions, View } from 'react-native';
import Animated, { cubicBezier, useReducedMotion, type CSSAnimationKeyframes } from 'react-native-reanimated';
import { Icon } from '@/components/icon';
import { Mascot } from '@/components/mascot';
import { Push } from '@/components/push';
import { speak } from '@/components/speak';
import { Text } from '@/components/text';
import { isScene, WordPicture } from '@/components/word-picture';
import type { Line, Prompt } from '@/data/session';
import { t } from '@/i18n';
import { easeOut, theme } from '@/theme';

export type Status = 'idle' | 'right' | 'wrong';

export function StepTitle({ children }: { children: string }) {
  const { width } = useWindowDimensions();
  return <Text accessibilityRole="header" style={{ fontSize: width < 600 ? 24 : 30, lineHeight: width < 600 ? 30 : 37, fontWeight: '900' }}>{children}</Text>;
}

/** The exercise under its title: in the middle of a phone screen, near the thumbs, instead of stuck to the top. */
export function StepBody({ children }: { children: ReactNode }) {
  return <View style={{ flexGrow: 1, justifyContent: 'center', gap: 20 }}>{children}</View>;
}

export function ListenKey({ text, size = 64, slow = false, label }: { text: string | string[]; size?: number; slow?: boolean; label?: string }) {
  return (
    <Push accessibilityLabel={label ?? (slow ? t('Sekin eshitish') : t('Eshitish'))} onPress={() => speak(text, { slow })}
      face={slow ? theme.card : theme.brand} border={slow ? theme.line : undefined} radius={size * 0.32}
      style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Icon name={slow ? 'slow' : 'speaker'} size={size * 0.5} color={slow ? theme.brand : theme.card} />
    </Push>
  );
}

const pop: CSSAnimationKeyframes = { from: { opacity: 0, transform: [{ scale: 0.94 }] }, to: { opacity: 1, transform: [{ scale: 1 }] } };

/** Short entrance for something that has just been revealed. */
export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reducedMotion = useReducedMotion();
  return <Animated.View style={{
    animationName: reducedMotion ? 'none' : pop, animationDuration: 220, animationDelay: delay, animationFillMode: 'both',
    animationTimingFunction: cubicBezier(...easeOut),
  }}>{children}</Animated.View>;
}

/** What the exercise asks about: text, sound, a picture or the lines of a story. */
export function PromptView({ prompt, children }: { prompt: Prompt; children?: ReactNode }) {
  const { width, height } = useWindowDimensions();
  const { text, say, imageKey, hideText, lines } = prompt;
  const short = height < 740;
  useEffect(() => { if (say) speak(say); }, [say]);

  if (lines) return <Lines lines={lines} compact />;
  if (imageKey) {
    // On the smallest phones the word stands beside its picture, so that the letters below stay on the screen.
    const beside = height < 620 && !!text;
    const size = beside ? 84 : Math.min(short ? 140 : 190, width * 0.5);
    return <View style={{ flexDirection: beside ? 'row' : 'column', alignItems: 'center', justifyContent: 'center', gap: beside ? 14 : 8 }}>
      <View style={{ backgroundColor: theme.card, borderRadius: 26, borderWidth: 2, borderColor: theme.line, padding: beside ? 8 : 14, overflow: 'hidden' }}>
        <WordPicture imageKey={imageKey} size={size} />
      </View>
      {text && <Text style={{ flexShrink: 1, fontSize: 26, fontWeight: '900' }}>{text}</Text>}
    </View>;
  }
  if (hideText && say) {
    return <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', gap: 14, paddingVertical: short ? 4 : 12 }}>
      <ListenKey text={say} size={short ? 84 : 104} />
      <ListenKey text={say} size={56} slow />
      {children}
    </View>;
  }
  const long = (text?.length ?? 0) > 22;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
      <Mascot size={short || width < 370 ? 84 : 112} />
      <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
        <View style={{ width: 16, height: 16, marginRight: -9, backgroundColor: theme.card, borderLeftWidth: 2, borderBottomWidth: 2, borderColor: theme.line, transform: [{ rotate: '45deg' }], zIndex: 1 }} />
        <View style={{ flexShrink: 1, flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: theme.card, borderWidth: 2, borderColor: theme.line, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 14 }}>
          {say && <ListenKey text={say} size={42} />}
          <Text style={{ flexShrink: 1, fontSize: long ? 19 : 25, lineHeight: long ? 27 : 32, fontWeight: '800' }}>{text}</Text>
        </View>
      </View>
    </View>
  );
}

/** The sentence in three parts, with the word that its picture shows in the middle. */
function marked({ english, word }: Line) {
  const found = word ? new RegExp(`(^|[^\\w’])${word}(?![\\w’])`).exec(english) : null;
  const at = found ? found.index + found[1].length : -1;
  return at < 0 ? [english] : [english.slice(0, at), word!, english.slice(at + word!.length)];
}

export function Lines({ lines, compact = false }: { lines: Line[]; compact?: boolean }) {
  const [translated, setTranslated] = useState(lines.some((line) => line.word));
  const { width } = useWindowDimensions();
  return (
    <View style={{ gap: compact ? 8 : 12 }}>
      <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
        <ListenKey text={lines.map((line) => line.english)} size={46} label={t('Hammasini eshitish')} />
        {!compact && <Push onPress={() => setTranslated(!translated)} accessibilityState={{ expanded: translated }} border={theme.line} radius={15}
          style={{ minHeight: 46, flexDirection: 'row', gap: 8, paddingHorizontal: 14, alignItems: 'center' }}>
          <Icon name="eye" size={22} color={theme.brand} />
          <Text style={{ color: theme.brand, fontWeight: '900', fontSize: 15 }}>{translated ? t('Tarjimani yashir') : t('Tarjimani ko‘rsat')}</Text>
        </Push>}
      </View>
      {compact && <View style={{ backgroundColor: theme.card, borderRadius: 18, borderWidth: 2, borderColor: theme.line, paddingVertical: 7 }}>
        {lines.map((line) => (
          <Push key={line.english} onPress={() => speak(line.english)} accessibilityHint={t('Eshitish uchun bos')} radius={10}
            style={{ paddingHorizontal: 14, paddingVertical: 4 }}>
            <Text style={{ fontSize: 16, lineHeight: 22, fontWeight: '800' }}>{line.english}</Text>
          </Push>
        ))}
      </View>}
      {!compact && lines.map((line) => {
        const reply = line.speaker === 'Do‘st';
        // The scenes of a story are shown large; those of single sentences and of a talk beside the text, so that all four fit on the page.
        const scene = !!line.imageKey && isScene(line.imageKey);
        const large = scene && !line.speaker && !line.imageKey!.startsWith('scene:');
        return (
          <Push key={line.english} onPress={() => speak(line.english)} accessibilityHint={t('Eshitish uchun bos')} border={theme.line}
            face={reply && !line.imageKey ? theme.wash : theme.card} outer={{ marginLeft: reply ? 28 : 0, marginRight: line.speaker && !reply ? 28 : 0 }}
            style={{ flexDirection: large ? 'column' : 'row', alignItems: 'center', gap: large ? 6 : 12, padding: 13, paddingHorizontal: 14, overflow: 'hidden' }}>
            {line.imageKey && <WordPicture imageKey={line.imageKey} size={large ? Math.min(260, width - 90) : scene ? (line.speaker ? 92 : 108) : 62} />}
            <View style={{ ...(large ? { alignSelf: 'stretch' } : { flex: 1 }), gap: 2 }}>
              {line.speaker && <Text style={{ color: theme.muted, fontSize: 13, fontWeight: '800' }}>{t(line.speaker)}</Text>}
              <Text style={{ fontSize: 18, lineHeight: 25, fontWeight: '800' }}>{marked(line).map((part, index) => (index === 1 ? <Text key="word" style={{ fontSize: 18, lineHeight: 25, color: theme.brand, fontWeight: '900', textDecorationLine: 'underline' }}>{part}</Text> : part))}</Text>
              {translated && <Text style={{ color: theme.muted, fontSize: 15, lineHeight: 21 }}>{t(line.uzbek)}</Text>}
            </View>
          </Push>
        );
      })}
    </View>
  );
}
