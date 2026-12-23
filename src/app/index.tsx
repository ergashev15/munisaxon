import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { Ages } from '@/components/ages';
import { Icon } from '@/components/icon';
import { Mascot } from '@/components/mascot';
import { MotionPressable } from '@/components/motion-pressable';
import { Screen, usePageLayout } from '@/components/screen';
import { Text } from '@/components/text';
import { WordPicture } from '@/components/word-picture';
import { lessons, type Lesson } from '@/data/lessons';
import { countDueReviews } from '@/data/review';
import { useProgress } from '@/state/progress';
import { surfaceShadow, theme } from '@/theme';

function dayString(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function LessonCard({ lesson, index, score, active, grid }: { lesson: Lesson; index: number; score?: number; active: boolean; grid: boolean }) {
  const done = score !== undefined;
  return <View style={{ width: grid ? '31.9%' : '100%' }}><MotionPressable accessibilityRole="button" accessibilityLabel={`${lesson.title} darsi${done ? ', bajarilgan' : ''}`}
    onPress={() => router.push({ pathname: '/lesson/[id]', params: { id: lesson.id } })}
    style={({ pressed }) => ({
      width: '100%', minHeight: grid ? 204 : 90,
      borderRadius: 23, padding: grid ? 16 : 10, gap: grid ? 8 : 12,
      flexDirection: grid ? 'column' : 'row', alignItems: grid ? 'flex-start' : 'center',
      backgroundColor: active ? theme.cream : theme.card, borderWidth: active ? 2 : 1,
      borderColor: active ? theme.primary : theme.line, boxShadow: pressed ? 'none' : surfaceShadow,
      opacity: pressed ? 0.82 : 1,
    })}>
    <View style={{ width: grid ? 104 : 68, height: grid ? 104 : 68, backgroundColor: lesson.color, borderRadius: 17, justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
      <WordPicture lessonId={lesson.id} word={lesson.words[0]} size={grid ? 92 : 60} />
    </View>
    <View style={{ flex: 1, gap: 3, alignSelf: grid ? 'stretch' : undefined }}>
      <Text style={{ color: theme.primaryDark, fontSize: 11, fontWeight: '900', letterSpacing: 1 }}>{active ? 'NAVBATDAGI DARS' : `${String(index + 1).padStart(2, '0')} · ${done ? 'TUGATILGAN' : 'DARS'}`}</Text>
      <Text numberOfLines={2} style={{ fontSize: grid ? 18 : 19, fontWeight: '900', lineHeight: 23 }}>{lesson.title}</Text>
      <Text style={{ color: theme.muted, fontSize: 13, fontWeight: '700' }}>{done ? `${score}/${lesson.words.length} to‘g‘ri` : `${lesson.words.length} ta so‘z`}</Text>
    </View>
    {!grid && <Icon name={done ? 'check' : 'chevron'} size={22} color={done ? theme.success : theme.primary} />}
  </MotionPressable></View>;
}

export default function HomeScreen() {
  const { progress, stats, ready, ageGroup } = useProgress();
  const { desktop, available } = usePageLayout();
  const [grid, setGrid] = useState(false);
  const [showAges, setShowAges] = useState(false);
  const completed = lessons.filter(lesson => progress[lesson.id] !== undefined).length;
  const nextIndex = lessons.findIndex(lesson => progress[lesson.id] === undefined);
  const currentIndex = nextIndex === -1 ? 0 : nextIndex;
  const nextLesson = lessons[currentIndex];
  const today = new Date();
  const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
  const streak = stats.lastDay === dayString(today) || stats.lastDay === dayString(yesterday) ? stats.streak : 0;
  const todayLessons = stats.todayDay === dayString(today) ? stats.todayLessons : 0;
  const due = countDueReviews(progress, stats.reviewSchedule);
  const cardGrid = desktop && grid;
  const firstLessons = lessons.slice(0, desktop ? 12 : 8);
  const [allLessons, setAllLessons] = useState(false);
  const visibleLessons = allLessons ? lessons : firstLessons;

  return <Screen maxWidth={1160} contentContainerStyle={{ gap: desktop ? 25 : 19, paddingTop: desktop ? 26 : 18 }}>
    <View style={{ flexDirection: desktop ? 'row' : 'column', gap: desktop ? 24 : 18 }}>
      <View style={{ flex: desktop ? 1.4 : undefined, minHeight: desktop ? 370 : undefined, backgroundColor: theme.cream, borderRadius: 29, overflow: 'hidden', padding: desktop ? 32 : 22, boxShadow: surfaceShadow }}>
        {desktop && <View style={{ position: 'absolute', right: 5, top: 36, opacity: 0.78 }}><Mascot size={285} /></View>}
        <View style={{ position: 'absolute', right: -45, bottom: -55, width: desktop ? 215 : 170, height: desktop ? 215 : 170, borderRadius: 110, backgroundColor: theme.peach, opacity: 0.48 }} />
        <View style={{ width: desktop ? '72%' : '100%', gap: 10 }}>
          <Text style={{ color: theme.primaryDark, fontSize: 13, fontWeight: '900', letterSpacing: 1.2 }}>INGLIZCHA O‘RGANAMIZ</Text>
          <Text style={{ fontSize: desktop ? 43 : available < 370 ? 29 : 34, lineHeight: desktop ? 49 : available < 370 ? 36 : 41, fontWeight: '900' }}>Salom, kichik do‘stim!</Text>
          <Text style={{ color: theme.muted, fontSize: 15, lineHeight: 21, fontWeight: '700' }}>Bugun yangi so‘zlar bilan tanishamiz.</Text>
        </View>
        {!desktop && <View style={{ alignSelf: 'center', marginTop: 14 }}><Mascot size={available < 370 ? 115 : 145} /></View>}
        <MotionPressable accessibilityRole="button" accessibilityLabel={`${nextLesson.title} darsini boshlash`}
          onPress={() => router.push({ pathname: '/lesson/[id]', params: { id: nextLesson.id } })}
          style={({ pressed }) => ({ alignSelf: desktop ? 'flex-start' : 'stretch', justifyContent: 'center', marginTop: desktop ? 24 : 12, borderRadius: 17, backgroundColor: theme.primary, minHeight: 53, paddingHorizontal: 18, flexDirection: 'row', gap: 12, alignItems: 'center', boxShadow: pressed ? 'none' : `0 4px 0 ${theme.primaryDark}`, opacity: pressed ? 0.8 : 1 })}>
          <Text style={{ color: theme.card, fontSize: 17, fontWeight: '900' }}>{nextIndex === -1 ? 'Qayta mashq qil' : 'Darsni boshlash'}</Text>
          <Icon name="arrow" size={19} color={theme.card} />
        </MotionPressable>
      </View>
      <View style={{ flex: desktop ? 0.9 : undefined, gap: 12 }}>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          {[{ icon: 'flame' as const, value: streak, label: 'kun ketma-ket', color: '#FFE4D3' }, { icon: 'star' as const, value: stats.xp, label: 'jami XP', color: '#FFF0D5' }].map(item => <View key={item.label} style={{ flex: 1, minHeight: 108, borderRadius: 22, backgroundColor: theme.card, padding: 15, boxShadow: surfaceShadow, gap: 4 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}><Icon name={item.icon} size={25} /><Text style={{ color: theme.primaryDark, fontSize: 25, fontWeight: '900' }}>{item.value}</Text></View>
            <Text style={{ color: theme.muted, fontSize: 13, fontWeight: '800' }}>{item.label}</Text>
          </View>)}</View>
        <View style={{ backgroundColor: theme.card, padding: 16, borderRadius: 22, boxShadow: surfaceShadow, gap: 9 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}><Icon name="goal" size={25} /><Text style={{ fontSize: 17, fontWeight: '900', flex: 1 }}>Bugungi maqsad</Text><Text style={{ color: theme.primaryDark, fontWeight: '900' }}>{todayLessons > 0 ? '1/1' : '0/1'}</Text></View>
          <View style={{ height: 8, backgroundColor: theme.line, borderRadius: 9, overflow: 'hidden' }}><View style={{ width: todayLessons > 0 ? '100%' : '0%', height: 8, backgroundColor: theme.primary }} /></View>
          <Text style={{ color: theme.muted, fontSize: 13, fontWeight: '700' }}>{todayLessons > 0 ? 'Bugungi dars bajarildi. Barakalla!' : 'Bugun bitta darsni tugat.'}</Text>
        </View>
        <MotionPressable onPress={() => router.push('/practice')} accessibilityRole="button" style={({ pressed }) => ({ minHeight: 55, backgroundColor: '#DDF3F2', borderRadius: 18, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, gap: 10, opacity: pressed ? 0.8 : 1 })}>
          <MenuReview />
          <Text style={{ flex: 1, fontSize: 15, fontWeight: '900' }}>Takrorlash</Text>
          <Text style={{ fontSize: 13, color: theme.muted, fontWeight: '800' }}>{due} ta so‘z</Text>
          <Icon name="chevron" size={18} />
        </MotionPressable>
      </View>
    </View>

    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
      <View><Text style={{ fontSize: 25, fontWeight: '900' }}>Darslar</Text><Text style={{ color: theme.muted, fontSize: 14, fontWeight: '700' }}>{ready ? `${completed}/${lessons.length} mavzu tugatildi` : 'Yutuqlaring yuklanmoqda...'}</Text></View>
      {desktop && <View style={{ flexDirection: 'row', backgroundColor: theme.card, borderRadius: 14, padding: 4, gap: 3 }}>
        {([false, true] as const).map(value => <MotionPressable key={String(value)} accessibilityRole="button" accessibilityLabel={value ? 'Katak ko‘rinishi' : 'Ro‘yxat ko‘rinishi'} accessibilityState={{ selected: grid === value }} onPress={() => setGrid(value)} style={{ width: 37, height: 34, justifyContent: 'center', alignItems: 'center', backgroundColor: grid === value ? theme.cream : theme.card, borderRadius: 10 }}><Icon name={value ? 'grid' : 'list'} size={19} color={grid === value ? theme.primary : theme.muted} /></MotionPressable>)}
      </View>}
    </View>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
      {visibleLessons.map((lesson, index) => <LessonCard key={lesson.id} lesson={lesson} index={index} score={progress[lesson.id]} active={index === currentIndex} grid={cardGrid} />)}
    </View>
    {!allLessons && <MotionPressable onPress={() => setAllLessons(true)} accessibilityRole="button" style={{ borderRadius: 18, backgroundColor: theme.card, minHeight: 49, justifyContent: 'center', alignItems: 'center', flexDirection: 'row', gap: 8, boxShadow: surfaceShadow }}><Text style={{ color: theme.primaryDark, fontWeight: '900' }}>Barcha {lessons.length} ta darsni ko‘r</Text><Icon name="down" size={18} color={theme.primaryDark} /></MotionPressable>}

    <View style={{ flexDirection: desktop ? 'row' : 'column', gap: 12 }}>
      <MotionPressable onPress={() => router.push('/games')} accessibilityRole="button" style={{ flex: 1, backgroundColor: '#DDC9F5', borderRadius: 22, padding: 18, minHeight: 108, flexDirection: 'row', alignItems: 'center', gap: 15 }}><Icon name="gamepad" size={49} /><View style={{ flex: 1 }}><Text style={{ fontSize: 20, fontWeight: '900' }}>O‘yinlar</Text><Text style={{ color: theme.muted, fontSize: 13, fontWeight: '700' }}>5 ta qiziqarli mashq</Text></View><Icon name="chevron" size={21} /></MotionPressable>
      <MotionPressable onPress={() => router.push('/parent')} accessibilityRole="button" style={{ flex: 1, backgroundColor: theme.peach, borderRadius: 22, padding: 18, minHeight: 108, flexDirection: 'row', alignItems: 'center', gap: 15 }}><Icon name="parent" size={37} color={theme.primaryDark} /><View style={{ flex: 1 }}><Text style={{ fontSize: 20, fontWeight: '900' }}>Ota-ona uchun</Text><Text style={{ color: theme.muted, fontSize: 13, fontWeight: '700' }}>Natijalarni kuzatish</Text></View><Icon name="chevron" size={21} /></MotionPressable>
    </View>
    {desktop && <View style={{ alignSelf: 'flex-start', width: 270 }}><MotionPressable onPress={() => setShowAges(!showAges)} accessibilityRole="button" style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 16, backgroundColor: theme.card, borderRadius: 17 }}><Text style={{ fontWeight: '900' }}>Yosh guruhi · {ageGroup} yosh</Text><Icon name="down" size={18} /></MotionPressable>{showAges && <View style={{ padding: 16, backgroundColor: theme.card, borderRadius: 17, marginTop: 6 }}><Ages onChoose={() => setShowAges(false)} /></View>}</View>}
  </Screen>;
}

function MenuReview() { return <Icon name="calendar" size={24} color={theme.primaryDark} />; }
