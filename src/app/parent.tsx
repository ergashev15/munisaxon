import { useWindowDimensions, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Mascot } from '@/components/mascot';
import { MenuIcon } from '@/components/menu-icon';
import { pageWidth, Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { WordPicture } from '@/components/word-picture';
import { conversations, stories } from '@/data/conversations';
import { lessons, wordKey } from '@/data/lessons';
import { countDueReviews } from '@/data/review';
import { useProgress } from '@/state/progress';
import { surfaceShadow, theme } from '@/theme';

const panel = {
  backgroundColor: theme.card, borderRadius: 24, paddingHorizontal: 20, paddingVertical: 18,
  boxShadow: surfaceShadow,
};
const heading = { color: theme.ink, fontSize: 20, fontWeight: '900' } as const;
const caption = { color: theme.muted, fontSize: 15, fontWeight: '700' } as const;
const row = {
  flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12,
  borderTopColor: theme.background, borderTopWidth: 2,
} as const;

function Flashcards() {
  return (
    <Svg width={30} height={30} viewBox="0 0 32 32" accessible={false}>
      <Path stroke={theme.ink} strokeWidth={2} fill={theme.peach} strokeLinejoin="round" d="M2 8l16-5 6 20-16 5Z" />
      <Path stroke={theme.ink} strokeWidth={2} fill={theme.cream} strokeLinejoin="round" d="m13 5 17 3-4 21-17-3Z" />
      <Path stroke={theme.primary} strokeWidth={2.5} strokeLinecap="round" d="m17 13 7 1.5m-8 4 5 1" />
    </Svg>
  );
}

export default function ParentScreen() {
  const { progress, stats, ready, ageGroup } = useProgress();
  const { width, fontScale } = useWindowDimensions();
  const space = Math.min(width, pageWidth) / Math.max(1, fontScale);
  const wide = space >= 760;
  const compact = space < 320;
  const completed = lessons.filter((lesson) => progress[lesson.id] !== undefined);
  const difficult = lessons.flatMap((lesson) => lesson.words
    .filter((word) => stats.difficult.includes(wordKey(lesson.id, word.english)))
    .map((word) => ({ ...word, lesson: lesson.title, lessonId: lesson.id })));
  const due = countDueReviews(progress, stats.reviewSchedule);
  const metrics = [
    { value: String(due), label: 'Takrorlash uchun so‘zlar', icon: <Flashcards /> },
    { value: String(stats.reviewCount), label: 'Takrorlash mashqlari', icon: <MenuIcon name="review" color="#C9E4E5" size={30} /> },
    { value: `${Object.keys(stats.dialogues).length}/${conversations.length}`, label: 'Suhbatlar', icon: <MenuIcon name="chat" color="#DDC9F5" size={30} /> },
    { value: `${Object.keys(stats.stories).length}/${stories.length}`, label: 'Hikoyalar', icon: <MenuIcon name="book" color="#D8E8B7" size={30} /> },
  ];

  return (
    <Screen maxWidth={pageWidth}>
      <View style={{ gap: 4 }}>
        <Text accessibilityRole="header" style={{ ...heading, fontSize: wide ? 34 : 28 }}>O‘quv natijalari</Text>
        <Text style={caption}>Farzandingizning shu qurilmadagi natijalari.</Text>
      </View>

      {!ready ? <Text style={caption}>Natijalar yuklanmoqda…</Text> : <>
        <View style={{
          ...panel, backgroundColor: theme.cream, paddingHorizontal: wide ? 26 : 18,
          flexDirection: wide ? 'row' : 'column', alignItems: wide ? 'center' : 'stretch', gap: wide ? 32 : 16,
        }}>
          <View style={{ flex: wide ? 1 : undefined, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            {!compact && <View style={{ backgroundColor: theme.card, borderRadius: 48 }}>
              <Mascot size={wide ? 88 : 70} />
            </View>}
            <View style={{ flex: 1, gap: 3 }}>
              <Text style={{ ...heading, fontSize: wide ? 26 : 22 }}>{ageGroup.replace('-', '–')} yosh</Text>
              <Text style={caption}>{stats.lastDay ? `Oxirgi dars · ${stats.lastDay}` : 'Hali dars tugallanmagan'}</Text>
            </View>
          </View>
          <View style={{ flex: wide ? 1 : undefined, gap: 9 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between' }}>
              <Text style={{ ...heading, fontSize: 16, flexShrink: 1 }}>Tugallangan mavzular</Text>
              <Text selectable style={{ ...heading, color: theme.primaryDark }}>{completed.length}/{lessons.length}</Text>
            </View>
            <View style={{ height: 12, borderRadius: 8, backgroundColor: theme.line }}>
              <View style={{
                height: '100%', width: `${completed.length / lessons.length * 100}%`,
                borderRadius: 8, backgroundColor: theme.primary,
              }} />
            </View>
          </View>
        </View>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: wide ? 18 : 12 }}>
          {metrics.map((metric) => (
            <View key={metric.label} style={{
              ...panel, flexBasis: wide ? '22%' : compact ? '100%' : '45%', flexGrow: 1,
              paddingHorizontal: wide ? 20 : 14, paddingVertical: wide ? 18 : 14, gap: 6,
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                {metric.icon}
                <Text selectable style={{ ...heading, fontSize: wide ? 28 : 23 }}>{metric.value}</Text>
              </View>
              <Text style={{ ...caption, fontSize: wide ? 16 : 14 }}>{metric.label}</Text>
            </View>
          ))}
        </View>

        <View style={{
          flexDirection: wide ? 'row' : 'column', alignItems: wide ? 'flex-start' : 'stretch', gap: 18,
        }}>
          <View style={{ ...panel, flex: wide ? 1 : undefined }}>
            <Text accessibilityRole="header" style={{ ...heading, marginBottom: 12 }}>Qiyin so‘zlar</Text>
            {difficult.length === 0 ? <Text style={caption}>Hozir xato qilingan so‘zlar yo‘q.</Text> : difficult.map((word) => (
              <View key={wordKey(word.lessonId, word.english)} style={row}>
                <WordPicture lessonId={word.lessonId} word={word} size={50} />
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={{ ...heading, fontSize: 17 }}>{word.english} — {word.uzbek}</Text>
                  <Text style={{ ...caption, fontSize: 14 }}>{word.lesson}</Text>
                </View>
              </View>
            ))}
          </View>
          <View style={{ ...panel, flex: wide ? 1 : undefined }}>
            <Text accessibilityRole="header" style={{ ...heading, marginBottom: 12 }}>Mavzular bo‘yicha eng yaxshi natijalar</Text>
            {completed.length === 0 ? <Text style={caption}>Birinchi dars tugagach, natija shu yerda ko‘rinadi.</Text> : completed.map((lesson) => (
              <View key={lesson.id} style={row}>
                <WordPicture lessonId={lesson.id} word={lesson.words[0]} size={50} />
                <Text style={{ ...heading, fontSize: 17, flex: 1 }}>{lesson.title}</Text>
                <Text selectable style={{ ...heading, fontSize: 17, color: theme.primaryDark }}>
                  {progress[lesson.id]}/{lesson.words.length}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </>}
    </Screen>
  );
}
