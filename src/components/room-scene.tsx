import { useEffect, useRef, useState } from 'react';
import { Image, Pressable, View } from 'react-native';
import Animated, { cubicBezier, useReducedMotion, type CSSAnimationKeyframes } from 'react-native-reanimated';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import { Icon } from '@/components/icon';
import { GrownKitten, Kitten, KittenClip, KittenScene, SadKitten, type Clip } from '@/components/kitten';
import { speak } from '@/components/speak';
import { cares, catStage, isCaredFor, nextCare, thing, wallOf } from '@/data/cat-home';
import { boxOf, depth, HOME, placedIn, zOf, type Act, type Piece, type Room } from '@/data/house';
import { t } from '@/i18n';
import { useNight } from '@/state/night';
import { useProgress } from '@/state/progress';
import { easeOut, theme } from '@/theme';

/** The width of the kitten's square picture, as a part of the room's width. */
const KITTEN = 0.46;
/** How long the kitten walks through the whole width of the room, in milliseconds. */
const WALK = 1700;
const JUMP = 1170;
const STRETCH = 1850;
/** The name of a thing: its word from the lessons, or the care that happens there. */
const nameOf = (piece: Piece) => {
  const care = cares.find((item) => item.id === piece.care);
  return care ? { english: care.english, own: t(care.title) } : { english: thing(piece.key).english, own: t(thing(piece.key).uzbek) };
};
/** How long the kitten stays busy with a thing. */
const BUSY = 3800;

const films: Partial<Record<Act, number>> = {
  eat: cares[0].action, wash: cares[1].action, play: cares[2].action,
  love: require('../../assets/images/cat/pet_affection.webp') as number, enjoy: require('../../assets/images/cat/satisfied.webp') as number,
};
const moods: Partial<Record<Act, 'star' | 'reading' | 'listening' | 'cheer'>> = { look: 'star', read: 'reading', listen: 'listening', light: 'cheer' };

const nudge: CSSAnimationKeyframes = { '0%': { transform: [{ scaleX: 1 }, { scaleY: 1 }] }, '30%': { transform: [{ scaleX: 1.05 }, { scaleY: 0.93 }] }, '65%': { transform: [{ scaleX: 0.98 }, { scaleY: 1.04 }] }, '100%': { transform: [{ scaleX: 1 }, { scaleY: 1 }] } };
const swing: CSSAnimationKeyframes = { '0%': { transform: [{ rotate: '0deg' }] }, '30%': { transform: [{ rotate: '4deg' }] }, '65%': { transform: [{ rotate: '-3deg' }] }, '100%': { transform: [{ rotate: '0deg' }] } };

const backOf = (room: Room, home: Parameters<typeof wallOf>[0], night: boolean) => { const { image, night: dark } = room.id === 'living' ? wallOf(home) : room; return night ? dark : image; };

/** What was touched last; the kitten says it in the bubble of the room. */
export type Said = { key: string; english: string; own: string; sentence: string; translation: string };

