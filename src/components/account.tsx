import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, ScrollView, TextInput, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { Icon } from '@/components/icon';
import { Mascot } from '@/components/mascot';
import { Button, Push } from '@/components/push';
import { useTyping } from '@/components/screen';
import { Text } from '@/components/text';
import { t } from '@/i18n';
import type { Provider } from '@/state/cloud';
import { useProgress } from '@/state/progress';
import { theme, ui } from '@/theme';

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

/** The sign-in buttons with a question for a grown-up in front of them. `onStart` runs right before Google or Apple opens. */
export function SignIn({ onStart }: { onStart?: () => void }) {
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
    setError('');
    setSum(newSum());
  }

  return (
    <View style={{ gap: 12 }}>
      {sum ? <>
        <Text style={{ fontSize: 18, lineHeight: 26, fontWeight: '800' }}>{t('Ota-onangni chaqir. Bu savolga kattalar javob beradi: {a} × {b} = ?', sum)}</Text>
        <Text style={{ fontSize: 16, lineHeight: 23, color: theme.muted }}>{t('Ota-ona o‘z hisobi bilan kiradi va pochtasiga kelgan xatda ruxsat beradi.')}</Text>
        {!!error && <Text accessibilityRole="alert" style={{ fontSize: 16, lineHeight: 23, fontWeight: '800', color: theme.error }}>{error}</Text>}
        {/* Side by side, so that a phone's keyboard never leaves the field without its button. */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <TextInput value={value} onChangeText={(text) => setValue(text.replace(/\D/g, ''))} onSubmitEditing={answer} autoFocus keyboardType="number-pad" inputMode="numeric" maxLength={4}
          accessibilityLabel={t('Javob')} placeholder={t('Javob')} placeholderTextColor={theme.muted}
          style={{ fontFamily: 'Nunito', fontWeight: '800', fontSize: 22, color: theme.ink, backgroundColor: theme.card, width: 92, minHeight: 58, borderWidth: 2, borderColor: theme.line, borderRadius: 18, paddingHorizontal: 12 }} />
        <View style={{ flex: 1 }}><Button label={t('Davom etish')} disabled={!value} onPress={answer} /></View>
        </View>
        <Button label={t('Bekor qilish')} look="quiet" onPress={() => { setSum(null); setError(''); setValue(''); }} />
      </> : <>
        {providers.map((provider) => {
        const apple = provider === 'apple';
        const waiting = busy && chosen === provider;
        const label = apple
          ? waiting ? t('Apple ochilmoqda...') : t('Apple bilan kirish')
          : waiting ? t('Google ochilmoqda...') : t('Google bilan kirish');
        return (
          <Push key={provider} disabled={busy} onPress={() => press(provider)}
            face={apple ? '#000000' : theme.card} border={apple ? '#000000' : theme.line}
            style={{ minHeight: 48, flexDirection: 'row', gap: 10, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 14, paddingVertical: 10 }}>
            {apple ? <AppleMark /> : <GoogleMark />}
            <Text style={{ flexShrink: 1, minWidth: 0, fontSize: 17, lineHeight: 23, fontWeight: '800', textAlign: 'center', color: apple ? '#FFFFFF' : theme.ink }}>{label}</Text>
          </Push>
        );
        })}
      </>}
      {!sum && !!error && <Text accessibilityRole="alert" style={{ fontSize: 16, lineHeight: 23, fontWeight: '800', color: theme.error }}>{error}</Text>}
    </View>
  );
}

