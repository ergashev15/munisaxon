import { router } from 'expo-router';
import { useState } from 'react';
import { TextInput, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Button, Push } from '@/components/push';
import { Text } from '@/components/text';
import { t } from '@/i18n';
import type { Provider } from '@/state/cloud';
import { useProgress } from '@/state/progress';
import { theme } from '@/theme';

/** Younger learners need a grown-up before an account is opened. */
const ADULT_HELP_UNDER = 13;

function GoogleMark() {
  return (
    <Svg width={22} height={22} viewBox="0 0 48 48">
      <Path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <Path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <Path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <Path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </Svg>
  );
}

function AppleMark() {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24">
      <Path fill="#FFFFFF" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </Svg>
  );
}

const newSum = () => ({ a: 6 + Math.floor(Math.random() * 4), b: 12 + Math.floor(Math.random() * 7) });

/** The sign-in buttons with a question for a grown-up in front of them for children. `onStart` runs right before Google or Apple opens. */
export function SignIn({ age, onStart }: { age: number; onStart?: () => void }) {
  const { signIn, providers } = useProgress();
  /** The button that was pressed; the question for a grown-up leads on to it. */
  const [chosen, setChosen] = useState<Provider>('google');
  const [sum, setSum] = useState<{ a: number; b: number } | null>(null);
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function open(provider: Provider) {
    setError('');
    setBusy(true);
    onStart?.();
    try { await signIn(provider); } catch { setError(t('Kirib bo‘lmadi. Internetni tekshirib, qayta urinib ko‘r.')); }
    setBusy(false);
  }
  function answer() {
    if (!sum) return;
    if (Number(value) === sum.a * sum.b) { setSum(null); setValue(''); void open(chosen); return; }
    setError(t('Javob to‘g‘ri kelmadi. Kattalardan yordam so‘ra.'));
    setSum(newSum());
    setValue('');
  }

  function press(provider: Provider) {
    setChosen(provider);
    if (age < ADULT_HELP_UNDER) { setError(''); setSum(newSum()); } else void open(provider);
  }

  return (
    <View style={{ gap: 12 }}>
      {sum ? <>
        <Text style={{ fontSize: 18, lineHeight: 26, fontWeight: '800' }}>{t('Ota-onangni chaqir. Bu savolga kattalar javob beradi: {a} × {b} = ?', sum)}</Text>
        <TextInput value={value} onChangeText={(text) => setValue(text.replace(/\D/g, ''))} onSubmitEditing={answer} autoFocus keyboardType="number-pad" inputMode="numeric" maxLength={4}
          accessibilityLabel={t('Javob')} placeholder={t('Javob')} placeholderTextColor={theme.muted}
          style={{ fontFamily: 'Nunito', fontWeight: '800', fontSize: 22, color: theme.ink, backgroundColor: theme.card, minHeight: 58, borderWidth: 2, borderColor: theme.line, borderRadius: 18, paddingHorizontal: 18 }} />
        <Button label={t('Davom etish')} disabled={!value} onPress={answer} />
        <Button label={t('Bekor qilish')} look="quiet" onPress={() => { setSum(null); setError(''); setValue(''); }} />
      </> : providers.map((provider) => {
        const apple = provider === 'apple';
        const waiting = busy && chosen === provider;
        const label = apple
          ? waiting ? t('Apple ochilmoqda...') : t('Apple bilan kirish')
          : waiting ? t('Google ochilmoqda...') : t('Google bilan kirish');
        return (
          <Push key={provider} disabled={busy} onPress={() => press(provider)}
            face={apple ? '#000000' : theme.card} edge={apple ? '#4A4A4A' : theme.line} border={apple ? '#000000' : theme.line}
            style={{ minHeight: 56, flexDirection: 'row', gap: 12, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 }}>
            {apple ? <AppleMark /> : <GoogleMark />}
            <Text style={{ fontSize: 18, lineHeight: 24, fontWeight: '900', color: apple ? '#FFFFFF' : theme.ink }}>{label}</Text>
          </Push>
        );
      })}
      {!!error && <Text accessibilityRole="alert" style={{ fontSize: 16, lineHeight: 23, fontWeight: '800', color: theme.error }}>{error}</Text>}
    </View>
  );
}

/** The account part of the parents' page. */
export function AccountPanel() {
  const { account, age, syncState, signOut, deleteAccount } = useProgress();
  const [asking, setAsking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function run(action: () => Promise<void>, failed: string, after?: () => void) {
    setBusy(true);
    setError('');
    try { await action(); setAsking(false); after?.(); } catch { setError(failed); }
    setBusy(false);
  }

  if (!account) {
    return <View style={{ gap: 12 }}>
      <Text style={{ fontSize: 16, lineHeight: 23, color: theme.muted }}>{t('Natijalar hisobda saqlanadi va boshqa telefonda ham davom etadi. Kirish ixtiyoriy.')}</Text>
      <SignIn age={age ?? 0} />
    </View>;
  }
  return (
    <View style={{ gap: 12 }}>
      <View>
        {account.name && <Text style={{ fontSize: 18, lineHeight: 25, fontWeight: '900' }}>{account.name}</Text>}
        {account.email && <Text selectable style={{ fontSize: 16, lineHeight: 23 }}>{account.email}</Text>}
        <Text accessibilityLiveRegion="polite" style={{ fontSize: 16, lineHeight: 23, color: theme.muted }}>
          {syncState === 'error' ? t('Hisobga saqlab bo‘lmadi. Natijalar shu qurilmada turibdi, internet bo‘lganda saqlanadi.')
            : syncState === 'idle' ? t('Natijalar hisobda saqlangan.') : t('Saqlanmoqda...')}
        </Text>
      </View>
      {asking ? <>
        <Text accessibilityRole="alert" style={{ fontSize: 17, lineHeight: 25, fontWeight: '800' }}>{t('Hisob va undagi natijalar serverdan butunlay o‘chadi. Shu qurilmadagi natijalar qoladi.')}</Text>
        <Button label={t('Ha, hisobni o‘chirish')} look="error" disabled={busy} onPress={() => { void run(deleteAccount, t('Hisobni o‘chirib bo‘lmadi. Internetni tekshirib, qayta urinib ko‘ring.')); }} />
        <Button label={t('Bekor qilish')} look="quiet" disabled={busy} onPress={() => setAsking(false)} />
      </> : <>
        <Button label={t('Hisobdan chiqish')} look="quiet" disabled={busy}
          onPress={() => { void run(signOut, t('Chiqishdan oldin natijalarni saqlab bo‘lmadi. Internetni tekshirib, qayta urinib ko‘ring.'), () => router.replace('/')); }} />
        <Push border={theme.line} disabled={busy} onPress={() => { setError(''); setAsking(true); }} style={{ minHeight: 48, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 16, fontWeight: '900', color: theme.error }}>{t('Hisobni o‘chirish')}</Text>
        </Push>
      </>}
      {!!error && <Text accessibilityRole="alert" style={{ fontSize: 16, lineHeight: 23, fontWeight: '800', color: theme.error }}>{error}</Text>}
    </View>
  );
}
