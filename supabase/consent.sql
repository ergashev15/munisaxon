-- Jajji English: a parent's permission for each account. Safe to run again.
-- 1) Run this file first. 2) Run consent-gate.sql only when no version of the app without the permission is in use.
create table if not exists public.consents (
  user_id uuid primary key references auth.users (id) on delete cascade,
  notice text not null,
  lang text not null check (lang in ('uz', 'ru')),
  requested_at timestamptz not null default now(),
  sent_at timestamptz,
  sends integer not null default 0,
  confirmed_at timestamptz
);

alter table public.consents enable row level security;
-- The app may only read its own row; everything else is done by the server.
revoke all on public.consents from anon, authenticated;
grant select on public.consents to authenticated;
grant all on public.consents to service_role;
drop policy if exists "own consent" on public.consents;
create policy "own consent" on public.consents for select to authenticated using ((select auth.uid()) = user_id);

-- Decides in one step whether a letter may go out: one a minute and five a day for each account.
create or replace function public.claim_consent_mail(p_user uuid, p_notice text, p_lang text) returns text
language plpgsql security definer set search_path = '' as $$
declare r public.consents;
begin
  insert into public.consents (user_id, notice, lang) values (p_user, p_notice, p_lang) on conflict (user_id) do nothing;
  select * into r from public.consents where user_id = p_user for update;
  if r.confirmed_at is not null then return 'confirmed'; end if;
  if r.sent_at > now() - interval '1 minute' then return 'wait'; end if;
  if r.sent_at > now() - interval '1 day' and r.sends >= 5 then return 'wait'; end if;
  update public.consents set notice = p_notice, lang = p_lang, sent_at = now(),
    sends = case when r.sent_at > now() - interval '1 day' then r.sends + 1 else 1 end
    where user_id = p_user;
  return 'send';
end $$;

-- Returns true only the first time, so that the second letter goes out once.
create or replace function public.confirm_consent(p_user uuid) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  update public.consents set confirmed_at = now() where user_id = p_user and confirmed_at is null;
  return found;
end $$;

-- Accounts that no parent has confirmed within 7 days are removed with everything in them.
create or replace function public.drop_unconfirmed() returns integer
language plpgsql security definer set search_path = '' as $$
declare n integer;
begin
  delete from auth.users u using public.consents c
    where c.user_id = u.id and c.confirmed_at is null and c.requested_at < now() - interval '7 days';
  get diagnostics n = row_count;
  return n;
end $$;

revoke all on function public.claim_consent_mail(uuid, text, text), public.confirm_consent(uuid), public.drop_unconfirmed() from public, anon, authenticated;
grant execute on function public.claim_consent_mail(uuid, text, text), public.confirm_consent(uuid), public.drop_unconfirmed() to service_role;
