import { Nunito_600SemiBold } from '@expo-google-fonts/nunito/600SemiBold';
import { Nunito_700Bold } from '@expo-google-fonts/nunito/700Bold';
import { Nunito_800ExtraBold } from '@expo-google-fonts/nunito/800ExtraBold';
import { Nunito_900Black } from '@expo-google-fonts/nunito/900Black';
import { useFonts } from 'expo-font';
import { router, Stack, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { View } from 'react-native';
import { Ages } from '@/components/ages';
import { Icon } from '@/components/icon';
import { PawMark } from '@/components/mascot';
import { MenuIcon } from '@/components/menu-icon';
import { MotionPressable } from '@/components/motion-pressable';
import { pageWidth, usePageLayout } from '@/components/screen';
import { Text } from '@/components/text';
import { countDueReviews } from '@/data/review';
import { ProgressProvider, useProgress } from '@/state/progress';
import { theme } from '@/theme';

export const unstable_settings = { anchor: 'index' };

const menu = [
  { path: '/', label: 'Bosh', icon: 'home', color: '#FFE4D3' },
  { path: '/practice', label: 'Takrorlash', icon: 'review', color: '#C9E4E5' },
  { path: '/rewards', label: 'Yutuqlar', icon: 'trophy', color: '#F7D9BF' },
  { path: '/dialogues', label: 'Suhbatlar', icon: 'chat', color: '#DDC9F5' },
  { path: '/stories', label: 'Hikoyalar', icon: 'book', color: '#D8E8B7' },
] as const;

function Sections() {
  const pathname = usePathname();
  const { available, desktop } = usePageLayout();
  const { progress, stats } = useProgress();
  const dueReviews = countDueReviews(progress, stats.reviewSchedule);
  const compact = available < 370;

  function switchSection(path: typeof menu[number]['path']) {
    if (path === pathname) return;
    if (path === '/') router.dismissTo('/');
    else if (pathname === '/') router.push(path);
    else router.replace(path);
  }

  return <View accessibilityRole="tablist" style={{
    flexDirection: 'row', alignItems: 'center', gap: desktop ? 4 : 1,
    width: desktop ? undefined : '100%', maxWidth: 740, alignSelf: 'center',
  }}>
    {menu.map(({ path, label, icon, color }) => {
      const active = pathname === path;
      const count = path === '/practice' ? dueReviews : 0;
      const title = path === '/' ? 'Bosh sahifa' : label;
      return (
        <MotionPressable key={path} flex={desktop ? undefined : path === '/practice' ? 1.16 : 1}
          accessibilityRole="tab" accessibilityLabel={count ? `${title}, ${count} ta so‘z` : title}
          aria-selected={active} onPress={() => switchSection(path)}
          style={(state) => ({
            minHeight: desktop ? 46 : 58, alignItems: 'center', justifyContent: 'center',
            flexDirection: desktop ? 'row' : 'column', gap: desktop ? 7 : 2,
            paddingHorizontal: desktop ? (available >= 1120 ? 14 : 9) : 0, borderRadius: 17,
            backgroundColor: active ? '#FFE4D3' : state.pressed || ('hovered' in state && state.hovered) ? theme.cream : theme.card,
          })}>
          <View>
            <MenuIcon name={icon} color={active && path === '/' ? theme.card : color} size={desktop ? 24 : 27} />
            {count > 0 && <Text style={{
              position: 'absolute', top: -6, right: -9, paddingHorizontal: 4,
              borderRadius: 10, minWidth: 18, lineHeight: 17, textAlign: 'center',
              fontSize: 10, fontWeight: '900', color: theme.card, backgroundColor: theme.error,
            }}>{count}</Text>}
          </View>
          <Text numberOfLines={1} adjustsFontSizeToFit style={{
            color: active ? theme.primaryDark : theme.ink, fontSize: desktop ? 15 : compact ? 10.5 : 12,
            fontWeight: active ? '900' : '800',
          }}>{desktop ? title : label}</Text>
        </MotionPressable>
      );
    })}
  </View>;
}

function AppHeader() {
  const { available, desktop, insets, gutter } = usePageLayout();
  const { ageGroup } = useProgress();
  const [ageOpen, setAgeOpen] = useState(false);
  const compact = available < 370;
  return <View style={{ paddingTop: insets.top, backgroundColor: theme.card }}>
    <View style={{
      width: '100%', maxWidth: pageWidth, alignSelf: 'center', minHeight: desktop ? 84 : 64,
      paddingLeft: gutter + insets.left, paddingRight: gutter + insets.right,
      flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: compact ? 5 : 10,
    }}>
      <MotionPressable accessibilityRole="button" accessibilityLabel="Jajji English" onPress={() => router.dismissTo('/')}
        style={{ flexDirection: 'row', gap: compact ? 6 : 10, alignItems: 'center' }}>
        <View style={{ transform: [{ rotate: '-15deg' }] }}><PawMark size={desktop ? 35 : compact ? 24 : 29} /></View>
        <Text maxFontSizeMultiplier={1.1} style={{ fontWeight: '900', fontSize: desktop ? 26 : compact ? 19 : 22, letterSpacing: -0.8 }}>
          <Text style={{ color: theme.primary, fontWeight: '900' }}>Jajji</Text> English
        </Text>
      </MotionPressable>

      {desktop && <Sections />}

      <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
        {!desktop && <MotionPressable accessibilityRole="button" accessibilityLabel={`Yosh guruhi, ${ageGroup} yosh`}
          accessibilityState={{ expanded: ageOpen }} onPress={() => setAgeOpen(!ageOpen)}
          style={{ flexDirection: 'row', alignItems: 'center', minHeight: 44, gap: 4, paddingHorizontal: 7 }}>
          <Text maxFontSizeMultiplier={1.2} style={{ fontSize: compact ? 13 : 14, fontWeight: '900' }}>{ageGroup.replace('-', '–')} yosh</Text>
          <Icon name="down" size={16} />
        </MotionPressable>}
        <MotionPressable accessibilityRole="button" accessibilityLabel="Ota-ona uchun natijalar" onPress={() => router.push('/parent')}
          style={({ pressed }) => ({
            minWidth: 44, minHeight: 44, paddingHorizontal: desktop ? 16 : 0, borderRadius: 16,
            flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
            backgroundColor: pressed ? theme.line : theme.cream, borderColor: theme.line, borderWidth: 1.5,
          })}>
          <Icon name="parent" size={22} color={theme.primaryDark} />
          {desktop && <Text style={{ color: theme.primaryDark, fontSize: 15, fontWeight: '900' }}>Ota-ona</Text>}
        </MotionPressable>
      </View>
    </View>
    {!desktop && ageOpen && <View style={{ width: '100%', maxWidth: 480, alignSelf: 'center', paddingHorizontal: gutter, paddingBottom: 16 }}>
      <Ages onChoose={() => setAgeOpen(false)} />
    </View>}
  </View>;
}

function AppNavigation() {
  const pathname = usePathname();
  const { desktop, insets } = usePageLayout();
  const showMenu = menu.some(item => item.path === pathname);

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <StatusBar style="dark" />
      {showMenu && <AppHeader key={pathname} />}
      <Stack screenOptions={{
        headerStyle: { backgroundColor: theme.card },
        headerTintColor: theme.ink,
        headerTitleAlign: 'center',
        headerTitleStyle: { fontFamily: 'Nunito', fontWeight: '900', fontSize: 20 },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: theme.background },
      }}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="lesson/[id]" options={{ title: 'Dars' }} />
        <Stack.Screen name="match/[id]" options={{ title: 'Juftini top' }} />
        <Stack.Screen name="practice" options={{ headerShown: false, title: 'Takrorlash' }} />
        <Stack.Screen name="rewards" options={{ headerShown: false, title: 'Yutuqlar' }} />
        <Stack.Screen name="dialogues" options={{ headerShown: false, title: 'Suhbatlar' }} />
        <Stack.Screen name="stories" options={{ headerShown: false, title: 'Hikoyalar' }} />
        <Stack.Screen name="games" options={{ title: 'O‘yinlar' }} />
        <Stack.Screen name="parent" options={{ title: 'Ota-ona uchun' }} />
      </Stack>
      {showMenu && !desktop && <View style={{
        backgroundColor: theme.card, paddingTop: 7, paddingBottom: Math.max(7, insets.bottom),
        paddingLeft: insets.left + 5, paddingRight: insets.right + 5,
      }}>
        <Sections />
      </View>}
    </View>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts([{
    fontFamily: 'Nunito',
    fontDefinitions: [
      { path: Nunito_600SemiBold, weight: 600 }, { path: Nunito_700Bold, weight: 700 },
      { path: Nunito_800ExtraBold, weight: 800 }, { path: Nunito_900Black, weight: 900 },
    ],
  }]);
  return <ProgressProvider>{(loaded || error) && <AppNavigation />}</ProgressProvider>;
}
