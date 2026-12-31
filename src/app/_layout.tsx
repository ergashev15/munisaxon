import { Nunito_600SemiBold } from '@expo-google-fonts/nunito/600SemiBold';
import { Nunito_700Bold } from '@expo-google-fonts/nunito/700Bold';
import { Nunito_800ExtraBold } from '@expo-google-fonts/nunito/800ExtraBold';
import { Nunito_900Black } from '@expo-google-fonts/nunito/900Black';
import { useFonts } from 'expo-font';
import { router, Stack, usePathname } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { Pressable, View } from 'react-native';
import { AccountNewsPage, SignInNotice } from '@/components/account';
import { ProfileName } from '@/components/profile-name';
import { GoalStrip } from '@/components/daily-goal';
import { MascotFace } from '@/components/mascot';
import { MenuIcon } from '@/components/menu-icon';
import { usePageLayout } from '@/components/screen';
import { Sheets, useSheet } from '@/components/sheets';
import { StatusRow } from '@/components/status-row';
import { StorePage } from '@/components/store-page';
import { Text } from '@/components/text';
import { UpdateNotice } from '@/components/update-notice';
import { Welcome } from '@/components/welcome';
import { cheapestFood, isCaredFor, starsLeft } from '@/data/cat-home';
import { countDueReviews, metWords } from '@/data/review';
import { t } from '@/i18n';
import { ProgressProvider, useProgress } from '@/state/progress';
import { followReminders } from '@/state/reminders';
import { useStoreVersion } from '@/state/store';
import { useNewVersion } from '@/state/update';
import { theme } from '@/theme';

// The opening picture stays until the letters and the saved progress are ready.
void SplashScreen.preventAutoHideAsync().catch(() => {});

export const unstable_settings = { anchor: 'index' };

const menu = [
  { path: '/', label: 'Darslar', icon: 'home', color: theme.action },
  { path: '/practice', label: 'Mashq', icon: 'review', color: '#BFE0A8' },
  { path: '/cat', label: 'Uycha', icon: 'paw', color: '#FFD9A8' },
  { path: '/stories', label: 'Hikoyalar', icon: 'book', color: '#FFB3CB' },
  { path: '/rewards', label: 'Profil', icon: 'face', color: theme.action },
] as const;

