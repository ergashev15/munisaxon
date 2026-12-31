import { Redirect, router, Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Both } from '@/components/both';
import { Icon } from '@/components/icon';
import { Button, Push } from '@/components/push';
import { RoomTray } from '@/components/room-tray';
import { RoomScene, type Said } from '@/components/room-scene';
import { speak, stopSpeaking } from '@/components/speak';
import { Text } from '@/components/text';
import { cares, cheapestFood, goodsFor, isCaredFor, isRoomOpen, lessonBefore, nextCare, starsLeft, thing } from '@/data/cat-home';
import { placedIn, placeOf, roomOf, rooms } from '@/data/house';
import { metWords } from '@/data/review';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';
import { theme, ui } from '@/theme';

/** One room of the kitten's house over the whole screen. */
export default function RoomScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { progress, stats, moveThing } = useProgress();
  const { home, xp } = stats;
  const insets = useSafeAreaInsets();
  const { width, height, fontScale } = useWindowDimensions();
  const met = metWords(progress, stats.reviewSchedule);
  const open = rooms.filter((room) => isRoomOpen(room, met, home));
  const [place, setPlace] = useState<{ id?: string; from: 1 | -1 }>({ id, from: -1 });
  const [said, setSaid] = useState<Said | null>(null);
  const [furnishing, setFurnishing] = useState(false);
  useEffect(() => stopSpeaking, []);
  const room = roomOf(place.id);
  if (!room || !open.includes(room)) return <Redirect href="/cat" />;

  const index = open.indexOf(room);
  const move = (step: 1 | -1) => { stopSpeaking(); setSaid(null); setPlace({ id: open[(index + step + open.length) % open.length].id, from: step }); };
  const stars = starsLeft(xp, home);
  const next = nextCare(home);
  const care = cares.find((item) => item.id === room.care);
  const lesson = care && lessonBefore(care.id, met);
  const food = care?.id === 'food';
  const poor = food && !lesson && stars < cheapestFood(met);
  const cared = !!care && isCaredFor(home, care.id) && !food;
  const empty = !room.pieces.some((piece) => home.owned.includes(piece.key));
  const buyable = goodsFor(room).some((item) => met[item.key] && !home.owned.includes(item.key));
  // The numbers of the layout belong to a room of 9:16; on wider screens it stands in the middle.
  const bar = furnishing ? 132 : 80;
  const scene = height - insets.bottom - bar;
  const stage = Math.min(width, scene * 0.62);
  const short = stage / fontScale < 350;

  const decorate = () => { stopSpeaking(); setSaid(null); setFurnishing(true); };
  const arrow = (step: 1 | -1) => {
    const target = open[(index + step + open.length) % open.length];
    return (
      <Push onPress={() => move(step)} accessibilityLabel={`${target.english}, ${t(target.own)}`} radius={18} border={theme.line} style={{ width: 52, height: 56, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ transform: [{ rotate: step < 0 ? '180deg' : '0deg' }] }}><Icon name="arrow" size={24} color={theme.brand} /></View>
      </Push>
    );
  };

  return (
    <View style={{ flex: 1, alignItems: 'center', backgroundColor: theme.wash }}>
      <Stack.Screen options={{ title: `${t(room.own)} | Jajji English` }} />
      <RoomScene key={room.id} room={room} width={stage} height={scene} from={place.from} onSay={setSaid}
        onTake={furnishing ? (piece) => { speak(thing(piece.key).english); moveThing(placeOf(room, piece.key)); } : undefined} />
      <View style={{ position: 'absolute', top: insets.top + 8, width: Math.max(stage, Math.min(width, 380)), paddingHorizontal: 12, gap: 10, pointerEvents: 'box-none' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: short ? 6 : 8 }}>
          <Push onPress={() => (router.canGoBack() ? router.back() : router.replace('/cat'))} accessibilityLabel={t('Mushukcha uyi')} radius={16} border={theme.line} style={{ width: 48, height: 48, alignItems: 'center', justifyContent: 'center' }}>
            <View style={{ transform: [{ rotate: '180deg' }] }}><Icon name="arrow" size={22} color={theme.brand} /></View>
          </Push>
          <Push onPress={() => speak(room.english)} accessibilityLabel={`${room.english}, ${t(room.own)}`} radius={16} border={theme.line} outer={{ flexShrink: 1 }} style={{ paddingHorizontal: short ? 9 : 14, minHeight: 48, justifyContent: 'center' }}>
            <Both english={room.english} own={t(room.own)} />
          </Push>
          <View style={{ flexGrow: 1 }} />
          <Push onPress={() => router.push({ pathname: '/shop', params: { room: room.id } })} accessibilityLabel={`${t('Do‘kon')}, ${t('{n} yulduz', { n: stars })}`} radius={16} border={buyable ? theme.action : theme.line}
            style={{ height: 48, flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 12 }}>
            <Icon name="star" size={22} /><Text maxFontSizeMultiplier={1.3} style={{ fontSize: 17, lineHeight: 23, fontWeight: '900' }}>{stars}</Text>
            {!short && <Text maxFontSizeMultiplier={1.2} style={{ fontSize: 15, lineHeight: 21, fontWeight: '800', color: theme.brand }}>Shop</Text>}
          </Push>
        </View>
        {furnishing ? null : said ? <Push onPress={() => speak([said.english, said.sentence])} accessibilityLiveRegion="polite" accessibilityLabel={`${said.english}. ${said.sentence}`} accessibilityHint={t('Eshitish uchun bos')} border={theme.line}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 10 }}>
          <Icon name="speaker" size={26} color={theme.brand} />
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={{ ...ui.type.card, fontWeight: '900' }}>{said.english} <Text style={{ color: theme.muted, fontWeight: '700' }}>- {said.own}</Text></Text>
            <Text style={{ ...ui.type.body, fontWeight: '800' }}>{said.sentence}</Text>
            <Text style={{ ...ui.type.label, color: theme.muted }}>{said.translation}</Text>
          </View>
        </Push> : empty && <View style={{ backgroundColor: theme.card, borderRadius: 18, borderWidth: 2, borderColor: theme.line, padding: 14, gap: 10 }}>
          <Both center english="My room is empty." own={t('Xonam bo‘m-bo‘sh.')} />
          <Button label={buyable ? 'Shop' : 'Learn to unlock'} own={buyable ? t('Do‘kon') : t('Darsda o‘rgansang, ochiladi')} onPress={() => router.push({ pathname: '/shop', params: { room: room.id } })} />
        </View>}
      </View>
      {furnishing ? <RoomTray room={room} width={width} height={bar} onDone={() => setFurnishing(false)} /> : <View style={{ height: bar, width: Math.min(width, 560), paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        {arrow(-1)}
        {care && <View style={{ flex: 1, minWidth: 0 }}>
          {lesson ? <Button label={short ? care.english : `First learn: ${care.english}`} own={t('Avval dars')} onPress={() => router.push({ pathname: '/lesson/[id]', params: { id: lesson } })} />
            : poor ? <Button label="Earn stars" own={t('Yulduz yig‘ish')} onPress={() => router.replace('/')} />
              : <Button label={care.english} own={cared ? t('Bajarildi') : t(care.title)} disabled={cared} look={next?.id === care.id ? 'main' : 'quiet'} onPress={() => router.push({ pathname: '/care/[id]', params: { id: care.id } })} />}
        </View>}
        {care ? <Push onPress={decorate} accessibilityLabel={`Decorate, ${t('Bezash')}`} radius={18} border={theme.line} style={{ width: 52, height: 56, alignItems: 'center', justifyContent: 'center' }}><Icon name="sofa" size={28} color={theme.brand} /></Push>
          : <View style={{ flex: 1, minWidth: 0 }}><Button look="quiet" label="Decorate" own={t('Bezash')} onPress={decorate} /></View>}
        {arrow(1)}
      </View>}
    </View>
  );
}

