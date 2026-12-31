import { router } from 'expo-router';
import { Screen } from '@/components/screen';
import { Tile, TileGroup } from '@/components/tile';
import { conversations, stories } from '@/data/conversations';
import { isReached, pathNodes, stageOfLesson } from '@/data/curriculum';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';

const order = pathNodes.map((node) => node.id);

/** Stories and talks in the order of the path. Each opens when the path reaches it: then its words are known. */
export default function StoriesScreen() {
  const { progress, stats, start } = useProgress();
  const tiles = (kind: 'story' | 'talk', done: Record<string, boolean>) => {
    const all: { id: string; title: string; coverKey: string; lines: unknown[] }[] = kind === 'story' ? stories : conversations;
    return all.map((item) => ({ item, id: `${kind}-${item.id}` })).sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id)).map(({ item, id }) => {
      const locked = !done[item.id] && !isReached(start, { progress, stats }, id);
      return <Tile key={id} imageKey={item.coverKey} title={t(item.title)} detail={locked ? t('{n}-bosqichda ochiladi', { n: stageOfLesson(id) + 1 }) : t('{n} ta gap', { n: item.lines.length })}
        done={done[item.id]} locked={locked} onPress={() => router.push({ pathname: '/lesson/[id]', params: { id } })} />;
    });
  };
  return (
    <Screen title={t('Hikoyalar va suhbatlar')}>
      <TileGroup title={t('Hikoyalar')}>{tiles('story', stats.stories)}</TileGroup>
      <TileGroup title={t('Suhbatlar')}>{tiles('talk', stats.dialogues)}</TileGroup>
    </Screen>
  );
}
