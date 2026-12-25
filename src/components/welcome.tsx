import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ScrollView, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { GoogleSignIn } from '@/components/account';
import { Mascot } from '@/components/mascot';
import { Reveal } from '@/components/player/parts';
import { Button, Push } from '@/components/push';
import { Text } from '@/components/text';
import { ageInfo, ages, groupForAge } from '@/data/ages';
import { t, type Language } from '@/i18n';
import { useProgress } from '@/state/progress';
import { theme } from '@/theme';

const languages: { id: Language; name: string; detail: string }[] = [
  { id: 'uz', name: 'O‘zbekcha', detail: 'O‘zbek tilidan ingliz tiliga' },
  { id: 'ru', name: 'Русский', detail: 'С русского на английский' },
];

export function LanguageChoice({ value, onPick }: { value: Language | null; onPick: (language: Language) => void }) {
  return (
    <View style={{ gap: 12 }}>
      {languages.map(({ id, name, detail }) => (
        <Push key={id} onPress={() => onPick(id)} accessibilityState={{ selected: value === id }} border={value === id ? theme.actionEdge : theme.line}
          face={value === id ? theme.actionSoft : theme.card} edge={value === id ? theme.actionEdge : theme.line}
          style={{ minHeight: 70, paddingHorizontal: 20, justifyContent: 'center' }}>
          <Text style={{ fontSize: 21, lineHeight: 28, fontWeight: '900' }}>{name}</Text>
          <Text style={{ fontSize: 15, lineHeight: 21, color: theme.muted }}>{detail}</Text>
        </Push>
      ))}
    </View>
  );
}

export function AgeChoice({ value, onPick }: { value: number | null; onPick: (age: number) => void }) {
  return (
    <View style={{ gap: 10 }}>
      {[ages.slice(0, 5), ages.slice(5)].map((row) => (
        <View key={row[0]} style={{ flexDirection: 'row', gap: 10 }}>
          {row.map((age) => {
            const active = value === age;
            return (
              <Push key={age} onPress={() => onPick(age)} outer={{ flex: 1 }} accessibilityLabel={t('{n} yosh', { n: age })} accessibilityState={{ selected: active }}
                face={active ? theme.action : theme.card} edge={active ? theme.actionEdge : theme.line} border={active ? theme.actionEdge : theme.line}
                style={{ minHeight: 58, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: 23, lineHeight: 30, fontWeight: '900' }}>{age}</Text>
              </Push>
            );
          })}
        </View>
      ))}
    </View>
  );
}

export function AgeSummary({ age }: { age: number }) {
  const info = ageInfo[groupForAge(age)];
  return (
    <View style={{ gap: 6 }}>
      <Text style={{ fontSize: 20, lineHeight: 27, fontWeight: '900' }}>{t(info.title)}</Text>
      <Text style={{ fontSize: 16, lineHeight: 24, color: theme.muted }}>{t(info.detail)}</Text>
      <Text style={{ fontSize: 16, lineHeight: 24, fontWeight: '800', color: theme.brand }}>{info.samples.map((sample) => t(sample)).join(', ')}</Text>
    </View>
  );
}

/** First run: pick the language you already speak, then your age, then an account if you want one. */
export function Welcome() {
  const { language, setLanguage, setAge, canSignIn, account } = useProgress();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const [picked, setPicked] = useState<number | null>(null);
  const [asked, setAsked] = useState(language !== null);
  const [saving, setSaving] = useState(false);
  const wide = width >= 900;
  const mascot = wide ? 340 : height < 720 ? 130 : height < 850 ? 190 : 240;

  return (
    <View style={{ flex: 1, flexDirection: wide ? 'row' : 'column', backgroundColor: theme.ground }}>
      <StatusBar style="light" />
      <View style={{ width: wide ? '44%' : '100%', backgroundColor: theme.brand, overflow: 'hidden', alignItems: 'center', justifyContent: 'flex-end', paddingTop: insets.top + 16, gap: wide ? 34 : 14 }}>
        <Text style={{ color: theme.action, fontSize: wide ? 56 : 38, lineHeight: wide ? 68 : 48, fontWeight: '900', letterSpacing: -0.8 }}>Jajji English</Text>
        {/* The page itself rises as a hill and the kitten sits on it. */}
        <View style={{ width: '100%', height: mascot * 1.12, alignItems: 'center', justifyContent: 'flex-end' }}>
          <View style={{ position: 'absolute', left: 0, right: 0, bottom: -1, height: mascot * 0.42 }}>
            <Svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" accessible={false}><Path d="M0 100V62Q50 -34 100 62V100Z" fill={theme.ground} /></Svg>
          </View>
          <View style={{ marginBottom: mascot * 0.02 }}><Mascot size={mascot} /></View>
        </View>
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1, justifyContent: wide ? 'center' : 'flex-start', padding: 20, paddingTop: 24, paddingBottom: Math.max(insets.bottom, 20), gap: 20, width: '100%', maxWidth: 520, alignSelf: 'center' }}>
        {!asked ? <>
          <Text accessibilityRole="header" style={{ fontSize: 27, lineHeight: 35, fontWeight: '900' }}>Qaysi tilda tushuntiraylik?{'\n'}На каком языке объяснять?</Text>
          <LanguageChoice value={language} onPick={(id) => { setLanguage(id); setAsked(true); }} />
        </> : saving && picked !== null ? <>
          <Text accessibilityRole="header" style={{ fontSize: 28, lineHeight: 36, fontWeight: '900' }}>{t('Natijalaringni saqlaymizmi?')}</Text>
          <Text style={{ fontSize: 16, lineHeight: 24, color: theme.muted }}>{t('Google bilan kirsang, natijalaring boshqa telefonda ham davom etadi. Hisobsiz ham hamma dars ochiq.')}</Text>
          {/* The age is kept first: on the web the page leaves for Google and starts again. */}
          <GoogleSignIn age={picked} onStart={() => setAge(picked)} />
          <Button label={t('Hisobsiz davom etish')} onPress={() => setAge(picked)} />
        </> : <>
          <Text accessibilityRole="header" style={{ fontSize: 28, lineHeight: 36, fontWeight: '900' }}>{t('Yoshing nechada?')}</Text>
          <AgeChoice value={picked} onPick={setPicked} />
          {picked === null
            ? <Text style={{ fontSize: 16, lineHeight: 24, color: theme.muted }}>{t('Darslar yoshingga qarab tanlanadi.')}</Text>
            : <Reveal key={groupForAge(picked)}><AgeSummary age={picked} /></Reveal>}
          <View style={{ gap: 10 }}>
            <Button label={t('Boshlash')} disabled={picked === null} onPress={() => { if (picked === null) return; if (canSignIn && !account) setSaving(true); else setAge(picked); }} />
            <Button label={language === 'ru' ? 'Сменить язык' : 'Tilni almashtirish'} look="quiet" onPress={() => setAsked(false)} />
          </View>
        </>}
      </ScrollView>
    </View>
  );
}
