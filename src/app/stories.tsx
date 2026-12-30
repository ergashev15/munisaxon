import { router } from 'expo-router';
import { Screen } from '@/components/screen';
import { Tile, TileGroup } from '@/components/tile';
import { isReached } from '@/data/curriculum';
import { tales } from '@/data/level-gifts';
import { learnerLevel } from '@/data/stars';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';

/** Stories and talks open one by one, from easy to hard: a new one with every level, or earlier when the path has reached it. */
export default function StoriesScreen() {
  const { progress, stats, ageGroup, start } = useProgress();
  const { level } = learnerLevel(stats.xp);
  const tiles = (kind: 'story' | 'talk', done: Record<string, boolean>) => tales(kind, ageGroup).map(({ item, id }, index) => {
    const locked = level <= index && !done[item.id] && !isReached(ageGroup, start[ageGroup], { progress, stats }, id);
    return <Tile key={id} imageKey={item.coverKey} title={t(item.title)} detail={locked ? t('{n}-darajada ochiladi', { n: index + 1 }) : t('{n} ta gap', { n: item.lines.length })}
      done={done[item.id]} locked={locked} onPress={() => router.push({ pathname: '/lesson/[id]', params: { id } })} />;
  });
  return (
    <Screen title={t('Hikoyalar va suhbatlar')}>
      <TileGroup title={t('Hikoyalar')}>{tiles('story', stats.stories)}</TileGroup>
      <TileGroup title={t('Suhbatlar')}>{tiles('talk', stats.dialogues)}</TileGroup>
    </Screen>
  );
}
