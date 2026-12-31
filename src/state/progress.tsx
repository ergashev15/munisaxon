import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { AppState } from 'react-native';
import { createContext, useContext, useEffect, useRef, useState, type PropsWithChildren } from 'react';
import { stageOf, styleOfStage } from '@/data/curriculum';
import { dailyGoal, type Style } from '@/data/styles';
import { readSnapshot } from '@/data/move';
import { foodPrice, goods, isCaredFor, isWall, starsLeft, withCare, withFood, type CareId } from '@/data/cat-home';
import { finishSession } from '@/data/finish';
import { emptySnapshot, initialStats, mergeSnapshots, type Progress, type Snapshot, type Start, type Stats } from '@/data/merge';
import { pass } from '@/data/pass';
import type { Session } from '@/data/session';
import type { Earned } from '@/data/stars';
import { applyLanguage, type Language } from '@/i18n';
import { accountName, isDisplayName, normalizeDisplayName } from '@/state/account-name';
import { loadConsent, sendConsentLetter, type Consent, type LetterState } from '@/state/consent';
import { allowReminders, planReminders } from '@/state/reminders';
import { cloud, deleteCloudAccount, finishWebSignIn, loadProviders, loadSnapshot, openProvider, saveSnapshot, type Provider, type User } from '@/state/cloud';

export { currentStreak, newToday, xpToday } from '@/data/finish';
export type { Stats } from '@/data/merge';
export type Account = { name: string | null; email: string | null; /** The owner of the app: everything is open, and there is a page with all accounts. */ admin: boolean };
/** What has just happened to the account; shown over the whole screen until the learner goes on. */
export type AccountNews = { kind: 'in' | 'out' | 'deleted'; email: string | null };
/** `loading` until the saved session has been checked and its results have arrived. */
export type SyncState = 'loading' | 'idle' | 'syncing' | 'error';
type ProgressContextValue = {
  progress: Progress;
  stats: Stats;
  ready: boolean;
  /** The stage of the path the learner is in, from 0, and the style of its lessons. */
  stage: number;
  style: Style;
  sounds: boolean;
  /** The language translations and explanations are shown in; `null` until it is picked. */
  language: Language | null;
  setLanguage: (language: Language) => void;
  /** Where each path starts for this learner; empty until the level is known. */
  start: string | undefined;
  setStart: (nodeId: string) => void;
  setSounds: (on: boolean) => void;
  /** Whether the kitten may remind the learner once a day; `null` until it has been asked. */
  reminders: boolean | null;
  setReminders: (on: boolean, openSettings?: boolean) => Promise<void>;
  /** Stores a finished session and returns the stars it earned. */
  completeSession: (session: Session, missed: string[]) => Earned;
  /** Marks one care of today as done. */
  careForCat: (id: CareId) => void;
  /** Pays for one thing to eat. False when the stars are not enough. */
  feedCat: (key: string) => boolean;
  /** Buys something for the kitten's room. False when it is there already or the stars are not enough. */
  buyForCat: (key: string) => boolean;
  /** Paints the kitten's room in a colour that is there already. */
  paintRoom: (key: string) => void;
  /** Puts a thing of a room away, or back in its place. */
  moveThing: (place: string) => void;
  /** Remembers where a thing, or the kitten, was dragged to; without a spot it goes back to its own place. */
  dragThing: (place: string, spot?: [number, number]) => void;
  /** The ways to sign in that work right now; empty while the server cannot be reached. */
  providers: Provider[];
  /** False when there is neither a way to sign in nor an open account; the account parts are then hidden. */
  canSignIn: boolean;
  account: Account | null;
  /** The nickname page: offered once after signing in, and opened from the account page to change the name. */
  naming: boolean;
  editName: () => void;
  /** Closes the nickname page without a name; it is not offered again on this device. */
  skipName: () => void;
  saveName: (name: string) => Promise<void>;
  news: AccountNews | null;
  closeNews: () => void;
  /** True until the learner has been asked once, after a lesson, whether to save the results in an account. */
  offerAccount: boolean;
  accountOffered: () => void;
  syncState: SyncState;
  /** The parent's permission for this account, `checking` until the server has answered. Nothing about the learner leaves the device without it. */
  consent: Consent | 'checking';
  /** Sends the parent the letter again. */
  askParent: () => Promise<LetterState>;
  signIn: (provider: Provider) => Promise<void>;
  /** Saves first, then clears this device. Throws when the results could not be saved. Without the parent's permission the results stay here. */
  signOut: () => Promise<void>;
  /** Deletes the account and its saved copy; the results stay on this device. */
  deleteAccount: () => Promise<void>;
};

