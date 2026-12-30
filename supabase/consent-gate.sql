-- Results are accepted and shown only after a parent has confirmed. Versions without the permission can no longer save after this.
drop policy if exists "own row" on public.progress;
create policy "own row" on public.progress for all to authenticated
  using ((select auth.uid()) = user_id and exists (select 1 from public.consents c where c.user_id = (select auth.uid()) and c.confirmed_at is not null))
  with check ((select auth.uid()) = user_id and exists (select 1 from public.consents c where c.user_id = (select auth.uid()) and c.confirmed_at is not null));
