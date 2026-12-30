import { cloud } from '@/state/cloud';

/** `asking`: the parent has not answered the letter yet. `unknown`: the server could not be asked. */
export type Consent = 'unknown' | 'asking' | 'given';
export type LetterState = 'sent' | 'wait' | 'confirmed' | 'no-email';

// On the web the site itself answers; a phone needs the whole address.
const SITE = process.env.EXPO_OS === 'web' ? '' : 'https://jajji-english.vercel.app';

/** `null` while no letter has been asked for. */
export async function loadConsent(userId: string): Promise<'asking' | 'given' | null> {
  const { data, error } = await cloud!.from('consents').select('confirmed_at').eq('user_id', userId).maybeSingle<{ confirmed_at: string | null }>();
  if (error) throw error;
  return data ? data.confirmed_at ? 'given' : 'asking' : null;
}

/** Sends the parent the letter with the link. The server limits how often. */
export async function sendConsentLetter(lang: 'uz' | 'ru'): Promise<LetterState> {
  const { data } = await cloud!.auth.getSession();
  const response = await fetch(`${SITE}/api/consent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${data.session?.access_token ?? ''}` },
    body: JSON.stringify({ lang }),
  });
  const { state } = await response.json() as { state: LetterState | 'error' | 'signed-out' };
  if (state === 'error' || state === 'signed-out') throw new Error(state);
  return state;
}
