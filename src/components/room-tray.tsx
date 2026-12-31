import { router } from 'expo-router';
import { Image, ScrollView, View } from 'react-native';
import { Icon } from '@/components/icon';
import { Push } from '@/components/push';
import { speak } from '@/components/speak';
import { Text } from '@/components/text';
import { goods, goodsFor, isWall, starsLeft, thing, wallOf, walls } from '@/data/cat-home';
import { placedIn, placeOf, rooms, type Room } from '@/data/house';
import { metWords } from '@/data/review';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';
import { theme } from '@/theme';

/** The things for one room in a row. A touch puts a thing in its place or away; one that is not bought yet leads to the shop. */
export function RoomTray({ room, width, height, onDone }: { room: Room; width: number; height: number; onDone: () => void }) {
  const { progress, stats, moveThing, paintRoom } = useProgress();
  const { home, xp } = stats;
  const met = metWords(progress, stats.reviewSchedule);
  const stars = starsLeft(xp, home);
  const placed = placedIn(room, home);
  const things = room.pieces.filter((piece) => !piece.care).map((piece) => ({ key: piece.key, image: piece.image, price: goods.find((item) => item.key === piece.key)!.price, owned: home.owned.includes(piece.key), on: placed.includes(piece) }));
  const colours = room.id !== 'living' ? [] : walls.map((wall) => ({ ...wall, owned: !wall.price || home.owned.includes(wall.key), on: wallOf(home).key === wall.key }));
  const items = [...things, ...colours.filter((item) => item.price || home.owned.some(isWall))].filter((item) => item.owned || met[item.key])
    .sort((a, b) => Number(b.owned) - Number(a.owned) || (a.owned ? 0 : a.price - b.price));
  // A thing is sold with the room it belongs to first.
  const shopOf = (key: string) => (goodsFor(room).some((item) => item.key === key) ? room : rooms.find((other) => goodsFor(other).some((item) => item.key === key))!).id;

  const press = (item: typeof items[number]) => {
    if (!item.owned) { router.push({ pathname: '/shop', params: { room: shopOf(item.key), item: item.key } }); return; }
    speak(thing(item.key).english);
    if (isWall(item.key)) { if (!item.on) paintRoom(item.key); } else moveThing(placeOf(room, item.key));
  };
  const tile = { width: 84, height: 108, alignItems: 'center', justifyContent: 'center', gap: 2, paddingHorizontal: 4 } as const;
  return (
    <View style={{ width: Math.min(width, 720), height, flexDirection: 'row', alignItems: 'center', gap: 8, paddingLeft: 12 }}>
      <Push onPress={onDone} accessibilityLabel={`Done, ${t('Tayyor')}`} face={theme.action} style={{ ...tile, width: 76 }}>
        <Icon name="check" size={30} color={theme.ink} />
        <Text maxFontSizeMultiplier={1.2} style={{ fontSize: 14, lineHeight: 18, fontWeight: '900' }}>Done</Text>
        <Text maxFontSizeMultiplier={1.2} style={{ fontSize: 12, lineHeight: 15, fontWeight: '700' }}>{t('Tayyor')}</Text>
      </Push>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flex: 1 }} contentContainerStyle={{ gap: 8, paddingRight: 12, alignItems: 'center' }}>
        {items.map((item) => {
          const word = thing(item.key);
          const poor = !item.owned && stars < item.price;
          return (
            <Push key={item.key} onPress={() => press(item)} disabled={poor} border={item.on ? theme.success : theme.line} face={item.on ? theme.successSoft : theme.card} style={tile}
              accessibilityState={{ selected: item.on, disabled: poor }} accessibilityHint={!item.owned || isWall(item.key) ? undefined : item.on ? t('Olib qo‘yish') : t('Joyiga qo‘yish')}
              accessibilityLabel={[word.english, t(word.uzbek), !item.owned && t('{n} yulduz', { n: item.price })].filter(Boolean).join(', ')}>
              <Image source={item.image} accessible={false} resizeMode="contain" style={{ width: 50, height: 44, borderRadius: isWall(item.key) ? 8 : 0, opacity: poor ? 0.5 : 1 }} />
              <Text numberOfLines={1} maxFontSizeMultiplier={1.1} style={{ fontSize: 13, lineHeight: 17, fontWeight: '900' }}>{word.english}</Text>
              {item.owned ? <Text numberOfLines={1} maxFontSizeMultiplier={1.1} style={{ fontSize: 11, lineHeight: 15, fontWeight: '700', color: theme.muted }}>{t(word.uzbek)}</Text>
                : <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}><Icon name="star" size={14} /><Text maxFontSizeMultiplier={1.1} style={{ fontSize: 13, lineHeight: 16, fontWeight: '900' }}>{item.price}</Text></View>}
              {item.on && <View style={{ position: 'absolute', right: 3, top: 3, width: 20, height: 20, borderRadius: 10, backgroundColor: theme.success, alignItems: 'center', justifyContent: 'center' }}><Icon name="check" size={12} color={theme.card} /></View>}
            </Push>
          );
        })}
        <Push onPress={() => router.push({ pathname: '/shop', params: { room: room.id } })} accessibilityLabel={`Shop, ${t('Do‘kon')}`} border={theme.line} style={tile}>
          <Icon name="star" size={34} />
          <Text maxFontSizeMultiplier={1.1} style={{ fontSize: 13, lineHeight: 17, fontWeight: '900' }}>Shop</Text>
          <Text maxFontSizeMultiplier={1.1} style={{ fontSize: 11, lineHeight: 15, fontWeight: '700', color: theme.muted }}>{t('Do‘kon')}</Text>
        </Push>
      </ScrollView>
    </View>
  );
}
