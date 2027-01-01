import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, View, type LayoutRectangle, type ViewInstance } from 'react-native';
import { Reveal } from '@/components/player/reveal';
import { speak, useHeardWord } from '@/components/speak';
import { Text } from '@/components/text';
import { meaningsOf } from '@/data/meanings';
import { useProgress } from '@/state/progress';
import { theme } from '@/theme';

/** Brings a line that is read into view; the lesson player knows how. */
export const KeepInView = createContext<(view: ViewInstance) => void>(() => {});

const SIDE = 3;

/** A line of a story: the word that is heard is marked, and a pressed word shows its meaning. `open` is the first word of the meaning shown. */
export function Words({ text, open, onOpen }: { text: string; open: number | null; onOpen: (word: number | null) => void }) {
  const { language } = useProgress();
  const heard = useHeardWord(text);
  const reading = heard >= 0;
  const keep = useContext(KeepInView);
  const box = useRef<ViewInstance>(null);
  const meanings = useMemo(() => meaningsOf(text), [text]);
  const places = useRef<LayoutRectangle[]>([]);
  const [width, setWidth] = useState(0);
  const [bubble, setBubble] = useState({ width: 0, height: 0 });
  const close = useRef(onOpen);
  close.current = onOpen;
  // The meaning makes room for the line that is read.
  useEffect(() => { if (!reading) return; close.current(null); if (box.current) keep(box.current); }, [reading, keep]);

  const meaning = open === null ? null : meanings[open];
  const first = meaning && places.current[meaning.from];
  // Words that belong together can stand on two rows; the bubble is then over the first row.
  const last = meaning && first ? places.current.slice(meaning.from, meaning.to + 1).filter((place) => Math.abs(place.y - first.y) < 2).at(-1) : null;
  const middle = first && last ? (first.x + last.x + last.width) / 2 : 0;
  const left = Math.max(0, Math.min(width - bubble.width, middle - bubble.width / 2));
  return (
    <View ref={box} collapsable={false} onLayout={(event) => setWidth(event.nativeEvent.layout.width)} style={{ flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -SIDE }}>
      {text.split(' ').map((word, index) => {
        const its = meanings[index];
        const shown = !!meaning && index >= meaning.from && index <= meaning.to;
        return (
          <Pressable key={index} accessible={false} tabIndex={-1} disabled={!its} hitSlop={2} onLayout={(event) => { places.current[index] = event.nativeEvent.layout; }}
            onPress={(event) => {
              event.stopPropagation();
              if (!its) return;
              if (shown) { onOpen(null); return; }
              speak(its.text);
              onOpen(its.from);
            }}
            style={{ paddingHorizontal: SIDE, paddingVertical: 2, borderRadius: 8, backgroundColor: index === heard ? theme.action : shown ? theme.brandSoft : 'transparent' }}>
            <Text style={{ fontSize: 18, lineHeight: 25, fontWeight: '800' }}>{word}</Text>
          </Pressable>
        );
      })}
      {meaning && first && <View onLayout={(event) => { const { width: w, height: h } = event.nativeEvent.layout; setBubble({ width: w, height: h }); }}
        accessibilityLiveRegion="polite" style={{ position: 'absolute', left, top: first.y - bubble.height - 7, maxWidth: Math.min(260, width), opacity: bubble.width ? 1 : 0, zIndex: 2, pointerEvents: 'none' }}>
        <Reveal key={meaning.from}>
          <View style={{ backgroundColor: theme.ink, borderRadius: 13, paddingHorizontal: 13, paddingVertical: 7 }}>
            {meaning.to > meaning.from && <Text style={{ color: theme.line, fontSize: 14, lineHeight: 19, fontWeight: '700' }}>{meaning.text}</Text>}
            <Text style={{ color: theme.card, fontSize: 17, lineHeight: 23, fontWeight: '800' }}>{language === 'ru' ? meaning.ru : meaning.uz}</Text>
          </View>
          <View style={{ position: 'absolute', bottom: -4, left: Math.max(12, Math.min(bubble.width - 24, middle - left - 6)), width: 12, height: 12, backgroundColor: theme.ink, transform: [{ rotate: '45deg' }], zIndex: -1 }} />
        </Reveal>
      </View>}
    </View>
  );
}
