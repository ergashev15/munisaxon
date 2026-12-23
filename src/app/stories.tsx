import { router } from 'expo-router';
import { Screen } from '@/components/screen';
import { Tile, TileGroup } from '@/components/tile';
import { conversations, stories } from '@/data/conversations';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';

const open = (id: string) => router.push({ pathname: '/lesson/[id]', params: { id } });

export default function StoriesScreen() {
  const { stats, ageGroup } = useProgress();
  return (
    <Screen title={t('Hikoyalar va suhbatlar')} detail={t('Tingla, o‘qi va savollarga javob ber.')}>
      <TileGroup title={t('Hikoyalar')}>
        {stories.filter((item) => item.age === ageGroup).map((item) => (
          <Tile key={item.id} imageKey={item.coverKey} title={t(item.title)} detail={t('{n} ta gap', { n: item.lines.length })} done={stats.stories[item.id]} onPress={() => open(`story-${item.id}`)} />
        ))}
      </TileGroup>
      <TileGroup title={t('Suhbatlar')}>
        {conversations.filter((item) => item.age === ageGroup).map((item) => (
          <Tile key={item.id} imageKey={item.coverKey} title={t(item.title)} detail={t('{n} ta gap', { n: item.lines.length })} done={stats.dialogues[item.id]} onPress={() => open(`talk-${item.id}`)} />
        ))}
      </TileGroup>
    </Screen>
  );
}
