import { router } from 'expo-router';
import { Image, View } from 'react-native';
import { Icon } from '@/components/icon';
import { GrownKitten, KittenScene, SadKitten } from '@/components/kitten';
import { Push } from '@/components/push';
import { speak } from '@/components/speak';
import { Text } from '@/components/text';
import { cares, catStage, illFilm, isCaredFor, isNamed, isRoomOpen, knownCares, nextCare, partOfDay, wantedCares } from '@/data/cat-home';
import { greetings, roomOf, type RoomId } from '@/data/house';
import { metWords } from '@/data/review';
import { t } from '@/i18n';
import { useClear } from '@/state/clear';
import { setNight, useNight } from '@/state/night';
import { useProgress } from '@/state/progress';
import { theme } from '@/theme';

/** Where the rooms are in the picture of the house: left, top, width and height as parts of it. */
const zones: [RoomId, number, number, number, number][] = [
  ['bedroom', 0.101, 0.237, 0.39, 0.202], ['bathroom', 0.511, 0.237, 0.383, 0.202],
  ['study', 0.101, 0.463, 0.383, 0.201], ['living', 0.512, 0.463, 0.382, 0.201],
  ['kitchen', 0.101, 0.687, 0.383, 0.231], ['garden', 0.512, 0.687, 0.382, 0.231],
];

/** The kitten where it is now: at the place of the next care, and in bed when the day is done. */
function Resident({ size }: { size: number }) {
  const { progress, stats } = useProgress();
  const { home } = stats;
  const met = metWords(progress, stats.reviewSchedule);
  const next = nextCare(home, met);
  const stage = catStage(home);
  if (next?.id === 'doctor') return <KittenScene source={illFilm} size={size * Math.max(0.86, stage.tall * 1.25)} />;
  return !next && knownCares(met).length && partOfDay() === 'evening' ? <KittenScene source={cares[3].action} size={size} /> : next?.id === 'food' ? <SadKitten height={size * stage.tall} /> : <GrownKitten image={stage.image} size={size} />;
}

function RoomDoor({ id, width, height }: { id: RoomId; width: number; height: number }) {
  const { progress, stats } = useProgress();
  const { home } = stats;
  const room = roomOf(id)!;
  const met = metWords(progress, stats.reviewSchedule);
  const open = isRoomOpen(room, met, home);
  const next = nextCare(home, met);
  const bed = isRoomOpen(roomOf('bedroom')!, met, home) && knownCares(met).length && partOfDay() === 'evening' ? 'bedroom' : 'living';
  const here = open && (next && next.id !== 'doctor' ? next.id === room.care : id === bed);
  const care = knownCares(met).find((item) => item.id === room.care);
  const named = isNamed(room, { progress, stats });
  const done = !!care && isCaredFor(home, care.id);
  const wanted = !!care && wantedCares(home, met).includes(care);
  const kitten = height * 0.8;
  return (
    <Push radius={14} face="transparent" disabled={!open} accessibilityState={{ disabled: !open }} onPress={() => router.push({ pathname: '/room/[id]', params: { id } })}
      accessibilityLabel={[named && room.english, t(room.own), !open && t('hali yopiq'), here && t('Mushukcha')].filter(Boolean).join(', ')} style={{ width, height, overflow: 'hidden' }}>
      {here && <View style={{ position: 'absolute', right: width * 0.04, width: kitten, bottom: height * 0.02, alignItems: 'center' }}><Resident size={kitten} /></View>}
      {!open && <View style={{ position: 'absolute', left: 0, top: 0, width, height, backgroundColor: theme.ink, opacity: 0.5 }} />}
      {!open && <View style={{ position: 'absolute', left: 0, right: 0, top: height * 0.2, alignItems: 'center' }}>
        <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: theme.card, alignItems: 'center', justifyContent: 'center' }}><Icon name="lock" size={18} color={theme.muted} /></View>
      </View>}
      {care && (done || wanted) && <View style={{ position: 'absolute', right: 4, top: 4, width: 32, height: 32, borderRadius: 16, borderWidth: 2, borderColor: done ? theme.success : here ? theme.actionEdge : theme.line, backgroundColor: theme.card, alignItems: 'center', justifyContent: 'center' }}>
        {done ? <Icon name="check" size={17} color={theme.success} /> : <Image source={care.image} accessible={false} resizeMode="contain" style={{ width: 21, height: 21 }} />}
      </View>}
      <View style={{ position: 'absolute', left: 4, bottom: 4, maxWidth: width - 8, backgroundColor: theme.card, borderRadius: 9, paddingHorizontal: 7, paddingVertical: 2 }}>
        <Text maxFontSizeMultiplier={1.2} style={{ fontSize: 13, lineHeight: 17, fontWeight: '900' }}>{named ? room.english : t(room.own)}</Text>
        {named && <Text maxFontSizeMultiplier={1.2} style={{ fontSize: 11, lineHeight: 14, fontWeight: '700', color: theme.muted }}>{t(room.own)}</Text>}
      </View>
    </Push>
  );
}

/** The kitten's house, open like a toy house. Every room can be entered. */
export function KittenHouse({ width }: { width: number }) {
  const height = width * 1.25;
  const night = useNight();
  const clear = useClear();
  const other = night ? greetings.day : greetings.night;
  return (
    <View style={{ width, height, borderRadius: 22, overflow: 'hidden' }}>
      <Image source={night ? require('../../assets/images/house/house_map_night.jpg') as number : require('../../assets/images/house/house_map.jpg') as number} accessible={false} style={{ position: 'absolute', width, height }} />
      {zones.map(([id, x, y, w, h]) => <View key={id} style={{ position: 'absolute', left: x * width, top: y * height }}><RoomDoor id={id} width={w * width} height={h * height} /></View>)}
      <Push radius={22} border={theme.line} outer={{ position: 'absolute', left: 10, top: 10 }} onPress={() => { if (clear(other.say)) speak(other.say); setNight(!night); }}
        accessibilityLabel={clear(other.say) ? `${other.say} ${t(other.uz)}` : t(other.uz)} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}><Icon name={night ? 'sun' : 'moon'} size={26} /></Push>
    </View>
  );
}