const STORAGE_KEY = 'jajji-english-progress-v1';
const STATS_KEY = 'jajji-english-stats-v1';
/** Only read: older versions asked for the age. */
const AGE_KEY = 'jajji-english-age-v2';
const LANGUAGE_KEY = 'jajji-english-language-v1';
/** What this device and the account had in common after the last sync, and whose account it was. */
const SYNC_KEY = 'jajji-english-sync-v1';
/** Saves whose answer has not arrived yet, with the results this device had at that moment. */
const SENT_KEY = 'jajji-english-sent-v1';
/** Coming back to the app asks the server again only after this long, unless the last try failed. */
const FRESH_MS = 60_000;
/** The first new try after a failed sync, and the longest wait between tries. */
const RETRY_MS = 10_000;
const RETRY_MAX_MS = 300_000;
const START_KEY = 'jajji-english-start-v1';
const OFFER_KEY = 'jajji-english-offer-v1';
/** The account that has already been asked for a nickname here. */
const NAMED_KEY = 'jajji-english-named-v1';
/** The account a parent has given permission for, so that it also counts without internet. */
const CONSENT_KEY = 'jajji-english-consent-v1';
const SOUNDS_KEY = 'jajji-english-sounds-v1';
const REMINDERS_KEY = 'jajji-english-reminders-v1';
type Sent = { owner: string; saves: { mark: string; data: Snapshot }[] };
/** Kept outside the component: on the web, cleaning the address before the lessons are open mounts the whole app again. */
let openNews: AccountNews | null = null;
const ProgressContext = createContext<ProgressContextValue | null>(null);

function parse(saved: string | null): Record<string, unknown> | null {
  if (!saved) return null;
  try {
    const value: unknown = JSON.parse(saved);
    return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : null;
  } catch {
    return null;
  }
}

const baseText = (owner: string, data: Snapshot) => JSON.stringify({ owner, data });

/** On the web only one tab syncs at a time; a phone has just one copy of the app. */
function alone(task: () => Promise<void>): Promise<void> {
  const locks = process.env.EXPO_OS === 'web' ? globalThis.navigator?.locks : undefined;
  return locks ? locks.request('jajji-english-sync', task) : task();
}

/** The server writes the role into the account; nobody can give it to themselves. */
const isOwner = (user: User | null) => user?.app_metadata.role === 'admin';

