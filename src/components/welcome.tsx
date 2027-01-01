import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { SignIn } from '@/components/account';
import { Icon } from '@/components/icon';
import { Kitten } from '@/components/kitten';
import { Placement } from '@/components/placement';
import { Button, Push } from '@/components/push';
import { useTyping } from '@/components/screen';
import { Text } from '@/components/text';
import { Tour, tour } from '@/components/tour';
import { firstNode } from '@/data/curriculum';
import { t, type Language } from '@/i18n';
import { useProgress } from '@/state/progress';
import { theme } from '@/theme';

export const languages: { id: Language; name: string; detail: string }[] = [
  { id: 'uz', name: 'O‘zbekcha', detail: 'O‘zbek tilidan ingliz tiliga' },
  { id: 'ru', name: 'Русский', detail: 'С русского на английский' },
];

export function LanguageChoice({ value, onPick }: { value: Language | null; onPick: (language: Language) => void }) {
  return (
    <View style={{ gap: 12 }}>
      {languages.map(({ id, name, detail }) => (
        <Push key={id} onPress={() => onPick(id)} accessibilityState={{ selected: value === id }} border={value === id ? theme.actionEdge : theme.line}
          face={value === id ? theme.actionSoft : theme.card}
          style={{ minHeight: 70, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingVertical: 10 }}>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={{ fontSize: 21, lineHeight: 28, fontWeight: '900' }}>{name}</Text>
            <Text style={{ fontSize: 15, lineHeight: 21, color: theme.muted }}>{detail}</Text>
          </View>
          {value === id && <Icon name="check" size={22} color={theme.success} />}
        </Push>
      ))}
    </View>
  );
}

/** First run: pick the language you already speak, then say whether you know some English. An account is offered after the first lesson; here only a learner who has one signs in. */
export function Welcome() {
  const { language, setLanguage, setStart, providers, account, syncState } = useProgress();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const [checking, setChecking] = useState(false);
  const [asked, setAsked] = useState(language !== null);
  /** The page of the introduction; it is shown once, after the language is picked. */
  const [page, setPage] = useState(language === null ? 0 : tour.length);
  const [entering, setEntering] = useState(false);
  const typing = useTyping();
  const wide = width >= 900;
  // The kitten makes room for the keyboard.
  const mascot = wide ? 340 : asked && !account && (page === tour.length - 1 || (page < tour.length && height < 640)) ? 84 : typing ? 64 : height < 720 ? 130 : height < 850 ? 190 : 240;
  const touring = asked && !account && page < tour.length;
  const house = Math.min(300, Math.max(120, (height - insets.top - insets.bottom - 470) / 1.25));
  if (checking) return <Placement checking onBack={() => setChecking(false)} />;

  return (
    <KeyboardAvoidingView behavior={process.env.EXPO_OS === 'web' ? undefined : 'padding'} style={{ flex: 1, flexDirection: wide ? 'row' : 'column', backgroundColor: theme.ground }}>
      <StatusBar style="light" />
      <View style={{ width: wide ? '44%' : '100%', backgroundColor: theme.brand, overflow: 'hidden', alignItems: 'center', justifyContent: 'flex-end', paddingTop: insets.top + 16, gap: wide ? 34 : 14 }}>
        <Text style={{ color: theme.action, fontSize: wide ? 56 : 38, lineHeight: wide ? 68 : 48, fontWeight: '900', letterSpacing: -0.8 }}>Jajji English</Text>
        {/* The page itself rises as a hill and the kitten sits on it. */}
        <View style={{ width: '100%', height: mascot * 1.12, alignItems: 'center', justifyContent: 'flex-end' }}>
          <View style={{ position: 'absolute', left: 0, right: 0, bottom: -1, height: mascot * 0.42 }}>
            <Svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" accessible={false}><Path d="M0 100V62Q50 -34 100 62V100Z" fill={theme.ground} /></Svg>
          </View>
          <View style={{ marginBottom: mascot * 0.02 }}><Kitten mood={touring ? tour[page].mood : 'welcome'} height={mascot * 0.9} /></View>
        </View>
      </View>
      <ScrollView keyboardShouldPersistTaps="handled" style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1, justifyContent: wide ? 'center' : 'flex-start', padding: 20, paddingTop: 24, paddingBottom: Math.max(insets.bottom, 20), gap: 20, width: '100%', maxWidth: 520, alignSelf: 'center' }}>
        {!asked ? <>
          <Text accessibilityRole="header" style={{ fontSize: 27, lineHeight: 35, fontWeight: '900' }}>Qaysi tilda tushuntiraylik?{'\n'}На каком языке объяснять?</Text>
          <LanguageChoice value={language} onPick={(id) => { setLanguage(id); setAsked(true); }} />
        </> : touring ? <Tour page={page} house={wide ? 300 : house} onPage={setPage} onDone={() => setPage(tour.length)} /> : account && syncState === 'loading' ? (
          <Text accessibilityLiveRegion="polite" style={{ fontSize: 22, lineHeight: 30, fontWeight: '900', textAlign: 'center' }}>{t('Natijalaring yuklanmoqda...')}</Text>
        ) : entering && !account ? <>
          <Text accessibilityRole="header" style={{ fontSize: 28, lineHeight: 36, fontWeight: '900' }}>{t('Hisobga kirish')}</Text>
          <SignIn />
          <Button label={t('Orqaga')} look="quiet" onPress={() => setEntering(false)} />
        </> : <>
          <Text accessibilityRole="header" style={{ fontSize: 28, lineHeight: 36, fontWeight: '900' }}>{t('Ingliz tilini bilasanmi?')}</Text>
          <View style={{ gap: 12 }}>
            <Push onPress={() => setStart(firstNode(0))} border={theme.line} style={{ minHeight: 64, justifyContent: 'center', paddingHorizontal: 20, paddingVertical: 12 }}>
              <Text style={{ fontSize: 20, lineHeight: 27, fontWeight: '900' }}>{t('Hali bilmayman')}</Text>
            </Push>
            <Push onPress={() => setChecking(true)} border={theme.line} style={{ minHeight: 64, justifyContent: 'center', paddingHorizontal: 20, paddingVertical: 12 }}>
              <Text style={{ fontSize: 20, lineHeight: 27, fontWeight: '900' }}>{t('Biroz bilaman')}</Text>
              <Text style={{ fontSize: 15, lineHeight: 21, color: theme.muted }}>{t('20 ta savolgacha')}</Text>
            </Push>
          </View>
          <View style={{ gap: 10 }}>
            {providers.length > 0 && !account && <Button label={t('Hisobim bor')} look="quiet" onPress={() => setEntering(true)} />}
            <Button label={language === 'ru' ? 'Сменить язык' : 'Tilni almashtirish'} look="quiet" onPress={() => setAsked(false)} />
          </View>
        </>}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
