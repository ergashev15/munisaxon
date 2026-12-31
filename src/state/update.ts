import { useEffect, useRef } from 'react';
import { AppState } from 'react-native';
import * as Updates from 'expo-updates';

type News = Partial<Record<string, string[]>>;
const MINUTE = 60_000;
/** While the app stays open it looks again after this time. */
const AGAIN = 5 * MINUTE;
/** Whoever was away this long comes back to the new version by itself. */
const AWAY = 2 * MINUTE;
let checked = Date.now();
let looking = false;

/** The phone itself looks for a new version only when the app starts; this also does it when the app comes back from the background. */
async function look() {
  if (!Updates.isEnabled || looking || Date.now() - checked < MINUTE) return;
  checked = Date.now();
  looking = true;
  try { if ((await Updates.checkForUpdateAsync()).isAvailable) await Updates.fetchUpdateAsync(); } catch { /* No internet: the next look will find it. */ }
  looking = false;
}
const restart = () => { void Updates.reloadAsync().catch(() => {}); };

/**
 * A new version that has been downloaded, with what is new in it (`extra.news` in app.json). Without a touch it starts when the learner
 * comes back after a while, or with the next opening of the app; never while `busy`, in the middle of a lesson.
 */
export function useNewVersion(language: string, busy: () => boolean): { id: string; news: string[]; start: () => void } | null {
  const { isUpdatePending, downloadedUpdate } = Updates.useUpdates();
  const now = useRef({ pending: false, busy });
  now.current = { pending: isUpdatePending, busy };
  useEffect(() => {
    let left = 0;
    const listener = AppState.addEventListener('change', (state) => {
      if (state === 'background') left = Date.now();
      if (state !== 'active') return;
      const away = left ? Date.now() - left : 0;
      left = 0;
      if (now.current.pending && away > AWAY && !now.current.busy()) restart();
      else void look();
    });
    const timer = setInterval(() => { if (AppState.currentState === 'active') void look(); }, AGAIN);
    return () => { listener.remove(); clearInterval(timer); };
  }, []);
  if (!isUpdatePending || !downloadedUpdate?.updateId) return null;
  const { extra } = downloadedUpdate.manifest as { extra?: { expoClient?: { extra?: { news?: News } } } };
  return { id: downloadedUpdate.updateId, news: extra?.expoClient?.extra?.news?.[language] ?? [], start: restart };
}
