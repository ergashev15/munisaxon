import { router } from 'expo-router';
import { useState } from 'react';
import { Image, ScrollView, View } from 'react-native';
import { Icon } from '@/components/icon';
import { Push } from '@/components/push';
import { playEffect, speak } from '@/components/speak';
import { Text } from '@/components/text';
import { goods, isWall, nameChoices, starsLeft, thing, wallOf, walls } from '@/data/cat-home';
import { placedIn, placeOf, type Room } from '@/data/house';
import { metWords } from '@/data/review';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';
import { theme } from '@/theme';

/** The things for one room in a row. A touch puts a thing in its place or away. A learned word that is not bought yet stands here with its price: whoever finds its English name buys it at once. */
export function RoomTray({ room, width, height, onDone }: { room: Room; width: number; height: number; onDone: () => void }) {
  const { progress, stats, sounds, moveThing, paintRoom, buyForCat } = useProgress();
  const [asked, setAsked] = useState<{ key: string; names: string[]; wrong: string[] } | null>(null);
  const { home, xp } = stats;
  const met = metWords(progress, stats.reviewSchedule);
  const stars = starsLeft(xp, home);
  const placed = placedIn(room, home);
  const things = room.pieces.filter((piece) => !piece.care).map((piece) => ({ key: piece.key, image: piece.image, say: piece.say, price: goods.find((item) => item.key === piece.key)?.price ?? 0, owned: home.owned.includes(piece.key), on: placed.includes(piece) }));
  const colours = room.id !== 'living' ? [] : walls.map((wall) => ({ ...wall, say: '', owned: !wall.price || home.owned.includes(wall.key), on: wallOf(home).key === wall.key }));
  const rank = (item: { owned: boolean; price: number }) => (item.owned ? 1 : item.price <= stars ? 0 : 2);
  const items = [...things, ...colours.filter((item) => item.price || home.owned.some(isWall))].filter((item) => item.owned || met[item.key])
    // First what can be bought now, then what is there already, then what still costs too much.
    .sort((a, b) => rank(a) - rank(b) || (a.owned ? 0 : a.price - b.price));

  const press = (item: typeof items[number]) => {
    if (!item.owned) { setAsked({ key: item.key, names: nameChoices(item.key, met), wrong: [] }); return; }
    speak(thing(item.key).english || item.say);
    if (isWall(item.key)) { if (!item.on) paintRoom(item.key); } else moveThing(placeOf(room, item.key));
  };
  const answer = (name: string) => {
    if (!asked) return;
    const right = thing(asked.key).english === name;
    if (sounds) playEffect(right ? 'correct' : 'wrong');
    setTimeout(() => speak(name), 400);
    if (!right) { setAsked({ ...asked, wrong: [...asked.wrong, name] }); return; }
    buyForCat(asked.key);
    setAsked(null);
  };
  const tile = { width: 84, height: 108, alignItems: 'center', justifyContent: 'center', gap: 2, paddingHorizontal: 4 } as const;
  const buying = asked && items.find((item) => item.key === asked.key);
  if (asked && buying) return (
    <View style={{ width: Math.min(width, 560), height, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 12 }}>
      <View style={{ width: 72, alignItems: 'center', gap: 4 }}>
        <Image source={buying.image} accessible={false} resizeMode="contain" style={{ width: 64, height: 60, borderRadius: isWall(asked.key) ? 8 : 0 }} />
        <View accessible accessibilityLabel={t('{n} yulduz', { n: buying.price })} style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}><Icon name="star" size={16} /><Text maxFontSizeMultiplier={1.2} style={{ fontSize: 15, lineHeight: 19, fontWeight: '900' }}>{buying.price}</Text></View>
      </View>
      <View style={{ flex: 1, minWidth: 0, gap: 8 }}>
        <Text accessibilityLiveRegion="polite" numberOfLines={1} maxFontSizeMultiplier={1.2} style={{ fontSize: 15, lineHeight: 20, fontWeight: '800' }}>{t('Inglizchasi qaysi?')}</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
          {asked.names.map((name) => {
            const wrong = asked.wrong.includes(name);
            return (
              <Push key={name} disabled={wrong} onPress={() => answer(name)} accessibilityLabel={name} accessibilityState={{ disabled: wrong }} radius={14} face={wrong ? theme.errorSoft : theme.card} border={wrong ? theme.error : theme.line}
                outer={{ flexGrow: 1 }} style={{ minHeight: 44, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 }}><Text maxFontSizeMultiplier={1.2} style={{ fontSize: 15, lineHeight: 20, fontWeight: '800' }}>{name}</Text></Push>
            );
          })}
        </View>
      </View>
      <Push onPress={() => setAsked(null)} accessibilityLabel={t('Yopish')} face="transparent" style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}><Icon name="close" size={20} color={theme.muted} /></Push>
    </View>
  );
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
            <Push key={item.key} onPress={() => press(item)} disabled={poor} border={item.on ? theme.success : !item.owned && !poor ? theme.action : theme.line} face={item.on ? theme.successSoft : theme.card} style={tile}
              accessibilityState={{ selected: item.on, disabled: poor }} accessibilityHint={!item.owned || isWall(item.key) ? undefined : item.on ? t('Olib qo‘yish') : t('Joyiga qo‘yish')}
              accessibilityLabel={[item.owned && word.english, t(word.uzbek), !item.owned && t('{n} yulduz', { n: item.price })].filter(Boolean).join(', ')}>
              <Image source={item.image} accessible={false} resizeMode="contain" style={{ width: 50, height: 44, borderRadius: isWall(item.key) ? 8 : 0, opacity: poor ? 0.5 : 1 }} />
              <Text numberOfLines={1} maxFontSizeMultiplier={1.1} style={{ fontSize: 13, lineHeight: 17, fontWeight: '900' }}>{(item.owned && word.english) || t(word.uzbek)}</Text>
              {item.owned ? !!word.english && <Text numberOfLines={1} maxFontSizeMultiplier={1.1} style={{ fontSize: 11, lineHeight: 15, fontWeight: '700', color: theme.muted }}>{t(word.uzbek)}</Text>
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
