import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { AppState } from 'react-native';
import { createContext, useContext, useEffect, useRef, useState, type PropsWithChildren } from 'react';
import { ageInfo, groupForAge, MIN_AGE, readAge, type AgeGroup } from '@/data/ages';
import { foodPrice, isCaredFor, shopItems, starsLeft, type CareId } from '@/data/cat-home';
import { getLesson } from '@/data/lessons';
import { emptySnapshot, initialStats, mergeSnapshots, type Progress, type Snapshot, type Start, type Stats } from '@/data/merge';
import { dateKey, nextReview, type ReviewSchedule } from '@/data/review';
import type { Session } from '@/data/session';
import { earn, type Earned } from '@/data/stars';
import { applyLanguage, type Language } from '@/i18n';
import { accountName, isDisplayName, normalizeDisplayName } from '@/state/account-name';
import { loadConsent, sendConsentLetter, type Consent, type LetterState } from '@/state/consent';
import { allowReminders, planReminders } from '@/state/reminders';
import { cloud, deleteCloudAccount, finishWebSignIn, loadProviders, loadSnapshot, openProvider, saveSnapshot, type Provider, type User } from '@/state/cloud';

export type { Stats } from '@/data/merge';
export type Account = { name: string | null; email: string | null };
/** What has just happened to the account; shown over the whole screen until the learner goes on. */
export type AccountNews = { kind: 'in' | 'out' | 'deleted'; email: string | null };
/** `loading` until the saved session has been checked and its results have arrived. */
export type SyncState = 'loading' | 'idle' | 'syncing' | 'error';
type ProgressContextValue = {
  progress: Progress;
  stats: Stats;
  ready: boolean;
  /** `null` until the learner has picked an age. */
  age: number | null;
  ageGroup: AgeGroup;
  sounds: boolean;
  /** The language translations and explanations are shown in; `null` until it is picked. */
  language: Language | null;
  setLanguage: (language: Language) => void;
  setAge: (age: number) => void;
  /** Where each path starts for this learner; empty until the level is known. */
  start: Start;
  setStart: (group: AgeGroup, nodeId: string) => void;
  /** Keeps the age for after signing in, without leaving the first-run page yet. */
  holdAge: (age: number) => void;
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
const AGE_KEY = 'jajji-english-age-v2';
const LANGUAGE_KEY = 'jajji-english-language-v1';
/** What this device and the account had in common after the last sync, and whose account it was. */
const SYNC_KEY = 'jajji-english-sync-v1';
/** Saves whose answer has not arrived yet, with the results this device had at that moment. */
const SENT_KEY = 'jajji-english-sent-v1';
/** Coming back to the app asks the server again only after this long, unless the last try failed. */
const FRESH_MS = 60_000;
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

function yesterday(now: Date) {
  return dateKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1));
}

/** A streak is alive if the last lesson was today or yesterday. */
export function currentStreak(stats: Stats, now = new Date()) {
  return stats.lastDay === dateKey(now) || stats.lastDay === yesterday(now) ? stats.streak : 0;
}

export function xpToday(stats: Stats, now = new Date()) {
  return stats.todayDay === dateKey(now) ? stats.todayXp : 0;
}

/** How many lessons were finished for the first time today. */
export function newToday(stats: Stats, now = new Date()) {
  return stats.newDay === dateKey(now) ? stats.newCount : 0;
}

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

