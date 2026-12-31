import type { Stats } from './merge';
import { pass } from './pass';

/** An exam that was not passed: what went wrong has to be repeated, and the answers must have time to be forgotten. */
export type Failed = { id: string; at: string; missed: string[]; /** The mistakes were repeated. */ ready: boolean };
export const EXAM_WAIT = 60;
/** The session that repeats the mistakes of the last exam. */
export const FIX = 'fix-exam';

/** Whether an exam can be taken now, or what stands before it: the mistakes, or some minutes. */
export function examState({ exam }: Pick<Stats, 'exam'>, id: string, now = new Date()): { open: boolean; repeat: boolean; minutes: number } {
  if (pass.all || !exam || exam.id !== id) return { open: true, repeat: false, minutes: 0 };
  const passed = (now.getTime() - new Date(exam.at).getTime()) / 60_000;
  // A clock that was set back must not close the exam for longer than it says.
  const minutes = passed < 0 ? 0 : Math.max(0, Math.ceil(EXAM_WAIT - passed));
  return { open: exam.ready && !minutes, repeat: !exam.ready, minutes };
}
