import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { AppState } from 'react-native';
import { createContext, useContext, useEffect, useRef, useState, type PropsWithChildren } from 'react';
import { groupForAge, MAX_AGE, MIN_AGE, type AgeGroup } from '@/data/ages';
import { getLesson } from '@/data/lessons';
import { emptySnapshot, initialStats, mergeSnapshots, type Progress, type Snapshot, type Stats } from '@/data/merge';
import { dateKey, nextReview, type ReviewSchedule } from '@/data/review';
import type { Session } from '@/data/session';
import { applyLanguage, type Language } from '@/i18n';
import { cloud, deleteCloudAccount, finishWebSignIn, loadProviders, loadSnapshot, openProvider, saveSnapshot, type Provider, type User } from '@/state/cloud';

export type { Stats } from '@/data/merge';
export type Account = { name: string | null; email: string | null };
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
  setSounds: (on: boolean) => void;
  /** Stores a finished session and returns the XP it earned. */
  completeSession: (session: Session, missed: string[]) => number;
  /** The ways to sign in that work right now; empty while the server cannot be reached. */
  providers: Provider[];
  /** False when there is neither a way to sign in nor an open account; the account parts are then hidden. */
  canSignIn: boolean;
  account: Account | null;
  syncState: SyncState;
  signIn: (provider: Provider) => Promise<void>;
  /** Saves first, then clears this device. Throws when the results could not be saved. */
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
const SOUNDS_KEY = 'jajji-english-sounds-v1';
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

function parse(saved: string | null): Record<string, unknown> | null {
  if (!saved) return null;
  try {
    const value: unknown = JSON.parse(saved);
    return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : null;
  } catch {
    return null;
  }
}

