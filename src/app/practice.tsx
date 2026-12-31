import { router } from 'expo-router';
import { View } from 'react-native';
import { DailyGoal } from '@/components/daily-goal';
import { Icon } from '@/components/icon';
import { Mascot } from '@/components/mascot';
import { Button, Push } from '@/components/push';
import { Screen, usePageLayout } from '@/components/screen';
import { Text } from '@/components/text';
import { Tile, TileGroup } from '@/components/tile';
import { gameList } from '@/data/session';
import { gameOpens, lessonsDone } from '@/data/levels';
import { todayTasks } from '@/data/tasks';
import { t } from '@/i18n';
import { useProgress } from '@/state/progress';
import { theme, ui } from '@/theme';

const open = (id: string) => router.push({ pathname: '/lesson/[id]', params: { id } });

export default function PracticeScreen() {
  const { progress, stats, style, start } = useProgress();
  const { available, fontScale } = usePageLayout();
  const tasks = todayTasks(start, { progress, stats });
  const left = tasks.filter((task) => !task.done).length;
  const mistakes = stats.difficult.length;
  /** The games open one after another, as lessons are finished. */
  const lessons = lessonsDone({ progress, stats });
  const wide = available >= 760;
  return (
    <Screen title={t('Mashq')}>
      <View style={{ flexDirection: wide ? 'row' : 'column', gap: 16 }}>
        <View style={{ flex: wide ? 1.4 : undefined, backgroundColor: theme.brand, borderRadius: 20, padding: ui.space.card, gap: ui.space.group }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <View style={{ flex: 1, minWidth: 0, gap: 4 }}>
              <Text style={{ color: theme.card, ...ui.type.section, fontWeight: '800' }}>{t('Bugungi vazifalar')}</Text>
              <Text style={{ color: theme.card, fontSize: 16, lineHeight: 23 }}>{left ? `${tasks.length - left}/${tasks.length}` : t('Hammasi bajarildi. Barakalla!')}</Text>
            </View>
            {available / fontScale >= 280 && <Mascot size={80} happy={!left} />}
          </View>
          <View style={{ gap: 10 }}>
            {tasks.map(({ kind, id, count, done }) => {
              const title = kind === 'lesson' ? t('Yangi dars') : kind === 'exam' ? t('Bosqich sinovi') : kind === 'fix' ? t('Sinovdagi xatolarni takrorlash') : kind === 'review' ? (done ? t('So‘zlarni takrorlash') : t('{n} ta so‘zni takrorlash', { n: count! })) : t('O‘yin: {title}', { title: t(gameList.find((game) => `game-${game.id}` === id)!.title) });
              return (
                <Push key={kind} disabled={done || !id} onPress={() => open(id!)} accessibilityLabel={title} accessibilityState={{ checked: done, disabled: done }} face={done ? theme.successSoft : theme.card} border={done ? theme.success : theme.line} radius={16}
                  style={{ minHeight: 54, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 8 }}>
                  <View style={{ width: 28, height: 28, borderRadius: 14, borderWidth: 2, borderColor: done ? theme.success : theme.line, backgroundColor: done ? theme.success : theme.card, alignItems: 'center', justifyContent: 'center' }}>{done && <Icon name="check" size={15} color={theme.card} />}</View>
                  <Text style={{ flex: 1, minWidth: 0, ...ui.type.card, fontWeight: '800' }}>{title}</Text>
                  {!done && <Icon name="chevron" size={20} color={theme.brand} />}
                </Push>
              );
            })}
            {mistakes > 0 && <Button label={t('Xatolarim: {n} ta so‘z', { n: mistakes })} look="quiet" onPress={() => open('mistakes')} />}
          </View>
        </View>
        <View style={{ flex: wide ? 1 : undefined }}><DailyGoal /></View>
      </View>
      {style === 'easy' && <Push onPress={() => router.push('/alphabet')} border={theme.line} radius={18} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: ui.space.card }}>
        <Text style={{ fontSize: 28, lineHeight: 36, fontWeight: '900', color: theme.brand }}>Abc</Text>
        <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
          <Text style={{ ...ui.type.card, fontWeight: '800' }}>{t('Ingliz alifbosi')}</Text>
        </View>
      </Push>}
      <TileGroup title={t('O‘yinlar')}>
        {gameList.map((game, index) => (
          <Tile key={game.id} imageKey={game.coverKey} title={t(game.title)} detail={lessons >= gameOpens[index] ? t(game.detail) : t('Yana {n} ta darsdan keyin ochiladi', { n: gameOpens[index] - lessons })} locked={lessons < gameOpens[index]} onPress={() => open(`game-${game.id}`)} />
        ))}
      </TileGroup>
    </Screen>
  );
}