export function ProgressProvider({ children }: PropsWithChildren) {
  const [progress, setProgress] = useState<Progress>({});
  const [stats, setStats] = useState<Stats>(initialStats);
  const [ready, setReady] = useState(false);
  const [age, setAgeState] = useState<number | null>(null);
  const [offered, setOffered] = useState(true);
  const [sounds, setSoundsState] = useState(true);
  const [reminders, setRemindersState] = useState<boolean | null>(null);
  const [named, setNamedState] = useState<string | null>(null);
  const [renaming, setRenaming] = useState(false);
  const [language, setLanguageState] = useState<Language | null>(null);
  const languageRef = useRef<Language>('uz');
  const progressRef = useRef<Progress>({});
  const statsRef = useRef<Stats>(initialStats);
  const ageRef = useRef<number | null>(null);
  const [start, setStartState] = useState<Start>({});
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

  // Writes run one after another, so an older value can never overwrite a newer one.
  const save = (key: string, value: string) => {
    writeRef.current = writeRef.current.then(() => AsyncStorage.setItem(key, value)).catch(() => {});
  };

  const setNews = (value: AccountNews | null) => { openNews = value; setNewsState(value); };
  /** The screens under the news stay as they are until it is closed. */
  const showAge = () => { if (!openNews) setAgeState(ageRef.current); };

  const snapshot = (): Snapshot => ({ progress: progressRef.current, stats: statsRef.current, age: ageRef.current, start: startRef.current });

  useEffect(() => {
    Promise.all([STORAGE_KEY, STATS_KEY, AGE_KEY, SOUNDS_KEY, LANGUAGE_KEY, SYNC_KEY, OFFER_KEY, SENT_KEY, START_KEY, NAMED_KEY, REMINDERS_KEY, CONSENT_KEY].map((key) => AsyncStorage.getItem(key)))
      .then(([savedProgress, savedStats, savedAge, savedSounds, savedLanguage, savedSync, savedOffer, savedSent, savedStart, savedNamed, savedReminders, savedConsent]) => {
        allowedRef.current = savedConsent;
        progressRef.current = (parse(savedProgress) ?? {}) as Progress;
        const restored = { ...initialStats, ...parse(savedStats) } as Stats;
        restored.bestStreak = Math.max(restored.bestStreak, restored.streak);
        statsRef.current = restored;
        setProgress(progressRef.current);
        setStats(restored);
        const number = readAge(Number(savedAge));
        if (savedAge && number >= MIN_AGE) { ageRef.current = number; setAgeState(number); }
        const base = parse(savedSync);
        if (base && typeof base.owner === 'string' && base.data) baseRef.current = base as { owner: string; data: Snapshot };
        startRef.current = (parse(savedStart) ?? {}) as Start;
        setStartState(startRef.current);
        const sent = parse(savedSent);
        if (sent && typeof sent.owner === 'string' && Array.isArray(sent.saves)) sentRef.current = sent as Sent;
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
    ageRef.current = next.age === null ? null : readAge(next.age);
    startRef.current = next.start ?? {};
    setStartState(startRef.current);
    save(START_KEY, JSON.stringify(startRef.current));
    setProgress(next.progress);
    setStats(next.stats);
    showAge();
    save(STORAGE_KEY, JSON.stringify(next.progress));
    save(STATS_KEY, JSON.stringify(next.stats));
    save(AGE_KEY, ageRef.current === null ? '' : String(ageRef.current));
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
      const moved = latest.progress !== local.progress || latest.stats !== local.stats || latest.age !== local.age || latest.start !== local.start;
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

  const holdAge = (value: number) => { ageRef.current = value; save(AGE_KEY, String(value)); };
  const setAge = (value: number) => { holdAge(value); setAgeState(value); void sync(); };
  const setStart = (group: AgeGroup, nodeId: string) => {
    startRef.current = { ...startRef.current, [group]: nodeId };
    setStartState(startRef.current);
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

  const completeSession = ({ id, kind, keys }: Session, missed: string[]) => {
    const now = new Date();
    const today = dateKey(now);
    const before = statsRef.current;
    const next: Stats = { ...before };
    let xp = 5;
    let isNew = false;
    let perfect = false;

    if (kind === 'words' || kind === 'phrases' || kind === 'letters') {
      const score = keys.filter((key) => !missed.includes(key)).length;
      const first = progressRef.current[id] === undefined;
      perfect = score === keys.length && (progressRef.current[id] ?? 0) < score;
      const updated = { ...progressRef.current, [id]: Math.max(progressRef.current[id] ?? 0, score) };
      const [lessonId, part] = id.split('~');
      // Both halves together finish the whole topic.
      if (part && updated[`${lessonId}~1`] !== undefined && updated[`${lessonId}~2`] !== undefined) {
        updated[lessonId] = Math.min(getLesson(lessonId)!.words.length,
          Math.max(updated[lessonId] ?? 0, updated[`${lessonId}~1`] + updated[`${lessonId}~2`]));
      }
      progressRef.current = updated;
      setProgress(updated);
      save(STORAGE_KEY, JSON.stringify(updated));
      isNew = first;
      // A long lesson at the end of a unit is worth as much as the largest topic.
      xp = first ? 10 + Math.min(score, 8) * 2 : 5 + Math.min(score, 8);
      next.perfect = before.perfect || score === keys.length;
    } else if (kind === 'story') {
      const story = id.slice('story-'.length);
      isNew = !before.stories[story];
      xp = isNew ? 15 : 5;
      next.stories = { ...before.stories, [story]: true };
    } else if (kind === 'talk') {
      const talk = id.slice('talk-'.length);
      isNew = !before.dialogues[talk];
      xp = isNew ? 15 : 5;
      next.dialogues = { ...before.dialogues, [talk]: true };
    } else if (kind === 'review') {
      xp = before.practiceDay === today ? 5 : 10;
      next.practiceDay = today;
      next.reviewCount = before.reviewCount + 1;
    } else {
      next.games = { ...before.games, [id]: (before.games[id] ?? 0) + 1 };
    }

    if (kind === 'words' || kind === 'review') {
      const schedule = { ...before.reviewSchedule };
      const difficult = new Set(before.difficult);
      for (const key of keys) {
        const wrong = missed.includes(key);
        if (wrong) difficult.add(key); else difficult.delete(key);
        if (kind === 'review' || wrong || !schedule[key]) schedule[key] = nextReview(schedule[key], !wrong, now);
      }
      next.reviewSchedule = schedule;
      next.difficult = [...difficult];
    }

    if (isNew) { next.newCount = newToday(before, now) + 1; next.newDay = today; }
    next.streak = before.lastDay === today ? before.streak : before.lastDay === yesterday(now) ? before.streak + 1 : 1;
    next.bestStreak = Math.max(before.bestStreak, next.streak);
    const earned = earn({
      from: kind === 'review' || kind === 'game' ? kind : 'lesson', stars: xp, perfect, today: xpToday(before, now), total: before.xp,
      goal: ageInfo[groupForAge(age ?? MIN_AGE)].dailyXp, streak: next.streak, newDay: before.lastDay !== today,
    });
    next.xp = before.xp + earned.stars;
    next.todayXp = xpToday(before, now) + earned.stars;
    next.todayDay = today;
    next.lastDay = today;
    statsRef.current = next;
    setStats(next);
    save(STATS_KEY, JSON.stringify(next));
    void sync();
    return earned;
  };

  const saveHome = (home: Stats['home']) => {
    statsRef.current = { ...statsRef.current, home };
    setStats(statsRef.current);
    save(STATS_KEY, JSON.stringify(statsRef.current));
    void sync();
  };
  const careForCat = (id: CareId) => {
    const { home } = statsRef.current;
    if (!isCaredFor(home, id)) saveHome({ ...home, care: { ...home.care, [id]: dateKey(new Date()) }, careCount: home.careCount + 1 });
  };
  const feedCat = (key: string) => {
    const { xp, home } = statsRef.current;
    if (starsLeft(xp, home) < foodPrice(key)) return false;
    saveHome({ ...home, spent: home.spent + foodPrice(key) });
    return true;
  };
  const buyForCat = (key: string) => {
    const { xp, home } = statsRef.current;
    const { price } = shopItems.find((item) => item.key === key)!;
    if (home.owned.includes(key) || starsLeft(xp, home) < price) return false;
    saveHome({ ...home, spent: home.spent + price, owned: [...home.owned, key] });
    return true;
  };

  return <ProgressContext.Provider value={{
    careForCat, feedCat, buyForCat, reminders, setReminders,
    progress, stats, ready, age, ageGroup: groupForAge(age ?? MIN_AGE), sounds, language, setLanguage, setAge, holdAge, start, setStart, setSounds, completeSession,
    providers, canSignIn: providers.length > 0 || !!user, syncState, signIn, signOut, deleteAccount,
    consent, askParent: async () => await checkConsent(true) ?? 'confirmed',
    offerAccount: !offered && !user && providers.length > 0, accountOffered,
    news, closeNews: () => { setNews(null); showAge(); },
    account: user && { name: accountName(user.user_metadata), email: user.email ?? null },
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
