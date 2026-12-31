/** `easy`: four words at a time, with pictures and sounds. `full`: a whole topic, with writing and longer sentences. */
export type Style = 'easy' | 'full';

/** Stars of the daily goal. */
export const dailyGoal: Record<Style, number> = { easy: 20, full: 25 };
/** New lessons in a day; after them the app suggests a rest. */
export const DAILY_LESSONS = 3;
