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
import { curriculum, describeNode, isNodeDone, type Node, type Unit } from '@/data/curriculum';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';
import { easeOut, theme, tones } from '@/theme';

const NODE = 88;
const STEP = 128;
const TOP = 58;
const swing = [0, 0.62, 1, 0.62, 0, -0.62, -1, -0.62];
const bannerHeight = 98;

const bob: CSSAnimationKeyframes = { '0%': { transform: [{ translateY: 0 }] }, '50%': { transform: [{ translateY: -5 }] }, '100%': { transform: [{ translateY: 0 }] } };
const open: CSSAnimationKeyframes = { from: { opacity: 0, transform: [{ scale: 0.95 }] }, to: { opacity: 1, transform: [{ scale: 1 }] } };

type NodeState = 'done' | 'current' | 'later';

function PathNode({ node, state, tone, onPress, label }: { node: Node; state: NodeState; tone: typeof tones[number]; onPress: () => void; label: string }) {
  const lit = state !== 'later';
  const image = node.kind === 'words';
  const inner = NODE - 16;
  return (
    <Push onPress={onPress} accessibilityLabel={label} radius={NODE / 2} depth={7} face={lit ? tone.face : '#C9D8B2'} edge={lit ? tone.edge : '#AFC194'}
      style={{ width: NODE, height: NODE - 4, alignItems: 'center', justifyContent: 'center' }}>
      {image ? (
        <View style={{ width: inner, height: inner - 4, borderRadius: inner / 2, backgroundColor: theme.card, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
          <View style={{ opacity: lit ? 1 : 0.62 }}><WordPicture imageKey={node.coverKey!} size={50} still={state !== 'current'} /></View>
        </View>
      ) : <Icon name={node.kind === 'story' ? 'book' : node.kind === 'talk' ? 'chat' : 'letters'} size={44} color={lit ? theme.card : '#4F6A3D'} />}
      {state === 'done' && <View style={{ position: 'absolute', right: -5, bottom: -3, width: 30, height: 30, borderRadius: 15, backgroundColor: theme.action, borderWidth: 3, borderColor: theme.ground, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="check" size={15} />
      </View>}
    </Push>
  );
}

function UnitBanner({ unit, index, done }: { unit: Unit; index: number; done: number }) {
  const tone = tones[unit.tone];
  return (
    <View style={{ backgroundColor: theme.ground, paddingTop: 10, paddingBottom: 6 }}>
      <View style={{ minHeight: bannerHeight, borderRadius: 22, overflow: 'hidden', backgroundColor: tone.face, flexDirection: 'row' }}>
        <View style={{ flex: 1, paddingHorizontal: 20, paddingVertical: 14, gap: 2, justifyContent: 'center' }}>
          <Text accessibilityRole="header" style={{ color: theme.card, fontSize: 22, lineHeight: 29, fontWeight: '900' }}>{index + 1}. {t(unit.title)}</Text>
          <Text style={{ color: theme.card, fontSize: 15, lineHeight: 21, fontWeight: '700' }}>{t(unit.detail)}</Text>
        </View>
        <Text style={{ alignSelf: 'center', color: theme.card, fontSize: 18, lineHeight: 25, fontWeight: '900', paddingRight: 20 }}>{done}/{unit.nodes.length}</Text>
      </View>
    </View>
  );
}

function UnitPath({ unit, width, states, selected, onSelect }: { unit: Unit; width: number; states: NodeState[]; selected: string | null; onSelect: (id: string | null) => void }) {
  const reducedMotion = useReducedMotion();
  const tone = tones[unit.tone];
  const reach = Math.min(112, width / 2 - NODE / 2 - 8);
  const flip = unit.tone % 2 ? -1 : 1;
  const x = (index: number) => width / 2 + swing[index % swing.length] * reach * flip;
  const y = (index: number) => TOP + NODE / 2 + index * STEP;
  const active = unit.nodes.findIndex((node) => node.id === selected);
  const card = 206;
  const height = Math.max(TOP + unit.nodes.length * STEP + 12, active >= 0 ? y(active) + NODE / 2 + card : 0);
  const road = (from: number, to: number) => {
    let line = `M${x(from)} ${y(from)}`;
    for (let i = from; i < to; i++) line += `C${x(i)} ${y(i) + STEP / 2} ${x(i + 1)} ${y(i + 1) - STEP / 2} ${x(i + 1)} ${y(i + 1)}`;
    return line;
  };
  const reached = states.findIndex((state) => state !== 'done');
  const last = unit.nodes.length - 1;
  // The kitten sits in the bend opposite the first wide turn.
  const kittenRoom = width / 2 + reach * 0.4 - NODE / 2;
  const kitten = Math.min(134, kittenRoom);

  return (
    <View style={{ height, width }}>
      <Svg width={width} height={height} style={{ position: 'absolute' }} accessible={false}>
        {last > 0 && <Path d={road(0, last)} stroke={theme.line} strokeWidth={16} fill="none" strokeLinecap="round" />}
        {reached !== 0 && last > 0 && <Path d={road(0, reached === -1 ? last : reached)} stroke={tone.face} strokeOpacity={0.45} strokeWidth={16} fill="none" strokeLinecap="round" />}
      </Svg>
      {unit.nodes.length > 3 && kitten > 84 && <View style={{ position: 'absolute', top: y(2) - kitten * 0.5, [flip > 0 ? 'left' : 'right']: Math.max(0, kittenRoom - kitten) / 2 }}><Mascot size={kitten} /></View>}
      {unit.nodes.map((node, index) => {
        const { title } = describeNode(node);
        const state = states[index];
        return (
          <View key={node.id} style={{ position: 'absolute', left: x(index) - NODE / 2, top: y(index) - NODE / 2 }}>
            <PathNode node={node} state={state} tone={tone} onPress={() => onSelect(selected === node.id ? null : node.id)}
              label={`${title}${state === 'done' ? `, ${t('tugatilgan')}` : ''}`} />
          </View>
        );
      })}
      {states.includes('current') && active === -1 && (() => {
        const index = states.indexOf('current');
        return (
          <Animated.View style={{
            position: 'absolute', left: x(index) - 70, width: 140, top: y(index) - NODE / 2 - 47, alignItems: 'center', pointerEvents: 'none',
            animationName: reducedMotion ? 'none' : bob, animationDuration: 1500, animationIterationCount: 'infinite', animationTimingFunction: 'ease-in-out',
          }}>
            <View style={{ backgroundColor: theme.card, borderWidth: 2, borderColor: theme.line, borderRadius: 13, paddingHorizontal: 14, paddingVertical: 5 }}>
              <Text style={{ color: tone.face, fontSize: 16, lineHeight: 22, fontWeight: '900' }}>{t('Boshla')}</Text>
            </View>
            <View style={{ width: 12, height: 12, marginTop: -7, backgroundColor: theme.card, borderRightWidth: 2, borderBottomWidth: 2, borderColor: theme.line, transform: [{ rotate: '45deg' }] }} />
          </Animated.View>
        );
      })()}
      {active >= 0 && (() => {
        const node = unit.nodes[active];
        const { title, detail } = describeNode(node);
        const cardWidth = Math.min(width, 330);
        const left = Math.min(Math.max(0, x(active) - cardWidth / 2), width - cardWidth);
        const arrow = x(active) - left;
        return (
          <Animated.View key={node.id} style={{
            position: 'absolute', top: y(active) + NODE / 2 + 13, left, width: cardWidth, transformOrigin: `${arrow}px 0px`,
            animationName: reducedMotion ? 'none' : open, animationDuration: 180, animationTimingFunction: cubicBezier(...easeOut),
          }}>
            <View style={{ position: 'absolute', left: arrow - 9, top: -8, width: 18, height: 18, backgroundColor: tone.face, transform: [{ rotate: '45deg' }], borderRadius: 3 }} />
            <View style={{ backgroundColor: tone.face, borderRadius: 20, padding: 18, gap: 14 }}>
              <View style={{ gap: 2 }}>
                <Text style={{ color: theme.card, fontSize: 20, lineHeight: 27, fontWeight: '900' }}>{title}</Text>
                <Text numberOfLines={2} style={{ color: theme.card, fontSize: 15, lineHeight: 21, fontWeight: '700' }}>{detail}</Text>
              </View>
              <Button label={states[active] === 'done' ? t('Takrorlash') : t('Darsni boshlash')}
                onPress={() => { onSelect(null); router.push({ pathname: '/lesson/[id]', params: { id: node.id } }); }} />
            </View>
          </Animated.View>
        );
      })()}
    </View>
  );
}

export default function HomeScreen() {
  const { progress, stats, ageGroup } = useProgress();
  const { available, gutter, side, rail } = usePageLayout();
  const [selected, setSelected] = useState<string | null>(null);
  const scroll = useRef<ScrollViewInstance>(null);
  const units = curriculum[ageGroup];
  const done = units.map((unit) => unit.nodes.map((node) => isNodeDone(node, { progress, stats })));
  const currentId = units.flatMap((unit) => unit.nodes)[done.flat().indexOf(false)]?.id;
  const width = Math.min(540, available - (side ? 248 : 0) - (rail ? 320 : 0) - gutter * 2);

  // Open the page at the lesson that comes next.
  const start = useRef(false);
  const touched = useRef(false);
  useEffect(() => {
    if (start.current) return;
    start.current = true;
    let offset = 0;
    let target = 0;
    for (const unit of units) {
      const index = unit.nodes.findIndex((node) => node.id === currentId);
      if (index >= 0) {
        if (offset > 0 || index > 1) target = offset + Math.max(0, index - 1) * STEP;
        break;
      }
      offset += bannerHeight + 16 + TOP + unit.nodes.length * STEP + 12;
    }
    if (!target) return;
    const go = (y: number) => { if (!touched.current) scroll.current?.scrollTo({ y, animated: false }); };
    if (process.env.EXPO_OS === 'web') { go(target); return; }
    // On a phone the sticky banners start listening a little after the first frame and miss an earlier jump.
    // The second, one-point move tells them where the page is.
    const timers = [setTimeout(() => go(target), 60), setTimeout(() => go(target + 1), 600)];
    return () => timers.forEach(clearTimeout);
  }, [units, currentId]);

  return (
    <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'center' }}>
      <ScrollView ref={scroll} onScrollBeginDrag={() => { touched.current = true; }} style={{ flex: 1 }} stickyHeaderIndices={units.map((_, index) => index * 2)}
        contentContainerStyle={{ width: width + gutter * 2, alignSelf: 'center', paddingHorizontal: gutter, paddingBottom: 60 }}>
        {units.flatMap((unit, index) => [
          <UnitBanner key={`${unit.id}-banner`} unit={unit} index={index} done={done[index].filter(Boolean).length} />,
          <UnitPath key={unit.id} unit={unit} width={width} selected={selected} onSelect={setSelected}
            states={unit.nodes.map((node, i) => (done[index][i] ? 'done' : node.id === currentId ? 'current' : 'later'))} />,
        ])}
      </ScrollView>
      {rail && <View style={{ width: 320, paddingTop: 22, paddingRight: 26, gap: 26 }}>
        <StatusRow />
        <DailyGoal />
      </View>}
    </View>
  );
}
