import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useRef, useState, type PropsWithChildren } from 'react';
import { lessons, wordKey } from '@/data/lessons';
import { nextReview, type ReviewSchedule } from '@/data/review';

type Progress = Record<string, number>;
export type AgeGroup = '7-9' | '10-12' | '13-15';
export type Stats = {
  xp: number;
  streak: number;
  lastDay: string | null;
  matched: Record<string, boolean>;
  difficult: string[];
  todayDay: string | null;
  todayLessons: number;
  practiceDay: string | null;
  reviewCount: number;
  reviewSchedule: ReviewSchedule;
  dialogues: Record<string, boolean>;
  stories: Record<string, boolean>;
};
type ProgressContextValue = {
  progress: Progress;
  stats: Stats;
  ready: boolean;
  ageGroup: AgeGroup;
  setAgeGroup: (group: AgeGroup) => Promise<void>;
  completeLesson: (id: string, correct: number) => Promise<void>;
  completeMatch: (id: string) => Promise<void>;
  markMistake: (key: string) => Promise<void>;
  clearMistake: (key: string) => Promise<void>;
  completePractice: () => Promise<void>;
  recordReview: (key: string, remembered: boolean) => Promise<void>;
  completeDialogue: (id: string) => Promise<void>;
  completeStory: (id: string) => Promise<void>;
};
const STORAGE_KEY = 'jajji-english-progress-v1';
const STATS_KEY = 'jajji-english-stats-v1';
const AGE_KEY = 'jajji-english-age-group-v1';
const initialStats: Stats = {
  xp: 0, streak: 0, lastDay: null, matched: {}, difficult: [],
  todayDay: null, todayLessons: 0, practiceDay: null,
  reviewCount: 0,
  reviewSchedule: {}, dialogues: {}, stories: {},
};
const ProgressContext = createContext<ProgressContextValue | null>(null);

function dayKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function ProgressProvider({ children }: PropsWithChildren) {
  const [progress, setProgress] = useState<Progress>({});
  const [stats, setStats] = useState<Stats>(initialStats);
  const [ready, setReady] = useState(false);
  const [ageGroup, setAgeGroupState] = useState<AgeGroup>('7-9');
  const progressRef = useRef<Progress>({});
  const statsRef = useRef<Stats>(initialStats);
  const progressWriteRef = useRef<Promise<void>>(Promise.resolve());
  const statsWriteRef = useRef<Promise<void>>(Promise.resolve());

  const saveProgress = (value: Progress) => {
    const write = progressWriteRef.current.catch(() => {}).then(() => AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(value)));
    progressWriteRef.current = write;
    return write.catch(() => {});
  };

  const saveStats = (value: Stats) => {
    const write = statsWriteRef.current.catch(() => {}).then(() => AsyncStorage.setItem(STATS_KEY, JSON.stringify(value)));
    statsWriteRef.current = write;
    return write.catch(() => {});
  };

  useEffect(() => {
    Promise.all([AsyncStorage.getItem(STORAGE_KEY), AsyncStorage.getItem(STATS_KEY), AsyncStorage.getItem(AGE_KEY)])
      .then(([savedProgress, savedStats, savedAge]) => {
        if (savedProgress) {
          const parsed: unknown = JSON.parse(savedProgress);
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            progressRef.current = parsed as Progress;
            setProgress(parsed as Progress);
          }
        }
        if (savedStats) {
          const parsed: Partial<Stats> = JSON.parse(savedStats);
          const restored = {
            ...initialStats, ...parsed,
            matched: parsed.matched ?? {}, difficult: parsed.difficult ?? [],
            reviewSchedule: parsed.reviewSchedule ?? {}, dialogues: parsed.dialogues ?? {}, stories: parsed.stories ?? {},
          };
          statsRef.current = restored;
          setStats(restored);
        }
        if (savedAge === '7-9' || savedAge === '10-12' || savedAge === '13-15') setAgeGroupState(savedAge);
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  const setAgeGroup = async (group: AgeGroup) => {
    setAgeGroupState(group);
    await AsyncStorage.setItem(AGE_KEY, group).catch(() => {});
  };

  const completeLesson = async (id: string, correct: number) => {
    const nextProgress = { ...progressRef.current, [id]: Math.max(progressRef.current[id] ?? 0, correct) };
    progressRef.current = nextProgress;
    setProgress(nextProgress);

    const today = dayKey(new Date());
    const yesterday = dayKey(new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() - 1));
    const previous = statsRef.current;
    const lesson = lessons.find((item) => item.id === id);
    const reviewSchedule = { ...previous.reviewSchedule };
    for (const word of lesson?.words ?? []) {
      const key = wordKey(id, word.english);
      if (!reviewSchedule[key]) reviewSchedule[key] = nextReview(undefined, true);
    }
    const nextStats: Stats = {
      ...previous,
      xp: previous.xp + 10 + correct * 2,
      streak: previous.lastDay === today ? previous.streak : previous.lastDay === yesterday ? previous.streak + 1 : 1,
      lastDay: today,
      todayDay: today,
      todayLessons: previous.todayDay === today ? previous.todayLessons + 1 : 1,
      reviewSchedule,
    };
    statsRef.current = nextStats;
    setStats(nextStats);
    await Promise.all([saveProgress(nextProgress), saveStats(nextStats)]);
  };

  const completeMatch = async (id: string) => {
    const previous = statsRef.current;
    const firstWin = !previous.matched[id];
    const nextStats: Stats = {
      ...previous,
      xp: previous.xp + (firstWin ? 5 : 0),
      matched: { ...previous.matched, [id]: true },
    };
    statsRef.current = nextStats;
    setStats(nextStats);
    await saveStats(nextStats);
  };

  const updateDifficult = async (key: string, add: boolean) => {
    const previous = statsRef.current;
    const difficult = add
      ? Array.from(new Set([...previous.difficult, key]))
      : previous.difficult.filter((item) => item !== key);
    const nextStats = { ...previous, difficult };
    statsRef.current = nextStats;
    setStats(nextStats);
    await saveStats(nextStats);
  };

  const markMistake = (key: string) => updateDifficult(key, true);
  const clearMistake = (key: string) => updateDifficult(key, false);

  const recordReview = async (key: string, remembered: boolean) => {
    const previous = statsRef.current;
    const nextStats: Stats = {
      ...previous,
      difficult: remembered ? previous.difficult.filter((item) => item !== key) : Array.from(new Set([...previous.difficult, key])),
      reviewSchedule: { ...previous.reviewSchedule, [key]: nextReview(previous.reviewSchedule[key], remembered) },
    };
    statsRef.current = nextStats;
    setStats(nextStats);
    await saveStats(nextStats);
  };

  const completeDialogue = async (id: string) => {
    const previous = statsRef.current;
    const nextStats = { ...previous, dialogues: { ...previous.dialogues, [id]: true } };
    statsRef.current = nextStats;
    setStats(nextStats);
    await saveStats(nextStats);
  };

  const completeStory = async (id: string) => {
    const previous = statsRef.current;
    const nextStats = { ...previous, stories: { ...previous.stories, [id]: true } };
    statsRef.current = nextStats;
    setStats(nextStats);
    await saveStats(nextStats);
  };

  const completePractice = async () => {
    const today = dayKey(new Date());
    const previous = statsRef.current;
    const nextStats = {
      ...previous, xp: previous.xp + (previous.practiceDay === today ? 0 : 5),
      practiceDay: today, reviewCount: previous.reviewCount + 1,
    };
    statsRef.current = nextStats;
    setStats(nextStats);
    await saveStats(nextStats);
  };

  return <ProgressContext.Provider value={{
    progress, stats, ready, ageGroup, setAgeGroup, completeLesson, completeMatch, markMistake, clearMistake, completePractice,
    recordReview, completeDialogue, completeStory,
  }}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const value = useContext(ProgressContext);
  if (!value) throw new Error('ProgressProvider is missing');
  return value;
}