export function ProgressProvider({ children }: PropsWithChildren) {
  const [progress, setProgress] = useState<Progress>({});
  const [stats, setStats] = useState<Stats>(initialStats);
  const [ready, setReady] = useState(false);
  const [age, setAgeState] = useState<number | null>(null);
  const [sounds, setSoundsState] = useState(true);
  const [language, setLanguageState] = useState<Language | null>(null);
  const progressRef = useRef<Progress>({});
  const statsRef = useRef<Stats>(initialStats);
  const ageRef = useRef<number | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [syncState, setSyncState] = useState<SyncState>(cloud ? 'loading' : 'idle');
  const [providers, setProviders] = useState<Provider[]>([]);
  const userRef = useRef<User | null>(null);
  const baseRef = useRef<{ owner: string; data: Snapshot } | null>(null);
  const syncRef = useRef<{ running: Promise<boolean> | null; again: boolean }>({ running: null, again: false });
  const writeRef = useRef<Promise<void>>(Promise.resolve());

  // Writes run one after another, so an older value can never overwrite a newer one.
  const save = (key: string, value: string) => {
    writeRef.current = writeRef.current.then(() => AsyncStorage.setItem(key, value)).catch(() => {});
  };

  useEffect(() => {
    Promise.all([STORAGE_KEY, STATS_KEY, AGE_KEY, SOUNDS_KEY, LANGUAGE_KEY, SYNC_KEY].map((key) => AsyncStorage.getItem(key)))
      .then(([savedProgress, savedStats, savedAge, savedSounds, savedLanguage, savedSync]) => {
        progressRef.current = (parse(savedProgress) ?? {}) as Progress;
        const restored = { ...initialStats, ...parse(savedStats) } as Stats;
        restored.bestStreak = Math.max(restored.bestStreak, restored.streak);
        statsRef.current = restored;
        setProgress(progressRef.current);
        setStats(restored);
        const number = Number(savedAge);
        if (savedAge && number >= MIN_AGE && number <= MAX_AGE) { ageRef.current = number; setAgeState(number); }
        const base = parse(savedSync);
        if (base && typeof base.owner === 'string' && base.data) baseRef.current = base as { owner: string; data: Snapshot };
        setSoundsState(savedSounds !== 'off');
        if (savedLanguage === 'uz' || savedLanguage === 'ru') { applyLanguage(savedLanguage); setLanguageState(savedLanguage); }
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  const snapshot = (): Snapshot => ({ progress: progressRef.current, stats: statsRef.current, age: ageRef.current });

  const apply = (next: Snapshot) => {
    progressRef.current = next.progress;
    statsRef.current = next.stats;
    ageRef.current = next.age;
    setProgress(next.progress);
    setStats(next.stats);
    setAgeState(next.age);
    save(STORAGE_KEY, JSON.stringify(next.progress));
    save(STATS_KEY, JSON.stringify(next.stats));
    save(AGE_KEY, next.age === null ? '' : String(next.age));
  };

  const setBase = (base: { owner: string; data: Snapshot } | null) => {
    baseRef.current = base;
    save(SYNC_KEY, base ? JSON.stringify(base) : '');
  };

  async function syncOnce(owner: string) {
    for (let attempt = 0; attempt < 4; attempt++) {
      const remote = await loadSnapshot(owner);
      if (userRef.current?.id !== owner) return;
      // Results that belong to somebody else's account must not flow into this one.
      if (baseRef.current && baseRef.current.owner !== owner) { apply(emptySnapshot); setBase(null); }
      const local = snapshot();
      const base = baseRef.current?.data;
      const merged = remote ? mergeSnapshots(remote.data, local, base) : local;
      const unchanged = remote && base && JSON.stringify(local) === JSON.stringify(base);
      if (!unchanged && !await saveSnapshot(owner, merged, remote?.version ?? null)) continue;
      if (userRef.current?.id !== owner) return;
      // A lesson may have been finished while the request was on its way.
      const latest = snapshot();
      const moved = latest.progress !== local.progress || latest.stats !== local.stats || latest.age !== local.age;
      setBase({ owner, data: merged });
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
        if (!owner) break;
        setSyncState((now) => (now === 'loading' ? now : 'syncing'));
        try { await syncOnce(owner); ok = true; } catch { ok = false; }
      } while (state.again && ok);
      state.running = null;
      setSyncState(ok ? 'idle' : 'error');
      return ok;
    };
    state.running = run();
    return state.running;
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
      if (changed) { setSyncState('loading'); setTimeout(() => { void sync(); }, 0); }
    });
    const askServer = () => { void loadProviders().then(setProviders).catch(() => {}); };
    askServer();
    void finishWebSignIn().then((returned) => { if (returned) router.replace('/'); }).catch(() => {});
    const active = AppState.addEventListener('change', (state) => {
      if (state === 'active') { void cloud!.auth.startAutoRefresh(); void sync(); askServer(); } else void cloud!.auth.stopAutoRefresh();
    });
    return () => { data.subscription.unsubscribe(); active.remove(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps -- the functions only read refs
  }, [ready]);

  const signIn = async (provider: Provider) => { await openProvider(provider); };
  const signOut = async () => {
    if (!await sync()) throw new Error('Not saved');
    const { error } = await cloud!.auth.signOut({ scope: 'local' });
    if (error) throw error;
    setBase(null);
    apply(emptySnapshot);
  };
  const deleteAccount = async () => {
    await syncRef.current.running;
    await deleteCloudAccount();
    setBase(null);
  };

  const setAge = (value: number) => { ageRef.current = value; setAgeState(value); save(AGE_KEY, String(value)); void sync(); };
  const setLanguage = (value: Language) => { applyLanguage(value); setLanguageState(value); save(LANGUAGE_KEY, value); };
  const setSounds = (on: boolean) => { setSoundsState(on); save(SOUNDS_KEY, on ? 'on' : 'off'); };

  const completeSession = ({ id, kind, keys }: Session, missed: string[]) => {
    const now = new Date();
    const today = dateKey(now);
    const before = statsRef.current;
    const next: Stats = { ...before };
    let xp = 5;

    if (kind === 'words' || kind === 'phrases') {
      const score = keys.filter((key) => !missed.includes(key)).length;
      const first = progressRef.current[id] === undefined;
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
      xp = first ? 10 + score * 2 : 5 + score;
      next.perfect = before.perfect || score === keys.length;
    } else if (kind === 'story') {
      const story = id.slice('story-'.length);
      xp = before.stories[story] ? 5 : 15;
      next.stories = { ...before.stories, [story]: true };
    } else if (kind === 'talk') {
      const talk = id.slice('talk-'.length);
      xp = before.dialogues[talk] ? 5 : 15;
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

    next.xp = before.xp + xp;
    next.todayXp = xpToday(before, now) + xp;
    next.todayDay = today;
    next.streak = before.lastDay === today ? before.streak : before.lastDay === yesterday(now) ? before.streak + 1 : 1;
    next.bestStreak = Math.max(before.bestStreak, next.streak);
    next.lastDay = today;
    statsRef.current = next;
    setStats(next);
    save(STATS_KEY, JSON.stringify(next));
    void sync();
    return xp;
  };

  return <ProgressContext.Provider value={{
    progress, stats, ready, age, ageGroup: groupForAge(age ?? MIN_AGE), sounds, language, setLanguage, setAge, setSounds, completeSession,
    providers, canSignIn: providers.length > 0 || !!user, syncState, signIn, signOut, deleteAccount,
    account: user && { name: (user.user_metadata.full_name as string | undefined) ?? null, email: user.email ?? null },
  }}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const value = useContext(ProgressContext);
  if (!value) throw new Error('ProgressProvider is missing');
  return value;
}
