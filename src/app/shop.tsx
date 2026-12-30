import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, View } from 'react-native';
import { Both } from '@/components/both';
import { Icon } from '@/components/icon';
import { Kitten } from '@/components/kitten';
import { Button, Push } from '@/components/push';
import { Screen } from '@/components/screen';
import { playEffect, speak, stopSpeaking } from '@/components/speak';
import { Text } from '@/components/text';
import { cares, cheapestFood, lessonBefore, lessonFor, lessonName, nameChoices, shopItems, starsLeft, thing } from '@/data/cat-home';
import { describeNode, isOpen, pathNodes } from '@/data/curriculum';
import { metWords } from '@/data/review';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';
import { theme, ui } from '@/theme';

/** Things for the kitten's room. Only things whose words have been learned are for sale; the others are shadows that lead to their lesson. Whoever finds the English name may buy it; the stars come only from lessons. */
export default function ShopScreen() {
  const { progress, stats, sounds, ageGroup, start, buyForCat } = useProgress();
  const stars = starsLeft(stats.xp, stats.home);
  const met = metWords(progress, stats.reviewSchedule);
  const cheapest = cheapestFood(met);
  const foodLesson = lessonBefore('food', ageGroup, met);
  const forSale = shopItems.filter((item) => met[item.key] || stats.home.owned.includes(item.key));
  const closed = new Map<string, typeof shopItems>();
  for (const item of shopItems) {
    if (forSale.includes(item)) continue;
    const lesson = lessonFor(item.key, ageGroup);
    closed.set(lesson, [...(closed.get(lesson) ?? []), item]);
  }
  /** The lessons in the order in which they open. */
  const order = pathNodes(ageGroup).map((node) => node.id);
  const learn = (id: string) => router.push({ pathname: '/lesson/[id]', params: { id } });
  const [open, setOpen] = useState<{ key: string; names: string[]; wrong: string[] } | null>(null);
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
    <Screen back maxWidth={620} title="Shop" detail={t('Do‘kon')}>
      {stars < Math.min(cheapest, shopItems[0].price) && <Button label="Learn and earn stars" own={t('Dars qilib, yulduz yig‘ish')} onPress={() => router.replace('/')} />}
      <View accessible accessibilityLabel={t('{n} yulduz', { n: stars })} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Icon name="star" size={28} /><Text style={{ fontSize: 24, lineHeight: 32, fontWeight: '900' }}>{stars}</Text>
      </View>
      {bought && <View accessibilityLiveRegion="polite" style={{ flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: theme.successSoft, borderRadius: 20, padding: ui.space.card }}>
        <Kitten key={bought} mood="star" height={76} />
        <View style={{ flex: 1, minWidth: 0, gap: 8 }}>
          <Both english={thing(bought).english} own={t(thing(bought).uzbek)} style={{ color: theme.successEdge }} />
          <Button label="See it at home" own={t('Uyda ko‘rish')} onPress={() => (router.canGoBack() ? router.back() : router.replace('/cat'))} />
        </View>
      </View>}
      <Push disabled={!foodLesson && stars < cheapest} onPress={() => (foodLesson ? learn(foodLesson) : router.push({ pathname: '/care/[id]', params: { id: 'food' } }))} border={theme.line} accessibilityState={{ disabled: !foodLesson && stars < cheapest }}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 12 }}>
        <Image source={cares[0].image} accessible={false} resizeMode="contain" style={{ width: 60, height: 60, opacity: foodLesson ? 0.45 : 1 }} />
        <View style={{ flex: 1, minWidth: 0 }}>
          <Both english="Food" own={t('Taom')} />
          {foodLesson && <Text style={{ fontSize: 15, lineHeight: 21, fontWeight: '700', color: theme.brand }}>{t('Avval dars: {title}', { title: `${lessonName(foodLesson)} - ${describeNode({ id: foodLesson, kind: 'words' }).title}` })}</Text>}
        </View>
        <Icon name="chevron" size={20} color={theme.brand} />
      </Push>
      <View style={{ gap: 10 }}>
        {forSale.map((item) => {
          const word = thing(item.key);
          const owned = stats.home.owned.includes(item.key);
          const poor = !owned && stars < item.price;
          const asking = open?.key === item.key;
          return (
            <View key={item.key} style={{ backgroundColor: theme.card, borderWidth: 2, borderColor: asking ? theme.action : theme.line, borderRadius: 18, overflow: 'hidden' }}>
              <Push disabled={poor} onPress={() => { if (owned) { speak(word.english); return; } setBought(null); setOpen(asking ? null : { key: item.key, names: nameChoices(item.key, met), wrong: [] }); }}
                accessibilityLabel={`${asking ? '' : `${word.english}, `}${t(word.uzbek)}, ${owned ? t('Sotib olingan') : t('{n} yulduz', { n: item.price })}`} accessibilityState={{ expanded: asking, disabled: poor }}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 12 }}>
                <Image source={item.image} accessible={false} resizeMode="contain" style={{ width: 60, height: 60, opacity: poor ? 0.55 : 1 }} />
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
          const ready = isOpen(ageGroup, start[ageGroup], { progress, stats }, lesson);
          return <Push key={lesson} disabled={!ready} accessibilityState={{ disabled: !ready }} onPress={() => learn(lesson)} accessibilityRole="link" border={theme.line} face={theme.ground} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12 }}>
            <View style={{ flexDirection: 'row', gap: 4 }}>
              {items.map((item) => <Image key={item.key} source={item.image} accessible={false} resizeMode="contain" style={{ width: items.length > 2 ? 34 : 44, height: 44, tintColor: '#A9BA93' }} />)}
            </View>
            <View style={{ flex: 1, minWidth: 0 }}><Both english={lessonName(lesson)} own={describeNode({ id: lesson, kind: 'words' }).title} /></View>
            <Icon name={ready ? 'chevron' : 'lock'} size={20} color={ready ? theme.brand : theme.muted} />
          </Push>;
        })}
      </View>}
    </Screen>
  );
}
