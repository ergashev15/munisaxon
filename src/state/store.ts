import { useEffect, useState } from 'react';
import { AppState, Linking } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Application from 'expo-application';

const FILE = 'https://jajji-english.vercel.app/version.json';
const PLACE = 'uz.jajjienglish.app';
const KEY = 'jajji-store-version';
/** The file is asked for at most this often. */
const AGAIN = 60 * 60_000;

/** Opens the page of the app in the store. */
export const openStore = () => {
  void Linking.openURL(`market://details?id=${PLACE}`).catch(() => Linking.openURL(`https://play.google.com/store/apps/details?id=${PLACE}`)).catch(() => {});
};

/** The build this phone needs according to `public/version.json`. Anything unexpected in the file counts as no wish at all. */
export const neededBuild = (file: unknown): number => {
  const build = (file as { android?: unknown } | null)?.android;
  return typeof build === 'number' && Number.isInteger(build) ? build : 0;
};

/**
 * Whether this Android version is so old that the app has to be updated in the store first. The number in the file is raised only when
 * the new version can really be had there. Without internet nobody is held up unless the phone has already heard of it.
 */
export function useStoreVersion(): boolean {
  const [needed, setNeeded] = useState(0);
  const own = Number(Application.nativeBuildVersion);
  useEffect(() => {
    if (process.env.EXPO_OS !== 'android' || __DEV__) return;
    let asked = 0;
    const look = async () => {
      if (Date.now() - asked < AGAIN) return;
      asked = Date.now();
      try {
        const answer = await fetch(FILE, { cache: 'no-store' });
        if (!answer.ok) return;
        const build = neededBuild(await answer.json());
        setNeeded(build);
        await AsyncStorage.setItem(KEY, String(build));
      } catch { asked = 0; }
    };
    void AsyncStorage.getItem(KEY).then((saved) => setNeeded((now) => now || Number(saved) || 0)).catch(() => {});
    void look();
    const listener = AppState.addEventListener('change', (state) => { if (state === 'active') void look(); });
    return () => listener.remove();
  }, []);
  return own > 0 && own < needed;
}