/** Asked once, after the first finished lesson: by then there is something worth saving. */
export function SaveOffer({ onDone }: { onDone: () => void }) {
  const { account } = useProgress();
  const insets = useSafeAreaInsets();
  const typing = useTyping();
  // eslint-disable-next-line react-hooks/exhaustive-deps -- only signing in moves on
  useEffect(() => { if (account) onDone(); }, [!!account]);
  return (
    <KeyboardAvoidingView behavior={process.env.EXPO_OS === 'web' ? undefined : 'padding'} style={{ flex: 1, backgroundColor: theme.ground, paddingTop: insets.top }}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', width: '100%', maxWidth: 480, alignSelf: 'center', gap: typing ? 12 : 20, padding: 20, paddingBottom: Math.max(insets.bottom, 20) }}>
        {!typing && <View style={{ alignItems: 'center' }}><Mascot size={170} happy /></View>}
        <Text accessibilityRole="header" style={{ fontSize: 28, lineHeight: 36, fontWeight: '900' }}>{t('Natijalaringni saqlaymizmi?')}</Text>
        <Text style={{ fontSize: 16, lineHeight: 24, color: theme.muted }}>{t('Boshqa telefonda ham davom etasan.')}</Text>
        <SignIn />
        <Button label={t('Hisobsiz davom etish')} onPress={onDone} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

/** The first letter of the name in a circle, or an empty figure for a guest. */
function Avatar({ size }: { size: number }) {
  const { account } = useProgress();
  const letter = (account?.name ?? account?.email ?? '').trim().charAt(0).toUpperCase();
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, alignItems: 'center', justifyContent: 'center', backgroundColor: account ? theme.brand : theme.brandSoft }}>
      {letter ? <Text maxFontSizeMultiplier={1} style={{ fontSize: size * 0.46, lineHeight: size * 0.62, fontWeight: '900', color: theme.card }}>{letter}</Text>
        : <Icon name="person" size={size * 0.56} color={theme.brand} />}
    </View>
  );
}

/** Says at a glance whether somebody is signed in, and opens the settings, where the account is. */
export function AccountRow() {
  const { account } = useProgress();
  const title = account ? t('Hisobga kirilgan') : t('Hisobga kirilmagan');
  const detail = account?.email ?? account?.name;
  return (
    <Push onPress={() => router.push('/settings')} accessibilityRole="link" accessibilityLabel={[title, detail].filter(Boolean).join(', ')} border={theme.line} radius={18}
      style={{ minHeight: 64, flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12 }}>
      <View>
        <Avatar size={38} />
        {account && <View style={{ position: 'absolute', right: -4, bottom: -3, width: 23, height: 23, borderRadius: 12, borderWidth: 2, borderColor: theme.card, backgroundColor: theme.success, alignItems: 'center', justifyContent: 'center' }}><Icon name="check" size={12} color={theme.card} /></View>}
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={{ fontSize: 16, lineHeight: 22, fontWeight: '800', color: theme.ink }}>{title}</Text>
        {detail && <Text numberOfLines={1} style={{ fontSize: 14, lineHeight: 19, color: theme.muted }}>{detail}</Text>}
      </View>
      {account ? <Icon name="chevron" size={19} color={theme.muted} />
        : <View style={{ backgroundColor: theme.action, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 7 }}><Text style={{ fontSize: 15, lineHeight: 21, fontWeight: '800' }}>{t('Kirish')}</Text></View>}
    </Push>
  );
}

/** A small persistent reminder on the main screens, until an account is connected. */
export function SignInNotice() {
  const { account, canSignIn } = useProgress();
  if (account || !canSignIn) return null;
  return <Push onPress={() => router.push('/account')} accessibilityRole="link" accessibilityLabel={t('Natijalarni saqlash uchun kir.')} radius={12} face={theme.actionSoft}
    style={{ minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, paddingVertical: 8 }}>
    <Icon name="person" size={20} color={theme.brand} />
    <Text style={{ flex: 1, minWidth: 0, ...ui.type.label, fontWeight: '700' }}>{t('Natijalarni saqlash uchun kir.')}</Text>
    <Text style={{ ...ui.type.label, fontWeight: '900', color: theme.brand }}>{t('Kirish')}</Text>
  </Push>;
}

const card = { backgroundColor: theme.card, borderRadius: 18, borderWidth: 2, borderColor: theme.line, overflow: 'hidden' } as const;

