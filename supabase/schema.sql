-- Jajji English: one row of learning results per account. Safe to run again.
create table if not exists public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null check (jsonb_typeof(data) = 'object' and pg_column_size(data) < 200000),
  version integer not null default 1,
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;
revoke all on public.progress from anon, authenticated;
grant select, insert, update, delete on public.progress to authenticated;

drop policy if exists "own row" on public.progress;
create policy "own row" on public.progress for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create or replace function public.touch_progress() returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists touch_progress on public.progress;
create trigger touch_progress before update on public.progress for each row execute function public.touch_progress();

-- Removes the signed-in user; the results go with it (on delete cascade).
create or replace function public.delete_account() returns void language sql security definer set search_path = '' as $$
  delete from auth.users where id = (select auth.uid());
$$;
revoke all on function public.delete_account() from public, anon;
grant execute on function public.delete_account() to authenticated;