function Menu({ side }: { side: boolean }) {
  const pathname = usePathname();
  const { progress, stats } = useProgress();
  const due = countDueReviews(progress, stats.reviewSchedule);
  return (
    <View accessibilityRole="tablist" style={{ flexDirection: side ? 'column' : 'row', gap: side ? 6 : 2, width: '100%', maxWidth: side ? undefined : 560, alignSelf: 'center' }}>
      {menu.map(({ path, label, icon, color }) => {
        const active = pathname === path;
        const count = path === '/practice' ? due : 0;
        // The hungry kitten shows a dot once there are stars to buy it food.
        const hungry = path === '/cat' && !isCaredFor(stats.home, 'food') && starsLeft(stats.xp, stats.home) >= cheapestFood(metWords(progress, stats.reviewSchedule));
        return (
          <Pressable key={path} accessibilityRole="tab" aria-selected={active}
            accessibilityLabel={count ? `${t(label)}, ${t('{n} ta so‘z', { n: count })}` : hungry ? `${t(label)}, ${t('Qornim och.')}` : t(label)}
            onPress={() => { if (!active) router.replace(path); }}
            style={{
              flex: side ? undefined : 1, minHeight: side ? 54 : 56, borderRadius: 16, alignItems: 'center', justifyContent: side ? 'flex-start' : 'center',
              flexDirection: side ? 'row' : 'column', gap: side ? 14 : 1, paddingHorizontal: side ? 14 : 0,
              backgroundColor: active ? theme.brandSoft : 'transparent',
            }}>
            <View>
              {icon === 'face' ? <View style={{ height: side ? 31 : 28, justifyContent: 'center' }}><MascotFace size={side ? 36 : 33} /></View> : <MenuIcon name={icon} color={color} size={side ? 31 : 28} />}
              {hungry && <View style={{ position: 'absolute', top: -3, right: -7, width: 13, height: 13, borderRadius: 7, backgroundColor: theme.berry }} />}
              {count > 0 && <Text style={{ position: 'absolute', top: -6, right: -12, paddingHorizontal: 5, borderRadius: 10, minWidth: 19, fontSize: 11, lineHeight: 19, textAlign: 'center', fontWeight: '900', color: theme.card, backgroundColor: theme.berry }}>{count > 99 ? '99+' : count}</Text>}
            </View>
            <Text style={{ alignSelf: side ? undefined : 'stretch', flexShrink: 1, fontSize: side ? 17 : 12, lineHeight: side ? 24 : 17, textAlign: side ? 'left' : 'center', fontWeight: active ? '900' : '700', color: active ? theme.brand : theme.muted }}>{t(label)}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function App() {
  const pathname = usePathname();
  const { insets, side, rail, gutter } = usePageLayout();
  const { ready, language, stats, start, account, canSignIn } = useProgress();
  const open = ready && start !== undefined && language !== null;
  /** The version whose notice was closed. */
  const [closed, setClosed] = useState('');
  const outdated = useStoreVersion();
  const path = useRef(pathname);
  path.current = pathname;
  const version = useNewVersion(language ?? 'uz', () => /^\/(lesson|care|room|level|account)/.test(path.current));
  useEffect(() => (open ? followReminders(() => path.current.startsWith('/lesson/')) : undefined), [open]);
  if (!ready) return <View style={{ flex: 1, backgroundColor: theme.ground }} />;
  if (start === undefined || language === null) return <Welcome />;
  // A lesson that is open is finished first.
  if (outdated && !/^\/(lesson|care|level)/.test(pathname)) return <StorePage />;
  const tabs = menu.some((item) => item.path === pathname);
  // On the other pages the reminder waits until there is something to save.
  // The news stand on the main pages only, never over a lesson.
  const update = tabs && version && version.id !== closed ? version : null;
  const reminder = !update && tabs && !account && canSignIn && (stats.xp > 0 || pathname === '/rewards');

  return (
    <View style={{ flex: 1, flexDirection: 'row', backgroundColor: theme.ground }}>
      {tabs && side && <View style={{ width: 248, borderRightWidth: 2, borderRightColor: theme.line, padding: 18, paddingTop: insets.top + 26, gap: 26, backgroundColor: theme.wash }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 11, paddingLeft: 6 }}>
          <MascotFace size={46} />
          <Text style={{ fontSize: 23, lineHeight: 31, fontWeight: '900', letterSpacing: -0.4, color: theme.brand }}>Jajji English</Text>
        </View>
        <Menu side />
      </View>}
      <View style={{ flex: 1 }}>
        {update && <View style={{ paddingTop: insets.top + 6, paddingBottom: 6, paddingHorizontal: gutter, backgroundColor: theme.wash }}>
          <View style={{ width: '100%', maxWidth: side ? 924 : 600, alignSelf: 'center' }}><UpdateNotice news={update.news} onStart={update.start} onClose={() => setClosed(update.id)} /></View>
        </View>}
        {reminder && <View style={{ paddingTop: insets.top + 6, paddingBottom: 4, paddingHorizontal: gutter, backgroundColor: theme.wash }}>
          <View style={{ width: '100%', maxWidth: side ? 924 : 600, alignSelf: 'center' }}><SignInNotice /></View>
        </View>}
        {tabs && pathname !== '/rewards' && !(rail && pathname === '/') && <View style={{ paddingTop: reminder || update ? 4 : insets.top + 6, paddingBottom: 6, paddingHorizontal: gutter, borderBottomWidth: 2, borderBottomColor: theme.line, backgroundColor: theme.wash, zIndex: 2 }}>
          <View style={{ width: '100%', maxWidth: side ? 924 : 600, alignSelf: 'center', gap: 8 }}><StatusRow />{pathname === '/' && <GoalStrip />}</View>
        </View>}
        {/* A new key on language change redraws every screen in that language. */}
        <Stack key={language} screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.ground } }}>
          <Stack.Screen name="index" options={{ title: 'Jajji English', animation: 'none' }} />
          {(['practice', 'stories', 'rewards'] as const).map((name) => (
            <Stack.Screen key={name} name={name} options={{ title: `${t(menu.find((item) => item.path === `/${name}`)!.label)} | Jajji English`, animation: 'none' }} />
          ))}
          <Stack.Screen name="lesson/[id]" options={{ title: 'Jajji English', gestureEnabled: false }} />
          <Stack.Screen name="settings" options={{ title: `${t('Sozlamalar')} | Jajji English` }} />
          <Stack.Screen name="account" options={{ title: `${t('Hisob')} | Jajji English` }} />
          <Stack.Screen name="level" options={{ title: `${t('Bosqich')} | Jajji English` }} />
          <Stack.Screen name="room/[id]" options={{ title: 'Jajji English', animation: 'fade' }} />
          <Stack.Screen name="cat" options={{ title: `${t('Mushukcha uyi')} | Jajji English` }} />
          <Stack.Screen name="shop" options={{ title: `${t('Do‘kon')} | Jajji English` }} />
          <Stack.Screen name="alphabet" options={{ title: `${t('Ingliz alifbosi')} | Jajji English` }} />
          <Stack.Screen name="privacy" options={{ title: `${t('Maxfiylik siyosati')} | Jajji English` }} />
          <Stack.Screen name="parent" options={{ title: `${t('Ota-ona uchun')} | Jajji English` }} />
        </Stack>
        {tabs && !side && <View style={{ backgroundColor: theme.wash, borderTopWidth: 2, borderTopColor: theme.line, paddingTop: 6, paddingBottom: Math.max(6, insets.bottom), paddingHorizontal: 6 }}>
          <Menu side={false} />
        </View>}
      </View>
    </View>
  );
}

/** The app, with the sheets and news about the account over it. */
function Shell() {
  const { news, ready, naming } = useProgress();
  const sheets = useSheet();
  const covered = !!news || (ready && naming);
  useEffect(() => { if (ready) void SplashScreen.hideAsync().catch(() => {}); }, [ready]);
  return (
    <View style={{ flex: 1 }}>
      <View aria-hidden={covered || sheets.length > 0} importantForAccessibility={covered || sheets.length ? 'no-hide-descendants' : 'auto'} style={{ flex: 1 }}><App /></View>
      <Sheets sheets={sheets} covered={covered} />
      {ready && naming && <ProfileName />}
      <AccountNewsPage />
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
  return <ProgressProvider><StatusBar style="dark" />{(loaded || error) && <Shell />}</ProgressProvider>;
}
