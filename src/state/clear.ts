import { clearTo } from '@/data/session';
import { useProgress } from '@/state/progress';

/** Tells whether the learner has met every word of an English text. What is not met yet is shown in the learner's own language only. */
export function useClear() {
  const { progress, stats } = useProgress();
  return clearTo(progress, stats.reviewSchedule);
}
