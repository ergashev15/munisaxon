import { router } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Switch, View } from 'react-native';
import { AccountPanel } from '@/components/account';
import { Bar } from '@/components/daily-goal';
import { Push } from '@/components/push';
import { Screen, usePageLayout } from '@/components/screen';
import { Text } from '@/components/text';
import { LanguageChoice } from '@/components/welcome';
import { WordPicture } from '@/components/word-picture';
import { curriculum, isNodeDone, pathNodes } from '@/data/curriculum';
import { lessons, wordKey } from '@/data/lessons';
import { countDueReviews } from '@/data/review';
import { wordImages } from '@/data/word-images';
import { t } from '@/i18n';
import { currentStreak, useProgress } from '@/state/progress';
import { theme, tones } from '@/theme';

const LIMIT = 8;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={{ gap: 12 }}>
      <Text accessibilityRole="header" style={{ fontSize: 22, lineHeight: 30, fontWeight: '900' }}>{title}</Text>
      {children}
    </View>
  );
}

export default function ParentScreen() {
  const { progress, stats, age, ageGroup, sounds, setSounds, language, setLanguage, canSignIn } = useProgress();
  const { available } = usePageLayout();
  const [all, setAll] = useState(false);
  const wide = available >= 820;
  const nodes = pathNodes(ageGroup);
  const done = nodes.filter((node) => isNodeDone(node, { progress, stats })).length;
  const studied = Object.keys(stats.reviewSchedule).length;
  const difficult = lessons.flatMap((lesson) => lesson.words
    .filter((word) => stats.difficult.includes(wordKey(lesson.id, word.english)))
    .map((word) => ({ key: wordKey(lesson.id, word.english), english: word.english, translation: t(word.uzbek), topic: t(lesson.title) })));
  const facts = [
    [t('O‘rganilgan so‘zlar'), studied], [t('Bugun takrorlanadigan so‘zlar'), countDueReviews(progress, stats.reviewSchedule)],
    [t('Ketma-ket kunlar'), currentStreak(stats)], [t('Takrorlash mashqlari'), stats.reviewCount], [t('Jami XP'), stats.xp],
    [t('Oxirgi mashg‘ulot'), stats.lastDay ? stats.lastDay.split('-').reverse().join('.') : t('Hali yo‘q')],
  ] as const;

  return (
    <Screen back title={t('Ota-ona uchun')} detail={t('Farzandingizning shu qurilmadagi natijalari.')}>
      <View style={{ flexDirection: wide ? 'row' : 'column', gap: wide ? 44 : 30 }}>
        <View style={{ flex: wide ? 1 : undefined, gap: 30 }}>
          <Section title={t('{n} yoshlilar yo‘li', { n: age ?? '' })}>
            <Text style={{ fontSize: 16, lineHeight: 23, color: theme.muted }}>{t('{a} / {b} dars tugatildi', { a: done, b: nodes.length })}</Text>
            {curriculum[ageGroup].map((unit) => {
              const finished = unit.nodes.filter((node) => isNodeDone(node, { progress, stats })).length;
              return (
                <View key={unit.id} style={{ gap: 6 }}>
                  <View style={{ flexDirection: 'row', gap: 12 }}>
                    <Text style={{ flex: 1, fontSize: 17, lineHeight: 24, fontWeight: '800' }}>{t(unit.title)}</Text>
                    <Text style={{ fontSize: 16, lineHeight: 24, fontWeight: '800', color: theme.muted }}>{finished}/{unit.nodes.length}</Text>
                  </View>
                  <Bar value={finished / unit.nodes.length} color={tones[unit.tone].face} />
                </View>
              );
            })}
          </Section>
          <Section title={t('Umumiy natija')}>
            <View>
              {facts.map(([label, value]) => (
                <View key={label} style={{ flexDirection: 'row', gap: 12, paddingVertical: 11, borderBottomWidth: 2, borderBottomColor: theme.line }}>
                  <Text style={{ flex: 1, fontSize: 16, lineHeight: 23 }}>{label}</Text>
                  <Text selectable style={{ fontSize: 17, lineHeight: 23, fontWeight: '900', fontVariant: ['tabular-nums'] }}>{value}</Text>
                </View>
              ))}
            </View>
          </Section>
        </View>
        <View style={{ flex: wide ? 1 : undefined, gap: 30 }}>
          <Section title={t('Qiyin so‘zlar')}>
            {difficult.length === 0 && <Text style={{ fontSize: 16, lineHeight: 23, color: theme.muted }}>{t('Xato qilingan so‘zlar shu yerda ko‘rinadi. Hozircha yo‘q.')}</Text>}
            {(all ? difficult : difficult.slice(0, LIMIT)).map((word) => (
              <View key={word.key} style={{ flexDirection: 'row', alignItems: 'center', gap: 13 }}>
                {wordImages[word.key] && <View style={{ backgroundColor: theme.card, borderRadius: 12, padding: 3 }}><WordPicture imageKey={word.key} size={48} still /></View>}
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 17, lineHeight: 24, fontWeight: '800' }}>{word.english}: {word.translation}</Text>
                  <Text style={{ fontSize: 14, lineHeight: 20, color: theme.muted }}>{word.topic}</Text>
                </View>
              </View>
            ))}
            {!all && difficult.length > LIMIT && <Push border={theme.line} onPress={() => setAll(true)} style={{ minHeight: 48, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 16, fontWeight: '900', color: theme.brand }}>{t('Yana {n} ta so‘z', { n: difficult.length - LIMIT })}</Text>
            </Push>}
          </Section>
          {canSignIn && <Section title={t('Hisob')}><AccountPanel /></Section>}
          <Section title={t('Sozlamalar')}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 48 }}>
              <Text style={{ flex: 1, fontSize: 17, lineHeight: 24, fontWeight: '700' }}>{t('Javob ovozlari')}</Text>
              <Switch value={sounds} onValueChange={setSounds} accessibilityLabel={t('Javob ovozlari')}
                trackColor={{ true: theme.success, false: '#A9BA93' }} thumbColor={theme.card} {...(process.env.EXPO_OS === 'web' ? { activeThumbColor: theme.card } : null)} />
            </View>
            <LanguageChoice value={language} onPick={setLanguage} />
            <Push border={theme.line} onPress={() => router.push('/privacy')} accessibilityRole="link" style={{ minHeight: 52, justifyContent: 'center', paddingHorizontal: 20 }}>
              <Text style={{ fontSize: 17, lineHeight: 24, fontWeight: '900', color: theme.brand }}>{t('Maxfiylik siyosati')}</Text>
            </Push>
          </Section>
        </View>
      </View>
    </Screen>
  );
}
