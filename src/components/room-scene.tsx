import { useEffect, useRef, useState } from 'react';
import { Image, Pressable, View } from 'react-native';
import Animated, { cubicBezier, useReducedMotion, type CSSAnimationKeyframes } from 'react-native-reanimated';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import { Draggable } from '@/components/draggable';
import { GrownKitten, Kitten, KittenClip, KittenScene, SadKitten, type Clip } from '@/components/kitten';
import { playEffect, speak } from '@/components/speak';
import { cares, catStage, illFilm, isCaredFor, isNamed, knownCares, lineOf, nextCare, thing, wallOf } from '@/data/cat-home';
import { boxOf, depth, fit, HOME, KITTEN_KEY, placedIn, placeOf, restOf, settle, zOf, type Act, type Piece, type Room } from '@/data/house';
import type { Done } from '@/data/curriculum';
import { metWords } from '@/data/review';
import { t } from '@/i18n';
import { useClear } from '@/state/clear';
import { useNight } from '@/state/night';
import { useProgress } from '@/state/progress';
import { easeOut, theme } from '@/theme';

/** The width of the kitten's square picture, as a part of the room's width. */
const KITTEN = 0.46;
/** How long the kitten walks through the whole width of the room, in milliseconds. */
const WALK = 1700;
const JUMP = 1170;
const STRETCH = 1850;
/** The name of a thing: its word from the lessons, or the care that happens there, in English only once that was taught. */
const nameOf = (piece: Piece, done: Done): { english?: string; own: string } => {
  const care = cares.find((item) => item.id === piece.care);
  return care ? { english: isNamed(care, done) ? care.english : undefined, own: t(care.title) } : { english: thing(piece.key).english || undefined, own: t(thing(piece.key).uzbek) };
};
/** How long the kitten stays busy with a thing. */
const BUSY = 3800;

const films: Partial<Record<Act, number>> = {
  eat: cares[0].action, wash: cares[1].action, play: cares[2].action,
  cook: require('../../assets/images/cat/cook.webp') as number, dine: require('../../assets/images/cat/dinner.webp') as number, brush: require('../../assets/images/cat/brush_teeth.webp') as number,
  love: require('../../assets/images/cat/pet_affection.webp') as number, enjoy: require('../../assets/images/cat/satisfied.webp') as number,
};
const moods: Partial<Record<Act, 'star' | 'reading' | 'listening' | 'cheer'>> = { look: 'star', read: 'reading', listen: 'listening', light: 'cheer' };

const nudge: CSSAnimationKeyframes = { '0%': { transform: [{ scaleX: 1 }, { scaleY: 1 }] }, '30%': { transform: [{ scaleX: 1.05 }, { scaleY: 0.93 }] }, '65%': { transform: [{ scaleX: 0.98 }, { scaleY: 1.04 }] }, '100%': { transform: [{ scaleX: 1 }, { scaleY: 1 }] } };
const swing: CSSAnimationKeyframes = { '0%': { transform: [{ rotate: '0deg' }] }, '30%': { transform: [{ rotate: '4deg' }] }, '65%': { transform: [{ rotate: '-3deg' }] }, '100%': { transform: [{ rotate: '0deg' }] } };

const backOf = (room: Room, home: Parameters<typeof wallOf>[0], night: boolean) => { const { image, night: dark } = room.id === 'living' ? wallOf(home) : room; return night ? dark : image; };

/** What was touched last; the kitten says it in the bubble of the room. */
export type Said = { key: string; english?: string; own: string; sentence: string; translation: string; /** The recordings of the line, when it is put together from words. */ spoken?: string[] };

