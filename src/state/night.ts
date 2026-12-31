import { useSyncExternalStore } from 'react';

let chosen: boolean | null = null;
const listeners = new Set<() => void>();
const byClock = () => { const hour = new Date().getHours(); return hour >= 19 || hour < 7; };
const read = () => chosen ?? byClock();
const listen = (action: () => void) => { listeners.add(action); return () => { listeners.delete(action); }; };

/** Whether it is night in the kitten's house: by the clock of the device, until the learner changes it. The choice lasts until the app is closed. */
export const useNight = () => useSyncExternalStore(listen, read, () => false);
export const setNight = (night: boolean) => { chosen = night; listeners.forEach((action) => action()); };
