import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, View } from 'react-native';
import { Both } from '@/components/both';
import { Icon } from '@/components/icon';
import { Kitten } from '@/components/kitten';
import { Button, Push } from '@/components/push';
import { Screen } from '@/components/screen';
import { playEffect, speak, stopSpeaking } from '@/components/speak';
import { Text } from '@/components/text';
import { cares, cheapestFood, goodsFor, isNamed, isRoomOpen, isWall, lessonBefore, lessonFor, nameChoices, starsLeft, thing, wallOf, walls } from '@/data/cat-home';
import { describeNode, isOpen, pathNodes, reachedStage, stageOfLesson } from '@/data/curriculum';
import { roomOf, rooms } from '@/data/house';
import { metWords } from '@/data/review';
import { t } from '@/i18n';
import { useClear } from '@/state/clear';
import { useProgress } from '@/state/progress';
import { theme, ui } from '@/theme';

/** Things for the kitten's room. Only things whose words have been learned are for sale; the others of this stage are shadows that lead to their lesson, and those of later stages are not shown at all. Whoever finds the English name may buy it; the stars come only from lessons. */
export default function ShopScreen() {
  const { progress, stats, sounds, start, buyForCat, paintRoom } = useProgress();
  const clear = useClear();
  const stars = starsLeft(stats.xp, stats.home);
  const met = metWords(progress, stats.reviewSchedule);
  const cheapest = cheapestFood(met);
  const { room: asked, item: wanted } = useLocalSearchParams<{ room?: string; item?: string }>();
  const openRooms = rooms.filter((item) => isRoomOpen(item, met, stats.home));
  const [room, setRoom] = useState(openRooms.find((item) => item === roomOf(asked)) ?? rooms[0]);
  const goods = goodsFor(room);
  const foodLesson = lessonBefore('food', met);
  const forSale = goods.filter((item) => met[item.key] || stats.home.owned.includes(item.key));
  /** The first colour comes back into the list once there is another one to change it for. */
  const shown = room.id === 'living' && stats.home.owned.some(isWall) ? [walls[0], ...forSale] : [...forSale];
  // What the learner touched in the room comes first.
  shown.sort((a, b) => Number(b.key === wanted) - Number(a.key === wanted));
  const stage = reachedStage(start, { progress, stats });
  const closed = new Map<string, ReturnType<typeof goodsFor>>();
  for (const item of goods) {
    if (forSale.includes(item)) continue;
    const lesson = lessonFor(item.key);
    if (stageOfLesson(lesson) > stage) continue;
    closed.set(lesson, [...(closed.get(lesson) ?? []), item]);
  }
  /** The lessons in the order in which they open. */
  const order = pathNodes.map((node) => node.id);
  const learn = (id: string) => router.push({ pathname: '/lesson/[id]', params: { id } });
  const [open, setOpen] = useState<{ key: string; names: string[]; wrong: string[] } | null>(() => (wanted && met[wanted] && !stats.home.owned.includes(wanted) && goods.some((item) => item.key === wanted && item.price <= stars) ? { key: wanted, names: nameChoices(wanted, met), wrong: [] } : null));
  const [bought, setBought] = useState<string | null>(null);
  useEffect(() => stopSpeaking, []);

  const answer = (name: string) => {
    if (!open) return;
    const right = thing(open.key).english === name;
    if (sounds) playEffect(right ? 'correct' : 'wrong');
    setTimeout(() => speak(name), 400);
    if (!right) { setOpen({ ...open, wrong: [...open.wrong, name] }); return; }
    if (buyForCat(open.key)) setBought(open.key);
    setOpen(null);
  };

  return (
    <Screen back maxWidth={620} title={clear('Shop') ? 'Shop' : t('Do‘kon')} detail={clear('Shop') ? t('Do‘kon') : undefined}>
      {stars < Math.min(cheapest, goods[0].price) && <Button label="Learn and earn stars" own={t('Dars qilib, yulduz yig‘ish')} onPress={() => router.replace('/')} />}
      <View accessible accessibilityLabel={t('{n} yulduz', { n: stars })} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Icon name="star" size={28} /><Text style={{ fontSize: 24, lineHeight: 32, fontWeight: '900' }}>{stars}</Text>
      </View>
      {bought && <View accessibilityLiveRegion="polite" style={{ flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: theme.successSoft, borderRadius: 20, padding: ui.space.card }}>
        <Kitten key={bought} mood="star" height={76} />
        <View style={{ flex: 1, minWidth: 0, gap: 8 }}>
          <Both english={thing(bought).english} own={t(thing(bought).uzbek)} style={{ color: theme.successEdge }} />
          <Button label="See it at home" own={t('Uyda ko‘rish')} onPress={() => (asked === room.id && router.canGoBack() ? router.back() : router.replace({ pathname: '/room/[id]', params: { id: room.id } }))} />
        </View>
      </View>}
      <View accessibilityRole="tablist" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {openRooms.map((item) => {
          const on = item.id === room.id;
          return (
            <Push key={item.id} accessibilityRole="tab" accessibilityState={{ selected: on }} onPress={() => { setRoom(item); setOpen(null); setBought(null); }} radius={14}
              face={on ? theme.actionSoft : theme.card} border={on ? theme.actionEdge : theme.line} outer={{ flexGrow: 1, flexBasis: '30%' }} style={{ paddingHorizontal: 6, paddingVertical: 7 }}>
              <Text style={{ fontSize: 15, lineHeight: 20, fontWeight: '900', textAlign: 'center' }}>{isNamed(item, { progress, stats }) ? item.english : t(item.own)}</Text>
              {isNamed(item, { progress, stats }) && <Text style={{ fontSize: 13, lineHeight: 17, color: theme.muted, textAlign: 'center' }}>{t(item.own)}</Text>}
            </Push>
          );
        })}
      </View>
      {room.id === 'kitchen' && !foodLesson && <Push disabled={stars < cheapest} onPress={() => router.push({ pathname: '/care/[id]', params: { id: 'food' } })} border={theme.line} accessibilityState={{ disabled: stars < cheapest }}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 12 }}>
        <Image source={cares[0].image} accessible={false} resizeMode="contain" style={{ width: 60, height: 60 }} />
        <View style={{ flex: 1, minWidth: 0 }}>
          <Both english={isNamed(cares[0], { progress, stats }) ? cares[0].english : undefined} own={t('Taom')} />
        </View>
        <Icon name="chevron" size={20} color={theme.brand} />
      </Push>}
      <View style={{ gap: 10 }}>
        {shown.map((item) => {
          const word = thing(item.key);
          const owned = !item.price || stats.home.owned.includes(item.key);
          /** The colour the room has now; another one is put on with a tap. */
          const worn = isWall(item.key) && wallOf(stats.home).key === item.key;
          const poor = !owned && stars < item.price;
          const asking = open?.key === item.key;
          return (
            <View key={item.key} style={{ backgroundColor: theme.card, borderWidth: 2, borderColor: asking || (worn && owned) ? theme.action : theme.line, borderRadius: 18, overflow: 'hidden' }}>
              <Push disabled={poor} onPress={() => { if (owned) { speak(word.english); if (isWall(item.key) && !worn) paintRoom(item.key); return; } setBought(null); setOpen(asking ? null : { key: item.key, names: nameChoices(item.key, met), wrong: [] }); }}
                accessibilityLabel={`${asking ? '' : `${word.english}, `}${t(word.uzbek)}, ${owned ? t('Sotib olingan') : t('{n} yulduz', { n: item.price })}`} accessibilityState={{ expanded: asking, disabled: poor, selected: worn && owned }}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 12 }}>
                <Image source={item.image} accessible={false} resizeMode="contain" style={{ width: 60, height: 60, borderRadius: isWall(item.key) ? 12 : 0, opacity: poor ? 0.55 : 1 }} />
                {/* The English name hides while it is being asked for. */}
                <View style={{ flex: 1, minWidth: 0 }}><Both english={asking ? '?' : word.english} own={t(word.uzbek)} style={{ color: poor ? theme.muted : theme.ink }} /></View>
                {owned ? <Icon name="check" size={22} color={theme.success} /> : <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Icon name="star" size={20} /><Text style={{ ...ui.type.card, fontWeight: '900', color: poor ? theme.muted : theme.ink }}>{item.price}</Text>
                </View>}
              </Push>
              {asking && <View style={{ gap: 10, paddingHorizontal: 12, paddingBottom: 12 }}>
                <Both english="What is it in English?" own={t('Inglizchasi qaysi?')} />
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                  {open.names.map((name) => {
                    const wrong = open.wrong.includes(name);
                    return (
                      <Push key={name} disabled={wrong} onPress={() => answer(name)} accessibilityLabel={name} accessibilityState={{ disabled: wrong }} radius={14}
                        face={wrong ? theme.errorSoft : theme.card} border={wrong ? theme.error : theme.line} outer={{ flexGrow: 1, flexBasis: 90 }}
                        style={{ minHeight: 50, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12, paddingVertical: 10 }}>
                        <Text style={{ ...ui.type.card, fontWeight: '800' }}>{name}</Text>
                      </Push>
                    );
                  })}
                </View>
              </View>}
            </View>
          );
        })}
      </View>
      {closed.size > 0 && <View style={{ gap: 10 }}>
        <Both english="Learn to unlock" own={t('Darsda o‘rgansang, ochiladi')} style={{ ...ui.type.section, fontWeight: '900' }} />
        {[...closed].sort(([a], [b]) => order.indexOf(a) - order.indexOf(b)).map(([lesson, items]) => {
          const ready = isOpen(start, { progress, stats }, lesson);
          return <Push key={lesson} disabled={!ready} accessibilityState={{ disabled: !ready }} onPress={() => learn(lesson)} accessibilityRole="link" border={theme.line} face={theme.ground} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12 }}>
            <View style={{ flexDirection: 'row', gap: 4 }}>
              {items.map((item) => <Image key={item.key} source={item.image} accessible={false} resizeMode="contain" style={{ width: items.length > 2 ? 34 : 44, height: 44, ...(isWall(item.key) ? { borderRadius: 10, opacity: 0.45 } : { tintColor: '#A9BA93' }) }} />)}
            </View>
            <View style={{ flex: 1, minWidth: 0 }}><Both own={describeNode({ id: lesson, kind: 'words' }).title} /></View>
            <Icon name={ready ? 'chevron' : 'lock'} size={20} color={ready ? theme.brand : theme.muted} />
          </Push>;
        })}
      </View>}
    </Screen>
  );
}
