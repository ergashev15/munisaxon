import type { Done } from '@/data/curriculum';
import { cloud } from '@/state/cloud';

const SITE = process.env.EXPO_OS === 'web' ? '' : 'https://jajji-english.vercel.app';

/** What an account has saved, without the parts the page does not show. */
export type Result = {
  updated_at: string; progress: Record<string, number> | null; start: Partial<Record<string, string>> | null;
  stories: Record<string, boolean> | null; dialogues: Record<string, boolean> | null; games: Record<string, number> | null; difficult: string[] | null;
  xp: number | null; streak: number | null; lastDay: string | null;
};
export type Learner = { id: string; email: string | null; name: string | null; provider: string | null; joined: string; allowed: boolean; result: Result | null };
export type Accounts = { total: number; today: number; week: number; more: boolean; accounts: Learner[] };

export const doneOf = (result: Result): Done => ({ progress: result.progress ?? {}, stats: { stories: result.stories ?? {}, dialogues: result.dialogues ?? {} } });

/** The server answers only the owner. */
export async function loadAccounts(page: number): Promise<Accounts> {
  const { data } = await cloud!.auth.getSession();
  const response = await fetch(`${SITE}/api/admin?page=${page}`, { headers: { Authorization: `Bearer ${data.session?.access_token ?? ''}` } });
  if (!response.ok) throw new Error(String(response.status));
  return await response.json() as Accounts;
}
