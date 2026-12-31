import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, type User } from '@supabase/supabase-js';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import { emptySnapshot, initialStats, type Snapshot } from '@/data/merge';
import { readSnapshot } from '@/data/move';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY;
const isWeb = process.env.EXPO_OS === 'web';

/** A request without an answer ends after this long, so that a dead connection cannot hold the sync, or another tab, for ever. */
const PATIENCE_MS = 20_000;
const patientFetch: typeof fetch = (input, init) => {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), PATIENCE_MS);
  init?.signal?.addEventListener('abort', () => stop.abort());
  return fetch(input, { ...init, signal: stop.signal }).finally(() => clearTimeout(timer));
};

/** `null` when the app is built without a server address: everything then works without accounts. */
export const cloud = url && key ? createClient(url, key, {
  global: { fetch: patientFetch },
  auth: { storage: AsyncStorage, flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
}) : null;

export type { User };
export type Provider = 'google' | 'apple';
const providers: Provider[] = ['google', 'apple'];

/** Each way to sign in can be switched on and off on the server; its button is offered only while it works. */
export async function loadProviders(): Promise<Provider[]> {
  if (!url || !key) return [];
  const response = await fetch(`${url}/auth/v1/settings`, { headers: { apikey: key } });
  const settings = await response.json() as { external?: Partial<Record<Provider, boolean>> };
  return providers.filter((provider) => settings.external?.[provider] === true);
}

/** Google or Apple returns to the site with a one-time code in the address. Resolves to `null` when nobody came back; otherwise the address needs cleaning. */
export async function finishWebSignIn(): Promise<'signed-in' | 'failed' | null> {
  if (!cloud || !isWeb) return null;
  const params = new URLSearchParams(window.location.search);
  const code = params.get('code');
  if (!code) return params.has('error') ? 'failed' : null;
  // A code that was already used (the page was reloaded) fails here, and the saved session goes on.
  const done = await cloud.auth.exchangeCodeForSession(code).catch(() => null);
  return done && !done.error ? 'signed-in' : 'failed';
}

/** Opens Google's or Apple's own page. On the web the whole page leaves and comes back; returns false if the learner closed it. */
export async function openProvider(provider: Provider): Promise<boolean> {
  if (!cloud) return false;
  const redirectTo = isWeb ? `${window.location.origin}/` : Linking.createURL('/');
  const { data, error } = await cloud.auth.signInWithOAuth({
    provider,
    options: { redirectTo, skipBrowserRedirect: !isWeb, queryParams: provider === 'google' ? { prompt: 'select_account' } : undefined },
  });
  if (error) throw error;
  if (isWeb) return true;
  const result = await WebBrowser.openAuthSessionAsync(data.url!, redirectTo);
  if (result.type !== 'success') return false;
  const params = new URL(result.url).searchParams;
  const code = params.get('code');
  if (!code) throw new Error(params.get('error_description') ?? 'No sign-in code');
  const { error: failed } = await cloud.auth.exchangeCodeForSession(code);
  if (failed) throw failed;
  return true;
}

type Row = { data: Partial<Snapshot> | null; version: number };

export async function loadSnapshot(userId: string): Promise<{ data: Snapshot; version: number } | null> {
  const { data, error } = await cloud!.from('progress').select('data, version').eq('user_id', userId).maybeSingle<Row>();
  if (error) throw error;
  if (!data) return null;
  const saved = data.data ?? {};
  return { version: data.version, data: readSnapshot({ ...emptySnapshot, ...saved, stats: { ...initialStats, ...saved.stats } }) };
}

/** Saves over the version that was read; returns false when another device was faster. */
export async function saveSnapshot(userId: string, data: Snapshot, version: number | null): Promise<boolean> {
  if (version === null) {
    const { error } = await cloud!.from('progress').insert({ user_id: userId, data, version: 1 });
    if (error?.code === '23505') return false;
    if (error) throw error;
    return true;
  }
  const { data: rows, error } = await cloud!.from('progress').update({ data, version: version + 1 })
    .eq('user_id', userId).eq('version', version).select('version');
  if (error) throw error;
  return rows.length > 0;
}

export async function deleteCloudAccount() {
  const { error } = await cloud!.rpc('delete_account');
  if (error) throw error;
  // The user no longer exists on the server, so only the device has to forget the session.
  await cloud!.auth.signOut({ scope: 'local' });
}
