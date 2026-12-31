-- Jajji English: the owner's page. Safe to run again. Replace the address; it must not be written into this public file.
grant select on public.progress to service_role;
update auth.users set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
  where email = 'OWNER_ADDRESS';
