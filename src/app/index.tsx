import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ScrollView, View, type ScrollViewInstance } from 'react-native';
import Animated, { cubicBezier, useReducedMotion, type CSSAnimationKeyframes } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { DailyGoal } from '@/components/daily-goal';
import { Icon } from '@/components/icon';
import { Mascot } from '@/components/mascot';
import { Button, Push } from '@/components/push';
import { usePageLayout } from '@/components/screen';
import { StatusRow } from '@/components/status-row';
import { Text } from '@/components/text';
import { WordPicture } from '@/components/word-picture';
import { letterGroup, letterRange } from '@/data/alphabet';
import { describeNode, isNodeDone, isOpen, nextNode, type Node, type Unit, stages, units } from '@/data/curriculum';
import { levelOf } from '@/data/levels';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';
import { easeOut, theme, tones, ui } from '@/theme';

const NODE = 88;
const STEP = 152;
const LABEL = 164;
const TOP = 54;
const swing = [0, 0.62, 1, 0.62, 0, -0.62, -1, -0.62];
const bannerHeight = 82;

const open: CSSAnimationKeyframes = { from: { opacity: 0, transform: [{ scale: 0.95 }] }, to: { opacity: 1, transform: [{ scale: 1 }] } };

/** A `locked` lesson waits for the one before it; a `later` one is open but not finished yet. */
type NodeState = 'done' | 'current' | 'later' | 'locked';

/** The kitten's paw print: a finished lesson is stamped with it. */
function Paw({ size, color }: { size: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40" accessible={false}>
      <Path fill={color} d="M20 19c7 0 11 5 11 10 0 6-6 6-11 6S9 35 9 29c0-5 4-10 11-10ZM7 12c3 0 4.5 3 4.5 6S10 23 7.5 23 3 20 3 17.5 4.5 12 7 12ZM15 4c3 0 4.5 3.5 4.5 6.5S18 16 15.5 16 11 13 11 10 12.5 4 15 4ZM25 4c2.5 0 4 3 4 6s-2 6-4.5 6-4-2.5-4-5.5S22 4 25 4ZM33 12c2.5 0 4 3 4 5.5S35 23 32.5 23s-4-2-4-5 1.5-6 4.5-6Z" />
    </Svg>
  );
}