/** The whole account in one card: who is signed in, the name, leaving and deleting. */
export function AccountPanel() {
  const { account, providers, syncState, consent, askParent, signOut, deleteAccount, editName } = useProgress();
  const [asking, setAsking] = useState<'out' | 'delete' | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [letter, setLetter] = useState('');

  async function askAgain() {
    setBusy(true);
    setLetter('');
    try {
      const state = await askParent();
      if (state !== 'confirmed') setLetter(state === 'no-email' ? t('Bu hisobda pochta manzili yo‘q.') : t('Xat yuborilgan. Spam papkasini ham tekshir.'));
    } catch { setLetter(t('Xat yuborilmadi. Birozdan keyin qayta urinib ko‘r.')); }
    setBusy(false);
  }

  async function run(action: () => Promise<void>, failed: string) {
    setBusy(true);
    setError('');
    try { await action(); setAsking(null); router.replace('/'); } catch { setError(failed); }
    setBusy(false);
  }
  const ask = (what: 'out' | 'delete' | null) => { setError(''); setAsking(what); };

  if (!account) {
    return <View style={[card, { padding: 14, gap: 14 }]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Avatar size={46} />
        <Text style={{ flex: 1, fontSize: 18, lineHeight: 25, fontWeight: '800' }}>{t('Hisobga kirilmagan')}</Text>
      </View>
      {providers.length > 0 ? <SignIn /> : <Text style={{ fontSize: 16, lineHeight: 23, fontWeight: '800' }}>{t('Kirish uchun internet kerak.')}</Text>}
    </View>;
  }
  const failed = syncState === 'error';
  /** The same row as in the groups under it in the settings. */
  const action = (icon: 'exit' | 'trash' | 'repeat', label: string, onPress: () => void, danger = false) => (
    <Push radius={0} disabled={busy} onPress={onPress} style={{ minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, paddingVertical: 8 }}>
      <Icon name={icon} size={24} color={danger ? theme.error : theme.brand} />
      <Text style={{ flex: 1, minWidth: 0, ...ui.type.body, fontWeight: '700', color: danger ? theme.error : theme.ink }}>{label}</Text>
    </Push>
  );
  return (
    <View style={card}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 }}>
        <Avatar size={46} />
        <View style={{ flex: 1, minWidth: 0 }}>
          {account.name && <Text style={{ fontSize: 18, lineHeight: 25, fontWeight: '900' }}>{account.name}</Text>}
          {account.email && <Text selectable style={{ fontSize: 15, lineHeight: 21, color: theme.muted }}>{account.email}</Text>}
          {syncState !== 'idle' && <Text accessibilityLiveRegion="polite" style={{ fontSize: 15, lineHeight: 21, fontWeight: '800', color: failed ? theme.error : theme.muted }}>
            {failed ? t('Hisobga saqlab bo‘lmadi. Internetni tekshir.') : t('Saqlanmoqda...')}
          </Text>}
        </View>
        {consent === 'given' && <Push radius={24} face="transparent" onPress={editName} accessibilityLabel={account.name ? t('Ismni o‘zgartirish') : t('Ism yoki taxallus')} style={{ width: 48, height: 48, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="edit" size={22} color={theme.brand} />
        </Push>}
      </View>
      {asking ? <View style={{ borderTopWidth: 1, borderColor: theme.line, padding: 14, gap: 12 }}>
        <Text accessibilityRole="header" style={{ fontSize: 19, lineHeight: 26, fontWeight: '900' }}>{asking === 'out' ? t('Hisobdan chiqasanmi?') : t('Hisob butunlay o‘chirilsinmi?')}</Text>
        <Text accessibilityRole="alert" style={{ fontSize: 16, lineHeight: 24 }}>{asking === 'out'
          ? consent === 'given' ? t('Natijalaring hisobda qoladi.') : t('Natijalaring shu qurilmada qoladi.')
          : t('Hisobdagi natijalar ham o‘chadi.')}</Text>
        {!!error && <Text accessibilityRole="alert" style={{ fontSize: 16, lineHeight: 23, fontWeight: '800', color: theme.error }}>{error}</Text>}
        {asking === 'out'
          ? <Button label={busy ? t('Chiqilmoqda...') : t('Ha, chiqish')} disabled={busy} onPress={() => { void run(signOut, t('Chiqishdan oldin natijalarni saqlab bo‘lmadi. Internetni tekshirib, qayta urinib ko‘ring.')); }} />
          : <Button label={busy ? t('O‘chirilmoqda...') : t('Ha, hisobni o‘chirish')} look="error" disabled={busy} onPress={() => { void run(deleteAccount, t('Hisobni o‘chirib bo‘lmadi. Internetni tekshirib, qayta urinib ko‘ring.')); }} />}
        <Button label={t('Bekor qilish')} look="quiet" disabled={busy} onPress={() => ask(null)} />
      </View> : <>
        <View style={{ height: 1, backgroundColor: theme.line }} />
        {consent !== 'given' && consent !== 'checking' && <>
          <View accessibilityLiveRegion="polite" style={{ backgroundColor: theme.actionSoft, paddingHorizontal: 16, paddingVertical: 12 }}>
            <Text style={{ ...ui.type.body, fontWeight: '800' }}>{t('Ota-ona ruxsati kutilmoqda')}</Text>
            {!!letter && <Text style={{ fontSize: 15, lineHeight: 21 }}>{letter}</Text>}
          </View>
          {action('repeat', t('Xatni qayta yuborish'), () => { void askAgain(); })}
          <View style={{ height: 1, marginLeft: 54, backgroundColor: theme.line }} />
        </>}
        {action('exit', t('Hisobdan chiqish'), () => ask('out'))}
        <View style={{ height: 1, marginLeft: 54, backgroundColor: theme.line }} />
        {action('trash', t('Hisobni o‘chirish'), () => ask('delete'), true)}
      </>}
    </View>
  );
}

/** Covers the screen after signing in, signing out or deleting the account, so that nobody has to guess what happened. */
export function AccountNewsPage() {
  const { news, closeNews, account, syncState, consent, stats, age } = useProgress();
  const insets = useSafeAreaInsets();
  const typing = useTyping();
  if (!news) return null;
  const { kind, email } = news;
  const loading = kind === 'in' && (syncState === 'loading' || consent === 'checking');
  /** The results are saved only after the parent has answered the letter. */
  const asking = kind === 'in' && !loading && consent !== 'given';
  const title = asking ? t('Ota-onang ruxsati kerak') : kind === 'in' ? t('Hisobga kirding!') : kind === 'out' ? t('Hisobdan chiqding') : t('Hisob o‘chirildi');
  return (
    <Animated.View entering={FadeIn.duration(180)} accessibilityViewIsModal style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 10, backgroundColor: theme.ground }}>
    <KeyboardAvoidingView behavior={process.env.EXPO_OS === 'web' ? undefined : 'padding'} style={{ flex: 1, paddingTop: insets.top }}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', width: '100%', maxWidth: 480, alignSelf: 'center', gap: 18, padding: 20, paddingBottom: Math.max(insets.bottom, 20) }}>
        {!typing && <View style={{ alignItems: 'center' }}><Mascot size={150} happy={kind === 'in'} /></View>}
        <View accessibilityLiveRegion="polite" style={{ gap: 8 }}>
          <Text accessibilityRole="header" style={{ fontSize: 28, lineHeight: 36, fontWeight: '900', textAlign: 'center' }}>{title}</Text>
          {email && <Text style={{ fontSize: 17, lineHeight: 24, fontWeight: '800', textAlign: 'center', color: theme.brand }}>{account?.email ?? email}</Text>}
        </View>
        {asking && <Text style={{ fontSize: 17, lineHeight: 25, textAlign: 'center' }}>{consent === 'asking'
          ? t('Shu manzilga xat yubordik. Ota-onang undagi tugmani bossa, natijalaring saqlanadi.')
          : t('Xat yuborilmadi. «Sozlamalar»da qayta yuborsa bo‘ladi.')}</Text>}
        {kind === 'in' && !asking && (loading || stats.xp > 0) && <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, minHeight: 30 }}>
          {!loading && <Icon name="star" size={26} />}
          <Text style={{ fontSize: 18, lineHeight: 25, fontWeight: '900' }}>{loading ? t('Natijalaring yuklanmoqda...') : `${stats.xp} XP`}</Text>
        </View>}
        {kind === 'out' ? <>
          <SignIn />
          <Button label={t('Hisobsiz davom etish')} look="quiet" onPress={closeNews} />
        </> : <Button label={age === null || kind === 'in' ? t('Davom etish') : t('Darslarga qaytish')} disabled={loading} onPress={closeNews} />}
      </ScrollView>
    </KeyboardAvoidingView>
    </Animated.View>
  );
}
