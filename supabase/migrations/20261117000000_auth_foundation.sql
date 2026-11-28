-- Draft only. Review and apply through an approved Supabase migration workflow.
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  legacy_honda_id text unique,
  legacy_admin_username text unique,
  role text not null check (role in ('sales', 'admin')),
  account_status text not null default 'inactive' check (account_status in ('active', 'inactive')),
  display_name text not null,
  dealer_code text,
  position_code text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_one_legacy_identity check (
    (role = 'sales' and legacy_honda_id is not null and legacy_admin_username is null)
    or (role = 'admin' and legacy_admin_username is not null and legacy_honda_id is null)
  )
);

create index profiles_role_status_idx on public.profiles (role, account_status);
create index profiles_dealer_idx on public.profiles (dealer_code) where dealer_code is not null;

create table public.auth_audit_logs (
  id bigint generated always as identity primary key,
  actor_user_id uuid references auth.users(id) on delete set null,
  target_user_id uuid references auth.users(id) on delete set null,
  event_type text not null check (length(trim(event_type)) > 0),
  request_id text,
  source text not null default 'nextjs',
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index auth_audit_created_idx on public.auth_audit_logs (created_at desc);
create index auth_audit_actor_created_idx on public.auth_audit_logs (actor_user_id, created_at desc);
create index auth_audit_event_created_idx on public.auth_audit_logs (event_type, created_at desc);

create or replace function public.is_active_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role = 'admin' and p.account_status = 'active'
  );
$$;
revoke all on function public.is_active_admin() from public;
grant execute on function public.is_active_admin() to authenticated;

alter table public.profiles enable row level security;
alter table public.auth_audit_logs enable row level security;
grant select on public.profiles to authenticated;
create policy profiles_read_self_or_admin on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_active_admin()));
grant select on public.auth_audit_logs to authenticated;
create policy auth_audit_read_admin on public.auth_audit_logs for select to authenticated
  using ((select public.is_active_admin()));
-- No client write policies: provision profiles and write audit events server-side only.
