/** A page is new with every loading; there is nothing to announce. */
export const useNewVersion = (_: string, __: () => boolean): { id: string; news: string[]; start: () => void } | null => null;
