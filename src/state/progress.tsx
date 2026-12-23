import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useRef, useState, type PropsWithChildren } from 'react';
import { groupForAge, MAX_AGE, MIN_AGE, type AgeGroup } from '@/data/ages';
import { getLesson } from '@/data/lessons';
import { dateKey, nextReview, type ReviewSchedule } from '@/data/review';
import type { Session } from '@/data/session';
import { applyLanguage, type Language } from '@/i18n';

type Progress = Record<string, number>;
export type Stats = {
  xp: number;
  streak: number;
  bestStreak: number;
  lastDay: string | null;
  matched: Record<string, boolean>;
  games: Record<string, number>;
  difficult: string[];
  todayDay: string | null;
  todayXp: number;
  practiceDay: string | null;
  reviewCount: number;
  reviewSchedule: ReviewSchedule;
  dialogues: Record<string, boolean>;
  stories: Record<string, boolean>;
  perfect: boolean;
};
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
};

const STORAGE_KEY = 'jajji-english-progress-v1';
const STATS_KEY = 'jajji-english-stats-v1';
const AGE_KEY = 'jajji-english-age-v2';
const LANGUAGE_KEY = 'jajji-english-language-v1';
const SOUNDS_KEY = 'jajji-english-sounds-v1';
const initialStats: Stats = {
  xp: 0, streak: 0, bestStreak: 0, lastDay: null, matched: {}, games: {}, difficult: [],
  todayDay: null, todayXp: 0, practiceDay: null, reviewCount: 0,
  reviewSchedule: {}, dialogues: {}, stories: {}, perfect: false,
};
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
  const writeRef = useRef<Promise<void>>(Promise.resolve());

  // Writes run one after another, so an older value can never overwrite a newer one.
  const save = (key: string, value: string) => {
    writeRef.current = writeRef.current.then(() => AsyncStorage.setItem(key, value)).catch(() => {});
  };

  useEffect(() => {
    Promise.all([STORAGE_KEY, STATS_KEY, AGE_KEY, SOUNDS_KEY, LANGUAGE_KEY].map((key) => AsyncStorage.getItem(key)))
      .then(([savedProgress, savedStats, savedAge, savedSounds, savedLanguage]) => {
        progressRef.current = (parse(savedProgress) ?? {}) as Progress;
        const restored = { ...initialStats, ...parse(savedStats) } as Stats;
        restored.bestStreak = Math.max(restored.bestStreak, restored.streak);
        statsRef.current = restored;
        setProgress(progressRef.current);
        setStats(restored);
        const number = Number(savedAge);
        if (savedAge && number >= MIN_AGE && number <= MAX_AGE) setAgeState(number);
        setSoundsState(savedSounds !== 'off');
        if (savedLanguage === 'uz' || savedLanguage === 'ru') { applyLanguage(savedLanguage); setLanguageState(savedLanguage); }
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  const setAge = (value: number) => { setAgeState(value); save(AGE_KEY, String(value)); };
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
    return xp;
  };

  return <ProgressContext.Provider value={{
    progress, stats, ready, age, ageGroup: groupForAge(age ?? MIN_AGE), sounds, language, setLanguage, setAge, setSounds, completeSession,
  }}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const value = useContext(ProgressContext);
  if (!value) throw new Error('ProgressProvider is missing');
  return value;
}
