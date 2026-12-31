import { useEffect } from 'react';
import { AppState } from 'react-native';
import * as Updates from 'expo-updates';

type News = Partial<Record<string, string[]>>;
const HOUR = 3_600_000;
let checked = Date.now();

/** An app that stays open in the background for days asks for a new version when it comes back. */
function look() {
  if (!Updates.isEnabled || Date.now() - checked < HOUR) return;
  checked = Date.now();
  Updates.checkForUpdateAsync().then((found) => (found.isAvailable ? Updates.fetchUpdateAsync() : undefined)).catch(() => {});
}

/** A new version that has been downloaded, with what is new in it (`extra.news` in app.json). Without a touch it starts with the next opening of the app. */
export function useNewVersion(language: string): { id: string; news: string[]; start: () => void } | null {
  const { isUpdatePending, downloadedUpdate } = Updates.useUpdates();
  useEffect(() => {
    const listener = AppState.addEventListener('change', (state) => { if (state === 'active') look(); });
    return () => listener.remove();
  }, []);
  if (!isUpdatePending || !downloadedUpdate?.updateId) return null;
  const { extra } = downloadedUpdate.manifest as { extra?: { expoClient?: { extra?: { news?: News } } } };
  return { id: downloadedUpdate.updateId, news: extra?.expoClient?.extra?.news?.[language] ?? [], start: () => { void Updates.reloadAsync().catch(() => {}); } };
}
