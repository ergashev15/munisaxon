import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, View } from 'react-native';
import { Both } from '@/components/both';
import { Icon } from '@/components/icon';
import { GrownKitten, KittenScene, SadKitten } from '@/components/kitten';
import { Button, Push } from '@/components/push';
import { Screen, usePageLayout } from '@/components/screen';
import { speak, stopSpeaking } from '@/components/speak';
import { Text } from '@/components/text';
import { cares, CARES_A_LEVEL, catLevel, catStage, cheapestFood, isCaredFor, lessonBefore, lessonName, nextCare, shopItems, starsLeft, thing, TOP_LEVEL } from '@/data/cat-home';
import { describeNode } from '@/data/curriculum';
import { metWords } from '@/data/review';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';
import { canRemind } from '@/state/reminders';
import { theme, ui } from '@/theme';

/** The room: what has been bought, and the kitten in front of it. */
function Room({ width }: { width: number }) {
  const { stats: { home } } = useProgress();
  const [petted, setPetted] = useState(false);
  const next = nextCare(home);
  const stage = catStage(home);
  const size = width * 0.5;
  useEffect(() => { if (!petted) return; const timer = setTimeout(() => setPetted(false), 2700); return () => clearTimeout(timer); }, [petted]);
  return (
    <View style={{ width, height: width, borderRadius: 24, overflow: 'hidden' }}>
      <Image source={require('../../assets/images/room/living.jpg') as number} accessible={false} style={{ position: 'absolute', width, height: width }} />
      {[...shopItems].sort((a, b) => b.bottom - a.bottom).filter((item) => home.owned.includes(item.key)).map((item) => {
        const side = width * item.width;
        return (
          <Push key={item.key} onPress={() => speak(thing(item.key).english)} accessibilityLabel={thing(item.key).english} face="transparent"
            outer={{ position: 'absolute', left: width * item.x - side / 2, bottom: width * item.bottom, zIndex: Math.round(100 - item.bottom * 100) }}>
            <Image source={item.image} resizeMode="contain" style={{ width: side, height: side }} />
          </Push>
        );
      })}
      <Push onPress={() => { setPetted(true); speak('Thanks'); }} accessibilityLabel={t('Mushukchani erkalash')} face="transparent"
        outer={{ position: 'absolute', left: (width - size) / 2, width: size, bottom: width * 0.04, zIndex: 99 }} style={{ height: size * stage.tall, justifyContent: 'flex-end', alignItems: 'center' }}>
        {petted ? <KittenScene key="petted" source={require('../../assets/images/cat/pet_affection.webp') as number} size={size * stage.tall * 1.3} />
          : !next ? <KittenScene key="asleep" source={cares[3].action} size={size} />
            : next.id === 'food' ? <SadKitten height={size * stage.tall} /> : <GrownKitten key="idle" image={stage.image} size={size} />}
      </Push>
    </View>
  );
}