/** A whole room. Touching a thing says its name, and the kitten walks to it and does something with it. `from` is the side the kitten comes in from. While it is being furnished, a touch only says the name; the row below puts things in and away. */
export function RoomScene({ room, width, height, from, onSay, furnishing }: { room: Room; width: number; height: number; from: 1 | -1; onSay: (said: Said | null) => void; furnishing: boolean }) {
  const { progress, stats, sounds, dragThing } = useProgress();
  const clear = useClear();
  const { home } = stats;
  const met = metWords(progress, stats.reviewSchedule);
  const done = { progress, stats };
  const still = useReducedMotion();
  const [spot, setSpot] = useState<[number, number]>([from > 0 ? 1.3 : -0.3, HOME[1]]);
  const [clip, setClip] = useState<Clip | null>(null);
  /** How long the way to `spot` takes. */
  const [pace, setPace] = useState(0);
  const [act, setAct] = useState<Act | 'pet' | null>(null);
  const petted = useRef(0);
  const [touched, setTouched] = useState({ key: '', count: 0 });
  /** The things that are open, lit or full now. */
  const [turned, setTurned] = useState<string[]>([]);
  const night = useNight();
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const later = (action: () => void, time: number) => { timers.current.push(setTimeout(action, time)); };
  const stop = () => { timers.current.forEach(clearTimeout); timers.current = []; };

  const go = (to: [number, number], then?: () => void) => {
    const way = Math.hypot(to[0] - spot[0], (to[1] - spot[1]) * height / width);
    if (still || way < 0.02) { setPace(0); setClip(null); setSpot(to); then?.(); return; }
    const time = Math.min(1500, Math.max(400, way * WALK));
    setPace(time);
    setClip(to[0] < spot[0] ? 'left' : 'right');
    setSpot(to);
    later(() => { setClip(null); then?.(); }, time);
  };
  const jump = (to: [number, number], then: () => void) => {
    if (still) { setSpot(to); then(); return; }
    setClip('jump');
    // It leaves the ground a little after the clip begins.
    later(() => { setPace(450); setSpot(to); }, 330);
    later(() => { setClip(null); then(); }, JUMP);
  };
  const stretch = (then: () => void) => {
    if (still) { then(); return; }
    setAct(null);
    setClip('stretch');
    later(() => { setClip(null); then(); }, STRETCH);
  };
  /** Now and then the resting kitten stretches; a hungry one just waits. */
  const idle = () => { if (!still && !['food', 'doctor'].includes(nextCare(home, met)?.id ?? '')) later(() => stretch(idle), 11000); };
  // The kitten's own places come with the first words for them.
  const here = settle(room, placedIn(room, home).filter((piece) => !piece.care || knownCares(met).some((care) => care.id === piece.care)), home.spots);
  const bed = restOf(room, home.spots);
  // Later steps start from where the kitten is by then, not from where it was at the touch.
  const steps = useRef({ go, idle, bed });
  steps.current = { go, idle, bed };
  const rest = () => { setAct(null); onSay(null); steps.current.go(steps.current.bed, () => steps.current.idle()); };
  useEffect(() => { later(() => steps.current.go(steps.current.bed, () => steps.current.idle()), 60); return stop; }, []);
    useEffect(() => { if (furnishing) { stop(); wanted.current = null; setAct(null); setClip(null); setPace(0); setSpot(steps.current.bed); setTurned([]); } }, [furnishing]);

  const isEmpty = (piece: Piece) => !!piece.empty && !!piece.care && !isCaredFor(home, piece.care);
  /** The thing the kitten asked for; the learner finds it in the room. */
  const wanted = useRef<string | null>(null);
  const ask = (piece: Piece, hint = false) => {
    const { english, own } = nameOf(piece, done);
    wanted.current = piece.key;
    onSay({ key: piece.key, own: t('Menga topib ber!'), sentence: `${english}, please!`, translation: hint ? own : '', spoken: [english!, 'Please'] });
    speak([english!, 'Please']);
  };
  const touch = (piece: Piece) => {
    if (wanted.current) {
      const right = piece.key === wanted.current;
      if (sounds) playEffect(right ? 'correct' : 'wrong');
      const sought = here.find((item) => item.key === wanted.current);
      setTouched({ key: piece.key, count: touched.count + 1 });
      // After a wrong one the kitten asks again, now with the meaning.
      if (!right && sought) { stop(); later(() => ask(sought, true), 500); return; }
      wanted.current = null;
      stop();
      onSay({ key: piece.key, ...nameOf(piece, done), sentence: 'Thanks!', translation: t('Rahmat'), spoken: ['Thanks'] });
      later(() => speak('Thanks'), 500);
      go(piece.layer === 'floor' && !piece.up && piece.at ? piece.at : spot, () => { setAct('enjoy'); later(rest, 2700); });
      return;
    }
    const name = nameOf(piece, done);
    const back = !!piece.turn && turned.includes(piece.key);
    const line = isEmpty(piece) ? piece.empty! : back ? piece.turn! : lineOf(piece, done);
    stop();
    setAct(null);
    setClip(null);
    setTouched({ key: piece.key, count: touched.count + 1 });
    onSay({ key: piece.key, ...name, sentence: line.say, translation: t(line.uz) });
    speak(!name.english || piece.care || piece.turn ? line.say : [name.english, line.say]);
    if (piece.turn) setTurned(back ? turned.filter((key) => key !== piece.key) : [...turned, piece.key]);
    // Closing a thing or finding the bowls empty is no reason to eat or wash.
    if (back || isEmpty(piece)) { later(rest, BUSY); return; }
    const does = ('act' in line && line.act) || piece.act;
    const act = () => { setAct(does); later(piece.act === 'sleep' ? () => stretch(rest) : rest, BUSY); };
    if (piece.up && piece.at) go([piece.at[0], piece.y + 0.03], () => jump(piece.at!, act));
    else go(piece.at ?? spot, act);
  };
  const thank = (word = 'Thanks') => { if (clear(word)) speak(word); };
  const pet = () => {
    stop();
    setClip(null);
    onSay(null);
    petted.current += 1;
    wanted.current = null;
    // Every third time it wants a thing of the room brought to its notice.
    const things = here.filter((piece) => !piece.care && !piece.prize && nameOf(piece, done).english);
    if (petted.current % 3 === 0 && things.length > 1) {
      setAct(null);
      const others = things.filter((piece) => piece.key !== touched.key);
      ask(others[Math.floor(Math.random() * others.length)]);
      return;
    }
    if (petted.current % 3 === 2) { setAct(null); thank(met['actions:Jump'] ? 'Jump' : 'Thanks'); jump(spot, rest); return; }
    setAct('pet');
    thank();
    later(rest, 2700);
  };

  /** The kitten stands where it was put down; let go over a thing, it goes to that thing. */
  const [lifted, setLifted] = useState(false);
  const lift = () => { stop(); wanted.current = null; setClip(null); setAct(null); onSay(null); setLifted(true); };
  const putKitten = (dx: number, dy: number) => {
    setLifted(false);
    const [x, y] = [spot[0] + dx / width, spot[1] + dy / height];
    const middle = [x * width, y * height - size * stage.tall * 0.35];
    const under = furnishing ? undefined : here.filter((piece) => piece.layer === 'floor' && piece.at).map((piece) => ({ piece, box: boxOf(piece, here, width, height) }))
      .filter(({ box }) => middle[0] > box.left && middle[0] < box.left + box.width && middle[1] > box.top && middle[1] < box.top + box.height).sort((a, b) => b.box.zIndex - a.box.zIndex)[0];
    setPace(0);
    if (under) { setSpot([x, y]); later(() => useThing.current(under.piece), 30); return; }
    const to = fit('floor', x, y);
    setSpot(to);
    dragThing(placeOf(room, KITTEN_KEY), to);
    later(() => steps.current.idle(), 0);
  };
  /** A thing stays where it was let go; let go over the kitten, the kitten uses it at once. */
  const putPiece = (piece: Piece, dx: number, dy: number) => {
    const box = boxOf(piece, here, width, height);
    const x = piece.x + dx / width;
    const foot = (box.top + box.height + dy) / height;
    const original = room.pieces.find((item) => item.key === piece.key)!;
    const table = original.on && here.find((item) => item.key === original.on);
    const top = table && boxOf(table, here, width, height);
    // Back over its table, the thing stands on it again.
    const back = top && x * width > top.left && x * width < top.left + top.width && foot * height > top.top - height * 0.06 && foot * height < top.top + top.height * 0.5;
    const to = back ? undefined : fit(piece.layer, x, piece.layer === 'wall' ? piece.y + dy / height : foot);
    dragThing(placeOf(room, piece.key), to);
    if (furnishing) return;
    const middle = [box.left + box.width / 2 + dx, box.top + box.height / 2 + dy];
    const near = Math.abs(middle[0] - spot[0] * width) < size * 0.42 && middle[1] > spot[1] * height - size * stage.tall * 1.1 && middle[1] < spot[1] * height + size * 0.1;
    if (near && piece.layer === 'floor') later(() => useThing.current(piece), 30);
  };
  // After a thing was moved the kitten has to go to its new place, so the newest function and thing are used.
  const useThing = useRef((_: Piece) => {});
  useThing.current = (piece) => { const moved = here.find((item) => item.key === piece.key); if (moved) touch(moved); };

  const stage = catStage(home);
  const next = nextCare(home, met);
  const size = width * KITTEN * depth(spot[1]);
  const film = act === 'pet' ? films.love : act ? films[act] : undefined;
  const mood = act && act !== 'pet' ? moods[act] : undefined;
  const lamp = here.find((piece) => piece.act === 'light' && turned.includes(piece.key));
  const fade = { transitionProperty: 'opacity', transitionDuration: still ? 0 : 200 } as const;
  const light = lamp && boxOf(lamp, here, width, height);
  // On the furniture the kitten is in front of the thing it uses, wherever its feet are.
  const user = here.find((piece) => piece.key === touched.key && piece.at && piece.at[0] === spot[0] && piece.at[1] === spot[1]);
  const z = Math.max(zOf('floor', spot[1]), user ? boxOf(user, here, width, height).zIndex + 2 : 0);

  return (
    <View style={{ width, height, overflow: 'hidden' }}>
      <Image source={backOf(room, home, night)} accessible={false} resizeMode="stretch" style={{ position: 'absolute', width, height }} />
      {here.map((piece) => {
        const { zIndex, ...box } = boxOf(piece, here, width, height);
        const pad = Math.max(0, (44 - Math.min(box.width, box.height)) / 2);
        const active = touched.key === piece.key;
        const on = turned.includes(piece.key);
        const second = piece.turn?.image;
        const part = piece.turn?.box ?? [0, 0, 1, 1];
        return (
          // The small things have a larger area for the finger around them.
          <Draggable key={piece.key} onLift={() => { if (!furnishing) { onSay(null); speak(nameOf(piece, done).english ?? piece.say); } }} onDrop={(dx, dy) => putPiece(piece, dx, dy)}
            style={{ position: 'absolute', zIndex, left: box.left - pad, top: box.top - pad, width: box.width + pad * 2, height: box.height + pad * 2, padding: pad }}>
          <Pressable disabled={furnishing && !!piece.care} onPress={() => (furnishing ? speak(thing(piece.key).english || piece.say) : touch(piece))} accessibilityRole="button" accessibilityLabel={Object.values(nameOf(piece, done)).filter(Boolean).join(', ')}
            style={{ width: box.width, height: box.height, opacity: piece.inFilm && active && act === piece.act ? 0 : 1 }}>
            <Animated.View key={active ? touched.count : 0} style={{
              transformOrigin: piece.layer === 'wall' ? '50% 0%' : '50% 100%', animationName: active && !still && !furnishing ? (piece.layer === 'wall' ? swing : nudge) : 'none',
              animationDuration: 420, animationTimingFunction: cubicBezier(...easeOut),
            }}>{second && <Animated.View style={{ position: 'absolute', left: box.width * part[0], top: box.height * part[1], opacity: on ? 1 : 0, ...fade }}><Image source={second} accessible={false} resizeMode="stretch" style={{ width: box.width * part[2], height: box.height * part[3] }} /></Animated.View>}
              <Animated.View style={{ opacity: on && second ? 0 : 1, ...fade }}><Image source={isEmpty(piece) ? piece.empty!.image : piece.image} accessible={false} resizeMode="stretch" style={{ width: box.width, height: box.height }} /></Animated.View></Animated.View>
          </Pressable>
          </Draggable>
        );
      })}
      {(night || light) && <View style={{ position: 'absolute', left: 0, top: 0, width, height, zIndex: 1500, pointerEvents: 'none' }}>
        {!light ? <View style={{ width, height, backgroundColor: '#1D2350', opacity: 0.2 }} /> : <Svg width={width} height={height}>
          <Defs>
            <RadialGradient id="lamp" gradientUnits="userSpaceOnUse" cx={light.left + light.width / 2} cy={light.top + light.height * 0.25} r={width * 0.95}>
              <Stop offset="0" stopColor="#FFE08A" stopOpacity={0.42} />
              <Stop offset="0.28" stopColor="#FFD36B" stopOpacity={0.12} />
              <Stop offset="0.6" stopColor={night ? '#1D2350' : '#FFD36B'} stopOpacity={night ? 0.16 : 0.03} />
              <Stop offset="1" stopColor={night ? '#1D2350' : '#FFD36B'} stopOpacity={night ? 0.34 : 0} />
            </RadialGradient>
          </Defs>
          <Rect width={width} height={height} fill="url(#lamp)" />
        </Svg>}
      </View>}
      <Animated.View style={{
        position: 'absolute', zIndex: lifted ? 1499 : z, left: 0, top: 0, width: size * 0.8, height: size * stage.tall,
        transform: [{ translateX: spot[0] * width - size * 0.4 }, { translateY: spot[1] * height - size * stage.tall }],
        transitionProperty: still || !pace ? 'none' : 'transform', transitionDuration: still ? 0 : pace, transitionTimingFunction: cubicBezier(0.3, 0.1, 0.7, 0.9),
      }}>
        <Draggable disabled={clip !== null} onLift={lift} onDrop={putKitten}>
        <Pressable onPress={pet} disabled={furnishing} accessibilityRole="button" accessibilityLabel={t('Mushukchani erkalash')} style={{ width: size * 0.8, height: size * stage.tall, alignItems: 'center', justifyContent: 'flex-end' }}>
          <View style={{ position: 'absolute', left: size * 0.17, bottom: -size * 0.205, width: size * 0.46, height: size * 0.46, borderRadius: size * 0.23, transform: [{ scaleY: 0.17 }], backgroundColor: theme.ink, opacity: lifted ? 0 : 0.14 }} />
          {/* The pictures are larger than the kitten in them; only the kitten itself takes touches. */}
          <View style={{ alignItems: 'center', pointerEvents: 'none' }}>
            {clip || act === 'sleep' ? <KittenClip key={`${clip ?? act}-${touched.count}`} clip={clip ?? 'sleep'} height={size * stage.tall}><GrownKitten image={stage.image} size={size} /></KittenClip>
              : film ? <KittenScene key={`${act}-${touched.count}`} source={film} size={size * Math.max(0.86, stage.tall * 1.25) * (user?.inFilm && act === 'wash' ? 1.5 : 1)} />
              : mood ? <Kitten key={`${mood}-${touched.count}`} mood={mood} height={size * Math.max(0.56, stage.tall * 0.9)} />
                : next?.id === 'doctor' ? <KittenScene source={illFilm} size={size * Math.max(0.86, stage.tall * 1.25)} />
                : next?.id === 'food' ? <SadKitten height={size * stage.tall} />
                  : <GrownKitten image={stage.image} size={size} />}
          </View>
        </Pressable>
        </Draggable>
      </Animated.View>
    </View>
  );
}
