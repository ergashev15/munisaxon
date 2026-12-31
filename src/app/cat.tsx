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
import { CARES_A_LEVEL, catLevel, cares, cheapestFood, isNamed, knownCares, lessonBefore, lineOf, nextCare, partOfDay, starsLeft, TOP_LEVEL } from '@/data/cat-home';
import { describeNode, isOpen } from '@/data/curriculum';
import { rooms } from '@/data/house';
import { metWords } from '@/data/review';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';
import { canRemind } from '@/state/reminders';
import { theme, ui } from '@/theme';

/** The kitten's home: it is cared for in English, with the stars earned in lessons. */
export default function CatScreen() {
  const { progress, stats, start, reminders, setReminders } = useProgress();
  const { available, gutter } = usePageLayout();
  const { home, xp } = stats;
  const stars = starsLeft(xp, home);
  const level = catLevel(home);
  const met = metWords(progress, stats.reviewSchedule);
  const known = knownCares(met);
  const next = nextCare(home, met);
  const cheapest = cheapestFood(met);
  // Before the first care is known the kitten leads to its lesson, but never past a lesson that is still closed.
  const learn = (id: string) => router.push({ pathname: '/lesson/[id]', params: { id } });
  const before = known.length ? undefined : cares.map((care) => lessonBefore(care.id, met)).find((id) => id && isOpen(start, { progress, stats }, id));
  const line = next && lineOf(next, { progress, stats });
  const night = partOfDay() === 'evening';
  const says = line ? line.ask : !known.length ? 'Hello!' : night ? 'Good night!' : 'I am happy, thanks!';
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
          <Text style={{ ...ui.type.body, color: theme.muted }}>{line ? t(line.asked) : !known.length ? t('Salom!') : night ? t('Xayrli tun!') : t('Men xursandman, rahmat!')}</Text>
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
      {before ? <Button label={t('Avval dars: {title}', { title: describeNode({ id: before, kind: 'words' }).title })} onPress={() => learn(before)} />
        : !known.length || (next?.id === 'food' && stars < cheapest) ? <Button label="Learn and earn stars" own={t('Dars qilib, yulduz yig‘ish')} onPress={() => router.replace('/')} />
        : next && <Button label={isNamed(next, { progress, stats }) ? next.english : t(next.title)} own={isNamed(next, { progress, stats }) ? t(next.title) : undefined} onPress={() => { const room = rooms.find((item) => item.care === next.id); router.push(room ? { pathname: '/room/[id]', params: { id: room.id } } : { pathname: '/care/[id]', params: { id: next.id } }); }} />}
      {canRemind && reminders === null && known.some((care) => care.id === 'food') && (
        <View style={{ gap: 12, padding: ui.space.card, borderRadius: 20, backgroundColor: theme.brandSoft }}>
          <Both center english="Can I remind you when I am hungry?" own={t('Och qolsam, senga eslataymi?')} />
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1 }}><Button look="quiet" label="No" own={t('Yo‘q')} onPress={() => { void setReminders(false); }} /></View>
            <View style={{ flex: 1 }}><Button label="Yes" own={t('Ha')} onPress={() => { void setReminders(true); }} /></View>
          </View>
        </View>
      )}
      <Button look={next || !known.length ? 'quiet' : 'main'} label="Shop" own={t('Do‘kon')} onPress={() => router.push('/shop')} />
    </Screen>
  );
}