/** A whole room. Touching a thing says its name, and the kitten walks to it and does something with it. `from` is the side the kitten comes in from. While `onTake` is given the room is being furnished: a touch puts the thing away. */
export function RoomScene({ room, width, height, from, onSay, onTake }: { room: Room; width: number; height: number; from: 1 | -1; onSay: (said: Said | null) => void; onTake?: (piece: Piece) => void }) {
  const { stats: { home } } = useProgress();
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
  const idle = () => { if (!still && nextCare(home)?.id !== 'food') later(() => stretch(idle), 11000); };
  const here = placedIn(room, home);
  const keys = here.map((piece) => piece.key);
  // Later steps start from where the kitten is by then, not from where it was at the touch.
  const steps = useRef({ go, idle });
  steps.current = { go, idle };
  const rest = () => { setAct(null); onSay(null); steps.current.go(HOME, () => steps.current.idle()); };
  useEffect(() => { later(() => steps.current.go(HOME, () => steps.current.idle()), 60); return stop; }, []);
  const furnishing = !!onTake;
  useEffect(() => { if (furnishing) { stop(); setAct(null); setClip(null); setPace(0); setSpot(HOME); setTurned([]); } }, [furnishing]);

  const isEmpty = (piece: Piece) => !!piece.empty && !!piece.care && !isCaredFor(home, piece.care);
  const touch = (piece: Piece) => {
    const name = nameOf(piece);
    const back = !!piece.turn && turned.includes(piece.key);
    const line = isEmpty(piece) ? piece.empty! : back ? piece.turn! : piece;
    stop();
    setAct(null);
    setClip(null);
    setTouched({ key: piece.key, count: touched.count + 1 });
    onSay({ key: piece.key, ...name, sentence: line.say, translation: t(line.uz) });
    speak(piece.care || piece.turn ? line.say : [name.english, line.say]);
    if (piece.turn) setTurned(back ? turned.filter((key) => key !== piece.key) : [...turned, piece.key]);
    // Closing a thing or finding the bowls empty is no reason to eat or wash.
    if (line !== piece) { later(rest, BUSY); return; }
    const act = () => { setAct(piece.act); later(piece.act === 'sleep' ? () => stretch(rest) : rest, BUSY); };
    if (piece.up && piece.at) go([piece.at[0], piece.y + 0.03], () => jump(piece.at!, act));
    else go(piece.at ?? spot, act);
  };
  const pet = () => {
    stop();
    setClip(null);
    onSay(null);
    petted.current += 1;
    if (petted.current % 2 === 0) { setAct(null); speak('Jump'); jump(spot, rest); return; }
    setAct('pet');
    speak('Thanks');
    later(rest, 2700);
  };

  const stage = catStage(home);
  const next = nextCare(home);
  const size = width * KITTEN * depth(spot[1]);
  const film = act === 'pet' ? films.love : act ? films[act] : undefined;
  const mood = act && act !== 'pet' ? moods[act] : undefined;
  const lamp = here.find((piece) => piece.act === 'light' && turned.includes(piece.key));
  const fade = { transitionProperty: 'opacity', transitionDuration: still ? 0 : 200 } as const;
  const light = lamp && boxOf(lamp, keys, width, height);
  // On the furniture the kitten is in front of the thing it uses, wherever its feet are.
  const user = room.pieces.find((piece) => piece.key === touched.key && piece.at && piece.at[0] === spot[0] && piece.at[1] === spot[1]);
  const z = Math.max(zOf('floor', spot[1]), user ? boxOf(user, keys, width, height).zIndex + 2 : 0);

  return (
    <View style={{ width, height, overflow: 'hidden' }}>
      <Image source={backOf(room, home, night)} accessible={false} resizeMode="stretch" style={{ position: 'absolute', width, height }} />
      {here.map((piece) => {
        const { zIndex, ...box } = boxOf(piece, keys, width, height);
        const takes = onTake && !piece.care;
        const pad = Math.max(0, (44 - Math.min(box.width, box.height)) / 2);
        const active = touched.key === piece.key;
        const on = turned.includes(piece.key);
        const second = piece.turn?.image;
        const part = piece.turn?.box ?? [0, 0, 1, 1];
        return (
          <Pressable key={piece.key} disabled={furnishing && !takes} onPress={() => (takes ? onTake(piece) : touch(piece))} accessibilityHint={takes ? t('Olib qo‘yish') : undefined} hitSlop={pad} accessibilityRole="button" accessibilityLabel={`${nameOf(piece).english}, ${nameOf(piece).own}`}
            style={{ position: 'absolute', zIndex, ...box, opacity: piece.inFilm && active && act === piece.act ? 0 : 1 }}>
            <Animated.View key={active ? touched.count : 0} style={{
              transformOrigin: piece.layer === 'wall' ? '50% 0%' : '50% 100%', animationName: active && !still && !furnishing ? (piece.layer === 'wall' ? swing : nudge) : 'none',
              animationDuration: 420, animationTimingFunction: cubicBezier(...easeOut),
            }}>{second && <Animated.View style={{ position: 'absolute', left: box.width * part[0], top: box.height * part[1], opacity: on ? 1 : 0, ...fade }}><Image source={second} accessible={false} resizeMode="stretch" style={{ width: box.width * part[2], height: box.height * part[3] }} /></Animated.View>}
              <Animated.View style={{ opacity: on && second ? 0 : 1, ...fade }}><Image source={isEmpty(piece) ? piece.empty!.image : piece.image} accessible={false} resizeMode="stretch" style={{ width: box.width, height: box.height }} /></Animated.View></Animated.View>
            {takes && <View style={{ position: 'absolute', right: Math.min(box.width * 0.1, 8), top: Math.min(box.height * 0.1, 8), width: 24, height: 24, borderRadius: 12, backgroundColor: theme.card, borderWidth: 2, borderColor: theme.line, alignItems: 'center', justifyContent: 'center' }}><Icon name="close" size={12} color={theme.error} /></View>}
          </Pressable>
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
        position: 'absolute', zIndex: z, left: 0, top: 0, width: size * 0.8, height: size * stage.tall,
        transform: [{ translateX: spot[0] * width - size * 0.4 }, { translateY: spot[1] * height - size * stage.tall }],
        transitionProperty: 'transform', transitionDuration: still ? 0 : pace, transitionTimingFunction: cubicBezier(0.3, 0.1, 0.7, 0.9),
      }}>
        <Pressable onPress={pet} disabled={furnishing} accessibilityRole="button" accessibilityLabel={t('Mushukchani erkalash')} style={{ width: size * 0.8, height: size * stage.tall, alignItems: 'center', justifyContent: 'flex-end' }}>
          <View style={{ position: 'absolute', left: size * 0.15, bottom: -size * 0.02, width: size * 0.5, height: size * 0.09, borderRadius: size, backgroundColor: theme.ink, opacity: 0.14 }} />
          {/* The pictures are larger than the kitten in them; only the kitten itself takes touches. */}
          <View style={{ alignItems: 'center', pointerEvents: 'none' }}>
            {clip || act === 'sleep' ? <KittenClip key={`${clip ?? act}-${touched.count}`} clip={clip ?? 'sleep'} height={size * stage.tall}><GrownKitten image={stage.image} size={size} /></KittenClip>
              : film ? <KittenScene key={`${act}-${touched.count}`} source={film} size={size * Math.max(0.86, stage.tall * 1.25) * (user?.inFilm && act === 'wash' ? 1.5 : 1)} />
              : mood ? <Kitten key={`${mood}-${touched.count}`} mood={mood} height={size * Math.max(0.56, stage.tall * 0.9)} />
                : next?.id === 'food' ? <SadKitten height={size * stage.tall} />
                  : <GrownKitten image={stage.image} size={size} />}
          </View>
        </Pressable>
      </Animated.View>
    </View>
  );
}
