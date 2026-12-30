import { router } from 'expo-router';
import { View } from 'react-native';
import { DailyGoal } from '@/components/daily-goal';
import { Mascot } from '@/components/mascot';
import { Button, Push } from '@/components/push';
import { Screen, usePageLayout } from '@/components/screen';
import { Text } from '@/components/text';
import { Tile, TileGroup } from '@/components/tile';
import { nextNode } from '@/data/curriculum';
import { countDueReviews, hasStudiedWords } from '@/data/review';
import { gameList } from '@/data/session';
import { learnerLevel } from '@/data/stars';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';
import { theme, ui } from '@/theme';

const open = (id: string) => router.push({ pathname: '/lesson/[id]', params: { id } });

export default function PracticeScreen() {
  const { progress, stats, ageGroup, start } = useProgress();
  const { available, fontScale } = usePageLayout();
  const due = countDueReviews(progress, stats.reviewSchedule);
  const mistakes = stats.difficult.length;
  const first = hasStudiedWords(progress, stats.reviewSchedule) ? undefined : nextNode(ageGroup, start[ageGroup], { progress, stats });
  /** A new game opens with every level. */
  const { level } = learnerLevel(stats.xp);
  const wide = available >= 760;
  return (
    <Screen title={t('Mashq')}>
      <View style={{ flexDirection: wide ? 'row' : 'column', gap: 16 }}>
        <View style={{ flex: wide ? 1.4 : undefined, backgroundColor: theme.brand, borderRadius: 20, padding: ui.space.card, gap: ui.space.group }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <View style={{ flex: 1, minWidth: 0, gap: 4 }}>
              <Text style={{ color: theme.card, ...ui.type.section, fontWeight: '800' }}>{t('So‘zlarni takrorlash')}</Text>
              <Text style={{ color: theme.card, fontSize: 16, lineHeight: 23 }}>
                {due ? t('Bugun {n} ta so‘zni eslash vaqti keldi.', { n: due })
                  : hasStudiedWords(progress, stats.reviewSchedule) ? t('Hozircha hammasi yodingda.')
                    : t('Avval birinchi darsni tugat.')}
              </Text>
            </View>
            {available / fontScale >= 280 && <Mascot size={80} />}
          </View>
          <View style={{ gap: 10 }}>
            {first && <Button label={Object.keys(progress).length ? t('Davom etish') : t('Birinchi darsni boshlash')} onPress={() => open(first.id)} />}
            {due > 0 && <Button label={t('Takrorlashni boshlash')} onPress={() => open('review')} />}
            {mistakes > 0 && <Button label={t('Xatolarim: {n} ta so‘z', { n: mistakes })} look={due ? 'quiet' : 'main'} onPress={() => open('mistakes')} />}
          </View>
        </View>
        <View style={{ flex: wide ? 1 : undefined }}><DailyGoal /></View>
      </View>
      {ageGroup === '6-8' && <Push onPress={() => router.push('/alphabet')} border={theme.line} radius={18} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: ui.space.card }}>
        <Text style={{ fontSize: 28, lineHeight: 36, fontWeight: '900', color: theme.brand }}>Abc</Text>
        <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
          <Text style={{ ...ui.type.card, fontWeight: '800' }}>{t('Ingliz alifbosi')}</Text>
        </View>
      </Push>}
      <TileGroup title={t('O‘yinlar')}>
        {gameList[ageGroup].map((game, index) => (
          <Tile key={game.id} imageKey={game.coverKey} title={t(game.title)} detail={level > index ? t(game.detail) : t('{n}-darajada ochiladi', { n: index + 1 })} locked={level <= index} onPress={() => open(`game-${game.id}`)} />
        ))}
      </TileGroup>
    </Screen>
  );
}
