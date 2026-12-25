import { router } from 'expo-router';
import { View } from 'react-native';
import { DailyGoal } from '@/components/daily-goal';
import { Mascot } from '@/components/mascot';
import { Button } from '@/components/push';
import { Screen, usePageLayout } from '@/components/screen';
import { Text } from '@/components/text';
import { Tile, TileGroup } from '@/components/tile';
import { countDueReviews, hasStudiedWords } from '@/data/review';
import { gameList } from '@/data/session';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';
import { theme } from '@/theme';

const open = (id: string) => router.push({ pathname: '/lesson/[id]', params: { id } });

export default function PracticeScreen() {
  const { progress, stats, ageGroup } = useProgress();
  const { available } = usePageLayout();
  const due = countDueReviews(progress, stats.reviewSchedule);
  const mistakes = stats.difficult.length;
  const wide = available >= 760;
  return (
    <Screen title={t('Mashq')} detail={t('O‘rgangan so‘zlaringni esda saqla va o‘ynab mustahkamla.')}>
      <View style={{ flexDirection: wide ? 'row' : 'column', gap: 16 }}>
        <View style={{ flex: wide ? 1.4 : undefined, backgroundColor: theme.brand, borderRadius: 24, padding: 20, gap: 16, overflow: 'hidden' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={{ color: theme.card, fontSize: 23, lineHeight: 30, fontWeight: '900' }}>{t('So‘zlarni takrorlash')}</Text>
              <Text style={{ color: theme.card, fontSize: 16, lineHeight: 23 }}>
                {due ? t('Bugun {n} ta so‘zni eslash vaqti keldi.', { n: due })
                  : hasStudiedWords(progress, stats.reviewSchedule) ? t('Hozircha hammasi yodingda. Ertaga yana tekshiramiz.')
                    : t('Birinchi so‘z darsini tugat, keyin so‘zlar shu yerda takrorlanadi.')}
              </Text>
            </View>
            <Mascot size={112} />
          </View>
          <View style={{ gap: 10 }}>
            {due > 0 && <Button label={t('Takrorlashni boshlash')} onPress={() => open('review')} />}
            {mistakes > 0 && <Button label={t('Xatolarim: {n} ta so‘z', { n: mistakes })} look={due ? 'quiet' : 'main'} onPress={() => open('mistakes')} />}
          </View>
        </View>
        <View style={{ flex: wide ? 1 : undefined }}><DailyGoal /></View>
      </View>
      <TileGroup title={t('O‘yinlar')}>
        {gameList[ageGroup].map((game) => (
          <Tile key={game.id} imageKey={game.coverKey} title={t(game.title)} detail={t(game.detail)} onPress={() => open(`game-${game.id}`)} />
        ))}
      </TileGroup>
    </Screen>
  );
}
