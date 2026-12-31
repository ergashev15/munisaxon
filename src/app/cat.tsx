import { router } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';
import { Both } from '@/components/both';
import { Icon } from '@/components/icon';
import { KittenHouse } from '@/components/kitten-house';
import { Button, Push } from '@/components/push';
import { Screen, usePageLayout } from '@/components/screen';
import { speak, stopSpeaking } from '@/components/speak';
import { Text } from '@/components/text';
import { CARES_A_LEVEL, catLevel, cheapestFood, lessonBefore, lessonName, nextCare, starsLeft, TOP_LEVEL } from '@/data/cat-home';
import { describeNode } from '@/data/curriculum';
import { rooms } from '@/data/house';
import { metWords } from '@/data/review';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';
import { canRemind } from '@/state/reminders';
import { theme, ui } from '@/theme';

/** The kitten's home: it is cared for in English, with the stars earned in lessons. */
export default function CatScreen() {
  const { progress, stats, reminders, setReminders } = useProgress();
  const { available, gutter } = usePageLayout();
  const { home, xp } = stats;
  const stars = starsLeft(xp, home);
  const next = nextCare(home);
  const level = catLevel(home);
  const met = metWords(progress, stats.reviewSchedule);
  const cheapest = cheapestFood(met);
  // Words that have not been learned yet are learned first, in their own lesson.
  const learn = (id: string) => router.push({ pathname: '/lesson/[id]', params: { id } });
  const before = next && lessonBefore(next.id, met);
  const says = next ? next.ask : 'Good night!';
  const width = Math.min(available - gutter * 2, 520);
  // The kitten says what it needs when the learner comes in.
  useEffect(() => { speak(says); return stopSpeaking; }, [says]);
  return (
    <Screen maxWidth={520 + gutter * 2}>
      <View style={{ marginBottom: -4 }}>
      <Push onPress={() => speak(says)} accessibilityLabel={says} accessibilityHint={t('Eshitish uchun bos')} border={theme.line} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: ui.space.card }}>
        <Icon name="speaker" size={26} color={theme.brand} />
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={{ ...ui.type.section, fontWeight: '900' }}>{says}</Text>
          <Text style={{ ...ui.type.body, color: theme.muted }}>{next ? t(next.asked) : t('Xayrli tun!')}</Text>
        </View>
      </Push>
      <View style={{ position: 'absolute', bottom: -8, alignSelf: 'center', width: 18, height: 18, borderRadius: 3, backgroundColor: theme.card, borderRightWidth: 2, borderBottomWidth: 2, borderColor: theme.line, transform: [{ rotate: '45deg' }] }} />
      </View>
      <KittenHouse width={width} />
      <View accessible accessibilityLabel={t('Mushukcha: {n}-daraja', { n: level })} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Both english={`Kitten: level ${level}`} own={t('Mushukcha: {n}-daraja', { n: level })} />
        <View style={{ flex: 1, height: 12, borderRadius: 6, backgroundColor: theme.line, overflow: 'hidden' }}>
          <View style={{ height: 12, borderRadius: 6, backgroundColor: theme.action, width: `${level === TOP_LEVEL ? 100 : home.careCount % CARES_A_LEVEL / CARES_A_LEVEL * 100}%` }} />
        </View>
      </View>
      {before ? <Button label={`First learn: ${lessonName(before)}`} own={t('Avval dars: {title}', { title: describeNode({ id: before, kind: 'words' }).title })} onPress={() => learn(before)} />
        : next?.id === 'food' && stars < cheapest ? <Button label="Learn and earn stars" own={t('Dars qilib, yulduz yig‘ish')} onPress={() => router.replace('/')} />
        : next && <Button label={next.english} own={t(next.title)} onPress={() => router.push({ pathname: '/room/[id]', params: { id: rooms.find((room) => room.care === next.id)!.id } })} />}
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
