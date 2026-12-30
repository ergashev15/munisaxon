import { router } from 'expo-router';
import { Screen } from '@/components/screen';
import { Tile, TileGroup } from '@/components/tile';
import { conversations, stories } from '@/data/conversations';
import { isReached, pathNodes } from '@/data/curriculum';
import { learnerLevel } from '@/data/stars';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';

/** Stories and talks open one by one, from easy to hard: a new one with every level, or earlier when the path has reached it. */
export default function StoriesScreen() {
  const { progress, stats, ageGroup, start } = useProgress();
  const { level } = learnerLevel(stats.xp);
  const order = pathNodes(ageGroup).map((node) => node.id);
  const tiles = (items: { id: string; age: string; title: string; coverKey: string; lines: unknown[] }[], prefix: string, done: Record<string, boolean>) => items
    .filter((item) => item.age === ageGroup)
    .map((item) => ({ item, id: `${prefix}-${item.id}` }))
    .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
    .map(({ item, id }, index) => {
      const locked = level <= index && !done[item.id] && !isReached(ageGroup, start[ageGroup], { progress, stats }, id);
      return <Tile key={id} imageKey={item.coverKey} title={t(item.title)} detail={locked ? t('{n}-darajada ochiladi', { n: index + 1 }) : t('{n} ta gap', { n: item.lines.length })}
        done={done[item.id]} locked={locked} onPress={() => router.push({ pathname: '/lesson/[id]', params: { id } })} />;
    });
  return (
    <Screen title={t('Hikoyalar va suhbatlar')}>
      <TileGroup title={t('Hikoyalar')}>{tiles(stories, 'story', stats.stories)}</TileGroup>
      <TileGroup title={t('Suhbatlar')}>{tiles(conversations, 'talk', stats.dialogues)}</TileGroup>
    </Screen>
  );
}