/** The kitten's home: it is cared for in English, with the stars earned in lessons. */
export default function CatScreen() {
  const { progress, stats, ageGroup, reminders, setReminders } = useProgress();
  const { available, gutter, fontScale } = usePageLayout();
  const { home, xp } = stats;
  const stars = starsLeft(xp, home);
  const next = nextCare(home);
  const level = catLevel(home);
  const met = metWords(progress, stats.reviewSchedule);
  const cheapest = cheapestFood(met);
  // Words that have not been learned yet are learned first, in their own lesson.
  const learn = (id: string) => router.push({ pathname: '/lesson/[id]', params: { id } });
  const before = next && lessonBefore(next.id, ageGroup, met);
  const says = next ? next.ask : 'Good night!';
  const width = Math.min(available - gutter * 2, 520);
  const single = width / fontScale < 300;
  // The kitten says what it needs when the learner comes in.
  useEffect(() => { speak(says); return stopSpeaking; }, [says]);
  return (
    <Screen title="My kitten" detail={t('Mushukcha uyi')} maxWidth={520 + gutter * 2}>
      <View style={{ marginBottom: -4 }}>
      <Push onPress={() => speak(says)} accessibilityLabel={says} accessibilityHint={t('Eshitish uchun bos')} border={theme.line} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: ui.space.card }}>
        <Icon name="speaker" size={26} color={theme.brand} />
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={{ ...ui.type.section, fontWeight: '900' }}>{says}</Text>
          <Text style={{ ...ui.type.body, color: theme.muted }}>{next ? t(next.asked) : t('Xayrli tun! Ertaga yana kel.')}</Text>
        </View>
      </Push>
      <View style={{ position: 'absolute', bottom: -8, alignSelf: 'center', width: 18, height: 18, borderRadius: 3, backgroundColor: theme.card, borderRightWidth: 2, borderBottomWidth: 2, borderColor: theme.line, transform: [{ rotate: '45deg' }] }} />
      </View>
      <Room width={width} />
      <View accessible accessibilityLabel={t('{n}-daraja', { n: level })} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Text style={{ ...ui.type.body, fontWeight: '800' }}>{`Level ${level} - ${t('{n}-daraja', { n: level })}`}</Text>
        <View style={{ flex: 1, height: 12, borderRadius: 6, backgroundColor: theme.line, overflow: 'hidden' }}>
          <View style={{ height: 12, borderRadius: 6, backgroundColor: theme.action, width: `${level === TOP_LEVEL ? 100 : home.careCount % CARES_A_LEVEL / CARES_A_LEVEL * 100}%` }} />
        </View>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {cares.map((care) => {
          const done = isCaredFor(home, care.id);
          const lesson = lessonBefore(care.id, ageGroup, met);
          // Food can be bought again and again; the other care is for once a day.
          const food = care.id === 'food';
          const poor = food && !lesson && stars < cheapest;
          const closed = poor || (done && !food);
          return (
            <Push key={care.id} disabled={closed} onPress={() => (lesson ? learn(lesson) : router.push({ pathname: '/care/[id]', params: { id: care.id } }))} border={care.id === next?.id ? theme.action : theme.line}
              accessibilityLabel={[care.english, t(care.title), done ? t('Bajarildi') : lesson ? t('Avval dars') : ''].filter(Boolean).join(', ')} accessibilityState={{ disabled: closed }}
              outer={{ flexGrow: 1, flexBasis: single ? '100%' : '45%' }} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10 }}>
              <Image source={care.image} accessible={false} resizeMode="contain" style={{ width: 40, height: 40, opacity: lesson ? 0.45 : 1 }} />
              <View style={{ flex: 1, minWidth: 0 }}><Both english={care.english} own={t(care.title)} style={{ color: poor || lesson ? theme.muted : theme.ink }} /></View>
              {done ? <Icon name="check" size={20} color={theme.success} /> : lesson ? <Icon name="book" size={20} color={theme.muted} /> : food && <Icon name="star" size={20} />}
            </Push>
          );
        })}
      </View>
      {before ? <Button label={`First learn: ${lessonName(before)}`} own={t('Avval dars: {title}', { title: describeNode({ id: before, kind: 'words' }).title })} onPress={() => learn(before)} />
        : next?.id === 'food' && stars < cheapest ? <Button label="Learn and earn stars" own={t('Dars qilib, yulduz yig‘ish')} onPress={() => router.replace('/')} />
        : next && <Button label={next.english} own={t(next.title)} onPress={() => router.push({ pathname: '/care/[id]', params: { id: next.id } })} />}
      {canRemind && reminders === null && xp > 0 && (
        <View style={{ gap: 12, padding: ui.space.card, borderRadius: 20, backgroundColor: theme.brandSoft }}>
          <Both center english="Can I remind you when I am hungry?" own={t('Och qolsam, senga eslataymi?')} />
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1 }}><Button look="quiet" label="No" own={t('Yo‘q')} onPress={() => { void setReminders(false); }} /></View>
            <View style={{ flex: 1 }}><Button label="Yes" own={t('Ha')} onPress={() => { void setReminders(true); }} /></View>
          </View>
        </View>
      )}
      <Button look={next ? 'quiet' : 'main'} label="Shop" own={t('Do‘kon')} onPress={() => router.push('/shop')} />
    </Screen>
  );
}
