// The owner's list of accounts. Who may read it stands in the account itself (`app_metadata.role`), which only the server can write.
export const PAGE = 50;
const DAY = 864e5;

/** `db` is given from outside, so that the whole path can be tested. */
export async function listAccounts({ authorization, page }, { db }, now = Date.now()) {
  const jwt = /^Bearer (.+)$/.exec(authorization ?? '')?.[1];
  const user = jwt ? await db.userOf(jwt) : null;
  if (!user) return { status: 401, body: { state: 'signed-out' } };
  if (user.app_metadata?.role !== 'admin') return { status: 403, body: { state: 'forbidden' } };
  const number = Math.max(1, Math.min(10_000, Math.trunc(Number(page)) || 1));
  const [{ users, total }, today, week] = await Promise.all([
    db.accounts(number, PAGE), db.activeSince(new Date(now - DAY).toISOString()), db.activeSince(new Date(now - 7 * DAY).toISOString()),
  ]);
  const ids = users.map(({ id }) => id);
  const [results, permissions] = ids.length ? await Promise.all([db.results(ids), db.permissions(ids)]) : [[], []];
  const resultOf = new Map(results.map((row) => [row.user_id, row]));
  const allowed = new Set(permissions.filter((row) => row.confirmed_at).map((row) => row.user_id));
  return { status: 200, body: {
    state: 'ok', total, today, week, more: number * PAGE < total,
    accounts: users.map((item) => {
      const { user_id: _, ...result } = resultOf.get(item.id) ?? {};
      const names = item.user_metadata ?? {};
      return {
        id: item.id, email: item.email ?? null, name: names.display_name ?? names.full_name ?? names.name ?? null,
        provider: item.app_metadata?.provider ?? null, joined: item.created_at, allowed: allowed.has(item.id),
        result: resultOf.has(item.id) ? result : null,
      };
    }),
  } };
}