export function ProgressProvider({ children }: PropsWithChildren) {
  const [progress, setProgress] = useState<Progress>({});
  const [stats, setStats] = useState<Stats>(initialStats);
  const [ready, setReady] = useState(false);
  const [offered, setOffered] = useState(true);
  const [sounds, setSoundsState] = useState(true);
  const [reminders, setRemindersState] = useState<boolean | null>(null);
  const [named, setNamedState] = useState<string | null>(null);
  const [renaming, setRenaming] = useState(false);
  const [language, setLanguageState] = useState<Language | null>(null);
  const languageRef = useRef<Language>('uz');
  const progressRef = useRef<Progress>({});
  const statsRef = useRef<Stats>(initialStats);
  /** What the screens show; `undefined` until the learner has said where to start. */
  const [start, setStartState] = useState<string>();
  const startRef = useRef<Start>({});
  const [user, setUser] = useState<User | null>(null);
  const [syncState, setSyncState] = useState<SyncState>(cloud ? 'loading' : 'idle');
  const [providers, setProviders] = useState<Provider[]>([]);
  const [news, setNewsState] = useState<AccountNews | null>(openNews);
  const userRef = useRef<User | null>(null);
  const [consent, setConsentState] = useState<Consent | 'checking'>('checking');
  const consentRef = useRef<Consent | 'checking'>('checking');
  /** The account whose permission was saved on this device. */
  const allowedRef = useRef<string | null>(null);
  const baseRef = useRef<{ owner: string; data: Snapshot } | null>(null);
  const sentRef = useRef<Sent | null>(null);
  /** What this device held when the app was opened, until its first sync. A second open tab starts from the same results. */
  const openedRef = useRef<{ data: Snapshot; sync: string; marks: string[] } | null>(null);
  const syncRef = useRef<{ running: Promise<boolean> | null; again: boolean }>({ running: null, again: false });
  const writeRef = useRef<Promise<void>>(Promise.resolve());
  /** When the server last answered; 0 after a failure. */
  const syncedAt = useRef(0);
  const askedAt = useRef(0);
  /** How many times in a row the results could not be sent. */
  const triesRef = useRef(0);

  // Writes run one after another, so an older value can never overwrite a newer one.
  const save = (key: string, value: string) => {
    writeRef.current = writeRef.current.then(() => AsyncStorage.setItem(key, value)).catch(() => {});
  };

  const setNews = (value: AccountNews | null) => { openNews = value; setNewsState(value); };
  /** The screens under the news stay as they are until it is closed. */
  const showStart = () => { if (!openNews) setStartState(startRef.current.path); };

  const snapshot = (): Snapshot => ({ progress: progressRef.current, stats: statsRef.current, start: startRef.current });

  useEffect(() => {
    Promise.all([STORAGE_KEY, STATS_KEY, AGE_KEY, SOUNDS_KEY, LANGUAGE_KEY, SYNC_KEY, OFFER_KEY, SENT_KEY, START_KEY, NAMED_KEY, REMINDERS_KEY, CONSENT_KEY].map((key) => AsyncStorage.getItem(key)))
      .then(([savedProgress, savedStats, savedAge, savedSounds, savedLanguage, savedSync, savedOffer, savedSent, savedStart, savedNamed, savedReminders, savedConsent]) => {
        allowedRef.current = savedConsent;
        const restored = { ...initialStats, ...parse(savedStats) } as Stats;
        restored.bestStreak = Math.max(restored.bestStreak, restored.streak);
        const saved = readSnapshot({ progress: (parse(savedProgress) ?? {}) as Progress, stats: restored, start: (parse(savedStart) ?? {}) as Start, age: Number(savedAge) || null });
        progressRef.current = saved.progress;
        statsRef.current = saved.stats;
        startRef.current = saved.start;
        // The start worked out for a learner of an older version stays where it is from now on.
        if (saved.start.path && saved.start.path !== parse(savedStart)?.path) { save(START_KEY, JSON.stringify(saved.start)); save(AGE_KEY, ''); }
        setProgress(saved.progress);
        setStats(saved.stats);
        setStartState(saved.start.path);
        const base = parse(savedSync);
        if (base && typeof base.owner === 'string' && base.data) baseRef.current = { owner: base.owner, data: readSnapshot(base.data as Snapshot) };
        const sent = parse(savedSent);
        if (sent && typeof sent.owner === 'string' && Array.isArray(sent.saves)) sentRef.current = { owner: sent.owner, saves: (sent as Sent).saves.map(({ mark, data }) => ({ mark, data: readSnapshot(data) })) };
        openedRef.current = { data: snapshot(), sync: savedSync ?? '', marks: sentRef.current?.saves.map((item) => item.mark) ?? [] };
        setSoundsState(savedSounds !== 'off');
        setOffered(savedOffer === 'yes');
        setNamedState(savedNamed);
        setRemindersState(savedReminders ? savedReminders === 'on' : null);
        if (savedLanguage === 'uz' || savedLanguage === 'ru') { applyLanguage(savedLanguage); languageRef.current = savedLanguage; setLanguageState(savedLanguage); }
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  const apply = (next: Snapshot) => {
    progressRef.current = next.progress;
    statsRef.current = next.stats;
    startRef.current = next.start;
    save(START_KEY, JSON.stringify(startRef.current));
    setProgress(next.progress);
    setStats(next.stats);
    showStart();
    save(STORAGE_KEY, JSON.stringify(next.progress));
    save(STATS_KEY, JSON.stringify(next.stats));
    save(AGE_KEY, '');
  };

  const setBase = (base: { owner: string; data: Snapshot } | null) => {
    baseRef.current = base;
    save(SYNC_KEY, base ? baseText(base.owner, base.data) : '');
  };

  const setSent = (sent: Sent | null) => {
    sentRef.current = sent;
    save(SENT_KEY, sent ? JSON.stringify(sent) : '');
  };

  async function syncOnce(owner: string) {
    // Another tab has synced since this one was opened: it has already counted what both of them had at that time.
    const opened = openedRef.current;
    if (opened) {
      const stored = await AsyncStorage.getItem(SYNC_KEY) ?? '';
      const other = parse(stored);
      if (stored !== opened.sync && other?.owner === owner) {
        setBase({ owner, data: opened.data });
        // Saves from before the opening are part of that too; only this tab's own ones still matter.
        const own = sentRef.current?.saves.filter((item) => !opened.marks.includes(item.mark)) ?? [];
        setSent(own.length ? { owner, saves: own } : null);
        openedRef.current = { ...opened, sync: baseText(owner, opened.data) };
      }
    }
    for (let attempt = 0; attempt < 4; attempt++) {
      const remote = await loadSnapshot(owner);
      if (userRef.current?.id !== owner) return;
      // Results that belong to somebody else's account must not flow into this one.
      if (baseRef.current && baseRef.current.owner !== owner) { apply(emptySnapshot); setBase(null); }
      if (sentRef.current && sentRef.current.owner !== owner) setSent(null);
      // An earlier save may have arrived although its answer did not: what it held is already counted.
      const arrived = sentRef.current?.saves.findLast((item) => remote?.data.saves?.includes(item.mark));
      if (arrived) { setBase({ owner, data: arrived.data }); setSent(null); }
      const local = snapshot();
      const base = baseRef.current?.data;
      const merged = remote ? mergeSnapshots(remote.data, local, base) : local;
      const unchanged = remote && base && JSON.stringify(local) === JSON.stringify(base);
      if (!unchanged) {
        const mark = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
        setSent({ owner, saves: [...(sentRef.current?.saves ?? []).slice(-2), { mark, data: local }] });
        // Written down first, so that it also holds when the app is closed during the request.
        await writeRef.current;
        if (!await saveSnapshot(owner, { ...merged, saves: [...(remote?.data.saves ?? []), mark].slice(-10) }, remote?.version ?? null)) continue;
      }
      if (userRef.current?.id !== owner) return;
      openedRef.current = null;
      // A lesson may have been finished while the request was on its way.
      const latest = snapshot();
      const moved = latest.progress !== local.progress || latest.stats !== local.stats || latest.start !== local.start;
      setBase({ owner, data: merged });
      if (sentRef.current) setSent(null);
      apply(moved ? mergeSnapshots(merged, latest, local) : merged);
      if (moved) syncRef.current.again = true;
      return;
    }
    throw new Error('The saved copy keeps changing');
  }

  /** Runs one sync at a time; a request during a sync is served right after it. Resolves to whether it worked. */
  function sync(): Promise<boolean> {
    const state = syncRef.current;
    if (state.running) { state.again = true; return state.running; }
    const run = async () => {
      let ok = true;
      do {
        state.again = false;
        const owner = userRef.current?.id;
        if (!owner || consentRef.current !== 'given') break;
        setSyncState((now) => (now === 'loading' ? now : 'syncing'));
        try { await alone(() => syncOnce(owner)); ok = true; } catch { ok = false; }
      } while (state.again && ok);
      state.running = null;
      syncedAt.current = ok ? Date.now() : 0;
      setSyncState(ok ? 'idle' : 'error');
      return ok;
    };
    state.running = run();
    return state.running;
  }

  const setConsent = (value: Consent | 'checking') => { consentRef.current = value; setConsentState(value); };
  const allow = (owner: string) => {
    setConsent('given');
    allowedRef.current = owner;
    save(CONSENT_KEY, owner);
    setSyncState('loading');
    void sync();
  };
  /** Asks the server whether the parent has answered; the first time, or when `again` is set, the letter goes out. */
  async function checkConsent(again = false): Promise<LetterState | null> {
    const owner = userRef.current?.id;
    if (!owner || consentRef.current === 'given') return null;
    const mine = () => userRef.current?.id === owner && consentRef.current !== 'given';
    try {
      const found = await loadConsent(owner);
      if (!mine()) return null;
      if (found === 'given') { allow(owner); return 'confirmed'; }
      const letter = !found || again ? await sendConsentLetter(languageRef.current) : null;
      if (!mine()) return null;
      if (letter === 'confirmed') allow(owner); else setConsent('asking');
      return letter;
    } catch (error) {
      if (mine()) setConsent(consentRef.current === 'asking' ? 'asking' : 'unknown');
      if (again) throw error;
      return null;
    }
  }

  useEffect(() => {
    if (!cloud || !ready) return;
    const { data } = cloud.auth.onAuthStateChange((event, session) => {
      const next = session?.user ?? null;
      const changed = next?.id !== userRef.current?.id;
      userRef.current = next;
      setUser(next);
      if (pass.all !== isOwner(next)) {
        pass.all = isOwner(next);
        // Screens remember what they worked out from these two, so both have to be new for the locks to change.
        setProgress((old) => ({ ...old }));
        setStats((old) => ({ ...old }));
      }
      if (!next) { setSyncState('idle'); return; }
      // Supabase waits for this callback, so its own requests have to start after it.
      if (!changed) return;
      if (allowedRef.current === next.id) {
        setConsent('given');
        setSyncState('loading');
        setTimeout(() => { void sync(); }, 0);
      } else {
        setConsent('checking');
        setSyncState('idle');
        setTimeout(() => { void checkConsent(); }, 0);
      }
    });
    const askServer = () => { void loadProviders().then((found) => { askedAt.current = Date.now(); setProviders(found); }).catch(() => { askedAt.current = 0; }); };
    const stale = (time: number) => Date.now() - time > FRESH_MS;
    askServer();
    void finishWebSignIn().then((result) => {
      if (!result) return;
      if (result === 'signed-in') setNews({ kind: 'in', email: userRef.current?.email ?? null });
      router.replace('/');
    }).catch(() => {});
    const active = AppState.addEventListener('change', (state) => {
      if (state === 'active') { void cloud!.auth.startAutoRefresh(); if (consentRef.current !== 'given') void checkConsent(); else if (stale(syncedAt.current)) void sync(); if (stale(askedAt.current)) askServer(); } else void cloud!.auth.stopAutoRefresh();
    });
    return () => { data.subscription.unsubscribe(); active.remove(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps -- the functions only read refs
  }, [ready]);

  // Results that could not be sent stay on the device and are tried again by themselves, less and less often.
  useEffect(() => {
    if (syncState === 'idle') triesRef.current = 0;
    if (syncState !== 'error') return;
    const wait = Math.min(RETRY_MS * 2 ** triesRef.current, RETRY_MAX_MS);
    const again = () => { triesRef.current += 1; void sync(); };
    const timer = setTimeout(again, wait * (0.8 + Math.random() * 0.4));
    // Only a browser says when the connection is back.
    const web = process.env.EXPO_OS === 'web';
    if (web) window.addEventListener('online', again);
    return () => { clearTimeout(timer); if (web) window.removeEventListener('online', again); };
  // eslint-disable-next-line react-hooks/exhaustive-deps -- sync only reads refs
  }, [syncState]);

  const signIn = async (provider: Provider) => {
    // On the web the page is about to leave.
    if (!await openProvider(provider) || process.env.EXPO_OS === 'web') return;
    setNews({ kind: 'in', email: userRef.current?.email ?? null });
  };
  const skipName = () => { const id = userRef.current?.id ?? ''; setRenaming(false); setNamedState(id); save(NAMED_KEY, id); };
  const saveName = async (value: string) => {
    const name = normalizeDisplayName(value);
    const owner = userRef.current?.id;
    if (!cloud || !owner || consentRef.current !== 'given' || !isDisplayName(name)) throw new Error('Invalid display name');
    const { data, error } = await cloud.auth.updateUser({ data: { display_name: name } });
    if (error) throw error;
    if (!data.user || data.user.id !== owner || userRef.current?.id !== owner) throw new Error('Account changed');
    userRef.current = data.user;
    setUser(data.user);
    skipName();
  };
  const signOut = async () => {
    const email = userRef.current?.email ?? null;
    const saved = consentRef.current === 'given';
    if (saved && !await sync()) throw new Error('Not saved');
    const { error } = await cloud!.auth.signOut({ scope: 'local' });
    if (error) throw error;
    // Nothing was saved in the account, so this device must not lose it.
    if (!saved) { setNews({ kind: 'out', email }); return; }
    setBase(null);
    setSent(null);
    // The first-run page follows when the learner closes the news.
    setNews({ kind: 'out', email });
    apply(emptySnapshot);
  };
  const deleteAccount = async () => {
    const email = userRef.current?.email ?? null;
    await syncRef.current.running;
    await deleteCloudAccount();
    setBase(null);
    setSent(null);
    setNews({ kind: 'deleted', email });
  };

  const setStart = (nodeId: string) => {
    startRef.current = { ...startRef.current, path: nodeId };
    setStartState(nodeId);
    save(START_KEY, JSON.stringify(startRef.current));
    void sync();
  };
  const setLanguage = (value: Language) => { applyLanguage(value); languageRef.current = value; setLanguageState(value); save(LANGUAGE_KEY, value); };
  const accountOffered = () => { setOffered(true); save(OFFER_KEY, 'yes'); };
  const setSounds = (on: boolean) => { setSoundsState(on); save(SOUNDS_KEY, on ? 'on' : 'off'); };

  const setReminders = async (on: boolean, openSettings = false) => {
    const value = on && await allowReminders(openSettings).catch(() => false);
    setRemindersState(value);
    save(REMINDERS_KEY, value ? 'on' : 'off');
  };
  // A lesson today moves the next reminder to tomorrow; coming back to the app plans the days after that again.
  useEffect(() => {
    if (!ready || reminders === null) return;
    const refresh = () => void planReminders(reminders, stats.lastDay).then((allowed) => { if (!allowed) setRemindersState(false); });
    refresh();
    const active = AppState.addEventListener('change', (state) => { if (state === 'active') refresh(); });
    return () => active.remove();
  }, [ready, reminders, stats.lastDay, language]);

  const stage = stageOf(start, { progress, stats });
  const style = styleOfStage(stage);
  const completeSession = (session: Session, missed: string[]) => {
    const { progress: updated, stats: next, earned } = finishSession({
      progress: progressRef.current, stats: statsRef.current, session, missed, goal: dailyGoal[style], now: new Date(),
    });
    if (updated !== progressRef.current) {
      progressRef.current = updated;
      setProgress(updated);
      save(STORAGE_KEY, JSON.stringify(updated));
    }
    statsRef.current = next;
    setStats(next);
    save(STATS_KEY, JSON.stringify(next));
    void sync();
    return earned;
  };

  /** Furnishing is many touches in a row: with `wait` they reach the account together, a little later. */
  const homeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const saveHome = (home: Stats['home'], wait = false) => {
    statsRef.current = { ...statsRef.current, home };
    setStats(statsRef.current);
    save(STATS_KEY, JSON.stringify(statsRef.current));
    clearTimeout(homeTimer.current);
    if (wait) homeTimer.current = setTimeout(() => void sync(), 3000);
    else void sync();
  };
  const careForCat = (id: CareId) => {
    const { home } = statsRef.current;
    if (!isCaredFor(home, id)) saveHome(withCare(home, id));
  };
  const feedCat = (key: string) => {
    const { xp, home } = statsRef.current;
    if (starsLeft(xp, home) < foodPrice(key)) return false;
    saveHome(withFood(home, key));
    return true;
  };
  const buyForCat = (key: string) => {
    const { xp, home } = statsRef.current;
    const { price } = goods.find((item) => item.key === key)!;
    if (home.owned.includes(key) || starsLeft(xp, home) < price) return false;
    saveHome({ ...home, spent: home.spent + price, owned: [...home.owned, key], ...(isWall(key) ? { wall: key } : null) });
    return true;
  };
  const paintRoom = (key: string) => saveHome({ ...statsRef.current.home, wall: key }, true);
  const moveThing = (place: string) => {
    const { home } = statsRef.current;
    const away = home.away ?? [];
    saveHome({ ...home, away: away.includes(place) ? away.filter((item) => item !== place) : [...away, place] }, true);
  };
  const dragThing = (place: string, spot?: [number, number]) => {
    const { home } = statsRef.current;
    const { [place]: _, ...spots } = home.spots ?? {};
    saveHome({ ...home, spots: spot ? { ...spots, [place]: spot } : spots }, true);
  };

  return <ProgressContext.Provider value={{
    careForCat, feedCat, buyForCat, paintRoom, moveThing, dragThing, reminders, setReminders,
    progress, stats, ready, stage, style, sounds, language, setLanguage, start, setStart, setSounds, completeSession,
    providers, canSignIn: providers.length > 0 || !!user, syncState, signIn, signOut, deleteAccount,
    consent, askParent: async () => await checkConsent(true) ?? 'confirmed',
    offerAccount: !offered && !user && providers.length > 0, accountOffered,
    news, closeNews: () => { setNews(null); showStart(); },
    account: user && { name: accountName(user.user_metadata), email: user.email ?? null, admin: isOwner(user) },
    // Results that are still arriving come first; without internet nobody is held up here for long, because the page can be skipped.
    naming: !!user && !news && consent === 'given' && (renaming || (syncState !== 'loading' && named !== user.id && !isDisplayName(user.user_metadata.display_name))),
    editName: () => setRenaming(true), skipName, saveName,
  }}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const value = useContext(ProgressContext);
  if (!value) throw new Error('ProgressProvider is missing');
  return value;
}