/** A lesson is a picture card, not a coin: the picture fills it and the unit's colour frames it. */
function PathNode({ node, near, state, tone, onPress, label }: { node: Node; near: boolean; state: NodeState; tone: typeof tones[number]; onPress: () => void; label: string }) {
  const lit = state === 'done' || state === 'current';
  const image = node.kind === 'words' || node.kind === 'sentences';
  const quiet = '#4F6A3D';
  return (
    <Push onPress={onPress} accessibilityLabel={label} radius={24} face={lit ? tone.face : '#C9D8B2'}
      style={{ width: NODE, height: NODE, alignItems: 'center', justifyContent: 'center' }}>
      {image ? (
        <View style={{ width: NODE - 10, height: NODE - 10, borderRadius: 19, backgroundColor: theme.card, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
          {near && <View style={{ opacity: lit ? 1 : 0.62 }}><WordPicture imageKey={node.coverKey!} size={62} still={state !== 'current'} /></View>}
        </View>
      ) : node.kind === 'letters' ? <Text maxFontSizeMultiplier={1} style={{ fontSize: 27, lineHeight: 34, fontWeight: '900', color: lit ? theme.card : quiet }}>{letterRange(letterGroup(node.id))}</Text>
        : <Icon name={node.kind === 'story' ? 'book' : node.kind === 'talk' ? 'chat' : node.kind === 'check' ? 'star' : node.kind === 'exam' ? 'goal' : 'letters'} size={46} color={lit ? theme.card : quiet} />}
      {node.kind === 'sentences' && <View style={{ position: 'absolute', left: -8, bottom: -7, width: 32, height: 32, borderRadius: 12, backgroundColor: lit ? tone.face : '#AFC194', borderWidth: 3, borderColor: theme.ground, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="chat" size={16} color={theme.card} />
      </View>}
      {state === 'done' && <View style={{ position: 'absolute', right: -10, bottom: -8, width: 38, height: 38, borderRadius: 19, backgroundColor: theme.action, borderWidth: 3, borderColor: theme.ground, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '14deg' }] }}>
        <Paw size={23} color={theme.ink} />
      </View>}
      {state === 'locked' && <View style={{ position: 'absolute', right: -8, bottom: -7, width: 32, height: 32, borderRadius: 16, backgroundColor: theme.card, borderWidth: 3, borderColor: theme.ground, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="lock" size={17} color={theme.muted} />
      </View>}
    </Push>
  );
}

function UnitBanner({ unit, done, minHeight, onHeight }: { unit: typeof units[number]; done: number; minHeight?: number; onHeight: (height: number) => void }) {
  const tone = tones[unit.tone];
  return (
    <View onLayout={({ nativeEvent }) => onHeight(nativeEvent.layout.height)} style={{ minHeight, backgroundColor: theme.ground, paddingTop: 10, paddingBottom: 6 }}>
      <View style={{ minHeight: bannerHeight, borderRadius: 18, backgroundColor: tone.face, flexDirection: 'row' }}>
        <View style={{ flex: 1, minWidth: 0, paddingHorizontal: 14, paddingVertical: 12, gap: 2, justifyContent: 'center' }}>
          <Text style={{ color: theme.card, ...ui.type.label, fontWeight: '700' }}>{t('{n}-daraja', { n: levelOf(unit.stage) + 1 })}, {t('{n}-bosqich', { n: unit.stage + 1 })}: {t(stages[unit.stage].title)}</Text>
          <Text accessibilityRole="header" style={{ color: theme.card, ...ui.type.section, fontWeight: '800' }}>{unit.place + 1}. {t(unit.title)}</Text>
          <Text style={{ color: theme.card, ...ui.type.label, fontWeight: '700' }}>{t(unit.detail)}</Text>
        </View>
        <Text style={{ alignSelf: 'center', color: theme.card, fontSize: 16, lineHeight: 22, fontWeight: '800', paddingRight: 14 }}>{done}/{unit.nodes.length}</Text>
      </View>
    </View>
  );
}

type PathSize = { height: number; nodes: number[] };

function UnitPath({ unit, near, width, states, current, selected, onSelect, onSize }: { /** The lesson that comes next, wherever it is on the path. */ current?: Node; unit: Unit; /** Close to the screen: only then are its pictures loaded. */ near: boolean; width: number; states: NodeState[]; selected: string | null; onSelect: (id: string | null) => void; onSize: (size: PathSize) => void }) {
  const reducedMotion = useReducedMotion();
  const [labelHeights, setLabelHeights] = useState<Record<string, number>>({});
  const [cardHeight, setCardHeight] = useState(206);
  const tone = tones[unit.tone];
  const reach = Math.min(112, width / 2 - NODE / 2 - 8);
  const flip = unit.tone % 2 ? -1 : 1;
  const x = (index: number) => width / 2 + swing[index % swing.length] * reach * flip;
  // Long translations grow the path instead of being clipped or touching the next lesson.
  const stride = (index: number) => Math.max(STEP, NODE + 28 + (labelHeights[unit.nodes[index].id] ?? 40));
  const y = (index: number) => TOP + NODE / 2 + unit.nodes.slice(0, index).reduce((total, _, i) => total + stride(i), 0);
  const active = unit.nodes.findIndex((node) => node.id === selected);
  const height = Math.max(y(unit.nodes.length - 1) + NODE / 2 + (labelHeights[unit.nodes.at(-1)!.id] ?? 40) + 24, active >= 0 ? y(active) + NODE / 2 + cardHeight + 29 : 0);
  const road = (from: number, to: number) => {
    let line = `M${x(from)} ${y(from)}`;
    for (let i = from; i < to; i++) {
      const bend = (y(i + 1) - y(i)) / 2;
      line += `C${x(i)} ${y(i) + bend} ${x(i + 1)} ${y(i + 1) - bend} ${x(i + 1)} ${y(i + 1)}`;
    }
    return line;
  };
  const reached = states.findIndex((state) => state !== 'done');
  const last = unit.nodes.length - 1;
  // The kitten sits in the bend opposite the first wide turn.
  const kittenRoom = width / 2 + reach * 0.4 - NODE / 2;
  const kitten = Math.min(134, kittenRoom);

  return (
    <View onLayout={() => onSize({ height, nodes: unit.nodes.map((_, index) => y(index) - NODE / 2) })} style={{ height, width }}>
      <Svg width={width} height={height} style={{ position: 'absolute' }} accessible={false}>
        {last > 0 && <Path d={road(0, last)} stroke={theme.line} strokeWidth={16} fill="none" strokeLinecap="round" />}
        {reached !== 0 && last > 0 && <Path d={road(0, reached === -1 ? last : reached)} stroke={tone.face} strokeOpacity={0.45} strokeWidth={16} fill="none" strokeLinecap="round" />}
      </Svg>
      {near && unit.nodes.length > 3 && kitten > 84 && <View style={{ position: 'absolute', top: y(2) - kitten * 0.5, [flip > 0 ? 'left' : 'right']: Math.max(0, kittenRoom - kitten) / 2 }}><Mascot size={kitten} /></View>}
      {unit.nodes.map((node, index) => {
        const { title } = describeNode(node);
        const state = states[index];
        return [
          <View key={node.id} style={{ position: 'absolute', left: x(index) - NODE / 2, top: y(index) - NODE / 2 }}>
            <PathNode node={node} near={near} state={state} tone={tone} onPress={() => onSelect(selected === node.id ? null : node.id)}
              label={`${title}${state === 'done' ? `, ${t('tugatilgan')}` : state === 'locked' ? `, ${t('hali yopiq')}` : ''}`} />
          </View>,
          // The button already says the name to screen readers. The open card takes the place of the label.
          active !== index && <View key={`${node.id}-name`} aria-hidden importantForAccessibility="no-hide-descendants" style={{ position: 'absolute', left: Math.min(Math.max(0, x(index) - LABEL / 2), width - LABEL), width: LABEL, top: y(index) + NODE / 2 + 5, alignItems: 'center', pointerEvents: 'none' }}>
            <Text onLayout={({ nativeEvent }) => {
              const next = Math.ceil(nativeEvent.layout.height);
              setLabelHeights((old) => old[node.id] === next ? old : { ...old, [node.id]: next });
            }} style={{ alignSelf: 'stretch', fontSize: 14, lineHeight: 19, textAlign: 'center', fontWeight: '800', color: state === 'done' || state === 'current' ? theme.ink : theme.muted, backgroundColor: theme.ground, borderRadius: 8, paddingHorizontal: 6 }}>{title}</Text>
          </View>,
        ];
      })}
      {states.includes('current') && active === -1 && (() => {
        const index = states.indexOf('current');
        return (
          <View style={{ position: 'absolute', left: x(index) - 70, width: 140, top: y(index) - NODE / 2 - 22, alignItems: 'center', pointerEvents: 'none' }}>
            <View style={{ backgroundColor: theme.action, borderWidth: 3, borderColor: theme.ground, borderRadius: 13, paddingHorizontal: 12, paddingVertical: 2 }}>
              <Text style={{ fontSize: 16, lineHeight: 22, fontWeight: '900' }}>{t('Boshla')}</Text>
            </View>
          </View>
        );
      })()}
      {active >= 0 && (() => {
        const node = unit.nodes[active];
        const { title, detail } = describeNode(node);
        // A closed lesson leads to the one that opens the way to it.
        const first = states[active] === 'locked' ? current : undefined;
        const cardWidth = Math.min(width, 330);
        const left = Math.min(Math.max(0, x(active) - cardWidth / 2), width - cardWidth);
        const arrow = x(active) - left;
        return (
          <Animated.View key={node.id} style={{
            position: 'absolute', top: y(active) + NODE / 2 + 13, left, width: cardWidth, transformOrigin: `${arrow}px 0px`,
            animationName: reducedMotion ? 'none' : open, animationDuration: 180, animationTimingFunction: cubicBezier(...easeOut),
          }}>
            <View style={{ position: 'absolute', left: arrow - 9, top: -8, width: 18, height: 18, backgroundColor: tone.face, transform: [{ rotate: '45deg' }], borderRadius: 3 }} />
            <View onLayout={({ nativeEvent }) => setCardHeight(Math.ceil(nativeEvent.layout.height))} style={{ backgroundColor: tone.face, borderRadius: 18, padding: 14, gap: 12 }}>
              <View style={{ gap: 2 }}>
                <Text style={{ color: theme.card, ...ui.type.card, fontWeight: '800' }}>{title}</Text>
                <Text style={{ color: theme.card, ...ui.type.label, fontWeight: '700' }}>{first ? t('Avval dars: {title}', { title: describeNode(first).title }) : detail}</Text>
              </View>
              <Button label={states[active] === 'done' ? t('Takrorlash') : t('Darsni boshlash')}
                onPress={() => { onSelect(null); router.push({ pathname: '/lesson/[id]', params: { id: (first ?? node).id } }); }} />
            </View>
          </Animated.View>
        );
      })()}
    </View>
  );
}

export default function HomeScreen() {
  const { progress, stats, start: from } = useProgress();
  const { available, gutter, side, rail } = usePageLayout();
  const [selected, setSelected] = useState<string | null>(null);
  const scroll = useRef<ScrollViewInstance>(null);
  const [banners, setBanners] = useState<Record<string, number>>({});
  const [paths, setPaths] = useState<Record<string, PathSize>>({});
  // On the web the pinned banners lie on top of each other, so a taller one would show under the next.
  const tallest = process.env.EXPO_OS === 'web' && Object.keys(banners).length ? Math.ceil(Math.max(...Object.values(banners))) : undefined;
  const done = units.map((unit) => unit.nodes.map((node) => isNodeDone(node, { progress, stats })));
  const current = nextNode(from, { progress, stats });
  const currentId = current?.id;
  // The pictures of the whole path would fill the memory of a small phone, so only the units around the screen have theirs.
  const [near, setNear] = useState(() => {
    const index = Math.max(0, units.findIndex((unit) => unit.nodes.some((node) => node.id === currentId)));
    return [index - 1, index + 1];
  });
  const look = (y: number, height: number) => {
    let top = 0;
    let first = units.length;
    let last = -1;
    units.forEach((unit, index) => {
      const bottom = top + (banners[unit.id] ?? 0) + (paths[unit.id]?.height ?? 0);
      if (bottom > y - height * 1.5 && top < y + height * 2.5) { first = Math.min(first, index); last = index; }
      top = bottom;
    });
    if (last >= 0) setNear((old) => (old[0] === first && old[1] === last ? old : [first, last]));
  };
  const width = Math.min(540, available - (side ? 248 : 0) - (rail ? 320 : 0) - gutter * 2);

  // Open the page at the lesson that comes next.
  const start = useRef(false);
  const touched = useRef(false);
  useEffect(() => {
    if (start.current) return;
    let offset = 0;
    let target = 0;
    for (const unit of units) {
      if (!banners[unit.id] || !paths[unit.id]) return;
      const index = unit.nodes.findIndex((node) => node.id === currentId);
      if (index >= 0) {
        if (offset > 0 || index > 1) target = offset + Math.max(0, paths[unit.id].nodes[Math.max(0, index - 1)] - TOP);
        break;
      }
      offset += banners[unit.id] + paths[unit.id].height;
    }
    if (!target) { start.current = true; return; }
    const go = (y: number) => { start.current = true; if (!touched.current) scroll.current?.scrollTo({ y, animated: false }); };
    // On a phone the sticky banners start listening a little after the first frame and miss an earlier jump.
    // The second, one-point move tells them where the page is.
    const timers = [setTimeout(() => go(target), 100), setTimeout(() => go(target + 1), 600)];
    return () => timers.forEach(clearTimeout);
  }, [currentId, banners, paths]);

  return (
    <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'center' }}>
      <ScrollView ref={scroll} scrollEventThrottle={50} onScroll={({ nativeEvent }) => look(nativeEvent.contentOffset.y, nativeEvent.layoutMeasurement.height)} onScrollBeginDrag={() => { touched.current = true; }} style={{ flex: 1 }} stickyHeaderIndices={units.map((_, index) => index * 2)}
        contentContainerStyle={{ width: width + gutter * 2, alignSelf: 'center', paddingHorizontal: gutter, paddingBottom: 60 }}>
        {units.flatMap((unit, index) => [
          <UnitBanner key={`${unit.id}-banner`} unit={unit} done={done[index].filter(Boolean).length} minHeight={tallest}
            onHeight={(height) => setBanners((old) => old[unit.id] === height ? old : { ...old, [unit.id]: height })} />,
          <UnitPath key={unit.id} unit={unit} near={index >= near[0] && index <= near[1]} width={width} current={current} selected={selected} onSelect={setSelected}
            states={unit.nodes.map((node, i) => (done[index][i] ? 'done' : node.id === currentId ? 'current' : isOpen(from, { progress, stats }, node.id) ? 'later' : 'locked'))}
            onSize={(size) => setPaths((old) => JSON.stringify(old[unit.id]) === JSON.stringify(size) ? old : { ...old, [unit.id]: size })} />,
        ])}
      </ScrollView>
      {rail && <View style={{ width: 320, paddingTop: 22, paddingRight: 26, gap: 26 }}>
        <StatusRow />
        <DailyGoal />
      </View>}
    </View>
  );
}
