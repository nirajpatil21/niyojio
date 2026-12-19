begin;

create schema if not exists niyojio_private;
revoke all on schema niyojio_private from public;
grant usage on schema niyojio_private to authenticated, anon;

create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('student','business','admin')),
  active boolean not null default true,
  alerts_enabled boolean not null default true,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.student_profiles (
  user_id uuid primary key references public.users(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 100),
  summary text not null default '' check (char_length(summary) <= 2000),
  education text not null default '' check (char_length(education) <= 300),
  skills text[] not null default '{}' check (cardinality(skills) <= 25 and char_length(array_to_string(skills, ',')) <= 750),
  portfolio_url text not null default '' check (portfolio_url = '' or (char_length(portfolio_url) <= 600 and portfolio_url ~ '^https://[^[:space:]]+$')),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.business_profiles (
  user_id uuid primary key references public.users(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 100),
  summary text not null default '' check (char_length(summary) <= 2000),
  website_url text not null default '' check (website_url = '' or (char_length(website_url) <= 600 and website_url ~ '^https://[^[:space:]]+$')),
  verification text not null default 'unverified' check (verification in ('unverified','pending','verified','rejected')),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.project_categories (
  slug text primary key, label text not null unique, enabled boolean not null default true,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
insert into public.project_categories(slug,label) values
  ('technology','Technology'),('data','Data & Analytics'),('design','Design'),('marketing','Marketing'),('research','Research'),('operations','Business & Operations');
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.business_profiles(user_id),
  category_slug text not null references public.project_categories(slug),
  company text not null,
  title text not null check (char_length(btrim(title)) between 3 and 90),
  description text not null check (char_length(btrim(description)) between 10 and 5000),
  skills text[] not null check (cardinality(skills) between 1 and 15 and char_length(array_to_string(skills, ',')) <= 500),
  stipend_paise bigint not null check (stipend_paise between 100 and 100000000),
  duration_weeks integer not null check (duration_weeks between 1 and 12),
  deadline timestamptz not null,
  positions integer not null check (positions between 1 and 100),
  filled_positions integer not null default 0 check (filled_positions between 0 and positions),
  available boolean generated always as (filled_positions < positions) stored,
  experience text not null check (experience in ('beginner','intermediate','advanced')),
  work_mode text not null check (work_mode in ('Remote','On-site','Hybrid')),
  status text not null default 'open' check (status in ('open','closed','completed','moderated')),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index projects_owner_idx on public.projects(business_id,created_at desc);
create index projects_marketplace_idx on public.projects(status,category_slug,created_at desc);
create index projects_skills_idx on public.projects using gin(skills);
create table public.applications (
  id uuid primary key default gen_random_uuid(), project_id uuid not null references public.projects(id),
  student_id uuid not null references public.student_profiles(user_id),
  applicant_name text not null, note text not null check (char_length(btrim(note)) between 1 and 500),
  status text not null default 'submitted' check (status in ('submitted','accepted','declined','completed')),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(), unique(project_id,student_id)
);
create index applications_student_idx on public.applications(student_id,created_at desc);
create table public.contracts (
  id uuid primary key default gen_random_uuid(), application_id uuid not null unique references public.applications(id),
  project_id uuid not null references public.projects(id), business_id uuid not null references public.business_profiles(user_id),
  student_id uuid not null references public.student_profiles(user_id), student_name text not null, company text not null,
  stipend_paise bigint not null check (stipend_paise > 0), commission_bps integer not null check (commission_bps between 0 and 10000),
  status text not null default 'active' check (status in ('active','submitted','approved','settled','cancelled')),
  delivery_note text check (char_length(delivery_note) <= 2000),
  delivered_at timestamptz, approved_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index contracts_business_idx on public.contracts(business_id,created_at desc);
create index contracts_student_idx on public.contracts(student_id,created_at desc);
create index contracts_project_idx on public.contracts(project_id,status);
create table public.milestones (
  id uuid primary key default gen_random_uuid(), contract_id uuid not null references public.contracts(id),
  title text not null check (char_length(btrim(title)) between 1 and 120), due_at timestamptz,
  status text not null default 'pending' check (status in ('pending','submitted','approved')),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index milestones_contract_idx on public.milestones(contract_id);
create table public.messages (
  id uuid primary key default gen_random_uuid(), contract_id uuid not null references public.contracts(id),
  sender_id uuid not null references public.users(id), body text not null check (char_length(btrim(body)) between 1 and 2000),
  read_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index messages_contract_idx on public.messages(contract_id,created_at desc);
create index messages_sender_idx on public.messages(sender_id,created_at desc);
create table public.notifications (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references public.users(id) on delete cascade,
  kind text not null check (kind in ('application','hiring','delivery','payment','deadline','message')),
  title text not null check (char_length(title) <= 180), read_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index notifications_user_idx on public.notifications(user_id,created_at desc);
create table public.payments (
  id uuid primary key default gen_random_uuid(), contract_id uuid not null references public.contracts(id),
  provider_order_id text unique, provider_payment_id text unique,
  status text not null default 'pending' check (status in ('pending','captured','failed','refunded','partially_refunded')),
  currency text not null default 'INR' check (currency = 'INR'),
  amount_paise bigint not null check (amount_paise > 0),
  commission_paise bigint not null check (commission_paise between 0 and amount_paise),
  refunded_paise bigint not null default 0 check (refunded_paise between 0 and amount_paise),
  captured_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index payments_contract_idx on public.payments(contract_id);
create unique index payments_current_order_idx on public.payments(contract_id) where status in ('pending','captured','partially_refunded');
create table public.reviews (
  id uuid primary key default gen_random_uuid(), contract_id uuid not null references public.contracts(id),
  author_id uuid not null references public.users(id), rating integer not null check (rating between 1 and 5),
  body text not null check (char_length(btrim(body)) between 1 and 2000),
  moderation text not null default 'pending' check (moderation in ('pending','published','hidden')),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(), unique(contract_id,author_id)
);
create table public.certificates (
  id uuid primary key default gen_random_uuid(), contract_id uuid not null unique references public.contracts(id),
  verification_id uuid not null unique default gen_random_uuid(),
  revoked_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.saved_projects (
  student_id uuid not null references public.student_profiles(user_id) on delete cascade,
  project_id uuid not null references public.projects(id) on delete cascade,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(), primary key(student_id,project_id)
);
create table public.reports (
  id uuid primary key default gen_random_uuid(), reporter_id uuid not null references public.users(id),
  project_id uuid references public.projects(id), contract_id uuid references public.contracts(id),
  reason text not null check (char_length(btrim(reason)) between 1 and 2000),
  status text not null default 'open' check (status in ('open','under_review','resolved','dismissed')),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  check ((project_id is null) <> (contract_id is null))
);
create index reports_reporter_idx on public.reports(reporter_id,created_at desc);
create table public.platform_settings (
  id boolean primary key default true check (id), commission_bps integer not null default 1000 check (commission_bps between 0 and 10000),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
insert into public.platform_settings default values;

create function niyojio_private.touch_updated() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at := now(); return new; end $$;
do $$
declare item text;
begin
  foreach item in array array['users','student_profiles','business_profiles','projects','project_categories','applications','contracts','milestones','messages','notifications','payments','reviews','certificates','saved_projects','reports','platform_settings'] loop
    execute format('alter table public.%I enable row level security',item);
    execute format('revoke all on public.%I from public, anon, authenticated',item);
    execute format('grant all on public.%I to service_role',item);
    execute format('create trigger touch_updated before update on public.%I for each row execute function niyojio_private.touch_updated()',item);
  end loop;
end $$;

create function niyojio_private.signup() returns trigger language plpgsql security definer set search_path = '' as $$
declare chosen text := new.raw_user_meta_data->>'niyojio_role'; display_name text := btrim(coalesce(new.raw_user_meta_data->>'display_name',''));
begin
  -- Auth-only identities (including operator-provisioned admins) have no marketplace access by default.
  if not coalesce(new.raw_user_meta_data ? 'niyojio_role',false) and not coalesce(new.raw_user_meta_data ? 'display_name',false) then return new; end if;
  if chosen is null or chosen not in ('student','business') or char_length(display_name) not between 2 and 100 then
    raise exception using errcode='22023',message='A valid marketplace role and display name are required';
  end if;
  insert into public.users(id,role) values(new.id,chosen);
  if chosen = 'student' then insert into public.student_profiles(user_id,name) values(new.id,display_name);
  else insert into public.business_profiles(user_id,name) values(new.id,display_name); end if;
  return new;
end $$;
create trigger niyojio_profile_after_signup after insert on auth.users for each row execute function niyojio_private.signup();

create function niyojio_private.role() returns text language sql stable security definer set search_path = '' as $$
  select role from public.users where id = (select auth.uid()) and active
$$;
create function niyojio_private.owns_project(target uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.projects where id = target and business_id = (select auth.uid())) and coalesce(niyojio_private.role() = 'business',false)
$$;
create function niyojio_private.project_applicant(target uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.applications where project_id = target and student_id = (select auth.uid())) and coalesce(niyojio_private.role() = 'student',false)
$$;
create function niyojio_private.contract_party(target uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.contracts where id = target and (
    (business_id = (select auth.uid()) and niyojio_private.role() = 'business') or
    (student_id = (select auth.uid()) and niyojio_private.role() = 'student')
  ))
$$;
create function niyojio_private.active_business(target uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.users where id=target and role='business' and active)
$$;
revoke execute on all functions in schema niyojio_private from public, anon, authenticated;
grant execute on function niyojio_private.role(),niyojio_private.owns_project(uuid),niyojio_private.project_applicant(uuid),niyojio_private.contract_party(uuid) to authenticated;
grant execute on function niyojio_private.active_business(uuid) to anon,authenticated;

grant select on public.project_categories,public.projects to anon,authenticated;
grant select on public.users,public.student_profiles,public.business_profiles,public.applications,public.contracts,public.milestones,public.messages,public.notifications,public.payments,public.reviews,public.certificates,public.saved_projects,public.reports,public.platform_settings to authenticated;
grant update(alerts_enabled) on public.users to authenticated;
grant update(name,summary,education,skills,portfolio_url) on public.student_profiles to authenticated;
grant update(name,summary,website_url) on public.business_profiles to authenticated;
grant insert(student_id,project_id),delete on public.saved_projects to authenticated;

create policy account_read on public.users for select to authenticated using (id = (select auth.uid()) or (select niyojio_private.role()) = 'admin');
create policy account_preferences on public.users for update to authenticated using (id = (select auth.uid()) and active) with check (id = (select auth.uid()) and active);
create policy student_profile_read on public.student_profiles for select to authenticated using (user_id = (select auth.uid()) and (select niyojio_private.role()) = 'student' or (select niyojio_private.role()) = 'admin' or exists(select 1 from public.applications a where a.student_id = user_id and niyojio_private.owns_project(a.project_id)));
create policy student_profile_edit on public.student_profiles for update to authenticated using (user_id = (select auth.uid()) and (select niyojio_private.role()) = 'student') with check (user_id = (select auth.uid()) and (select niyojio_private.role()) = 'student');
create policy business_profile_read on public.business_profiles for select to authenticated using (user_id = (select auth.uid()) and (select niyojio_private.role()) = 'business' or (select niyojio_private.role()) = 'admin');
create policy business_profile_edit on public.business_profiles for update to authenticated using (user_id = (select auth.uid()) and (select niyojio_private.role()) = 'business') with check (user_id = (select auth.uid()) and (select niyojio_private.role()) = 'business');
create policy category_public on public.project_categories for select to anon,authenticated using (enabled);
create policy projects_public on public.projects for select to anon,authenticated using (status = 'open' and deadline > now() and available and niyojio_private.active_business(business_id));
create policy projects_private on public.projects for select to authenticated using ((select niyojio_private.role()) = 'admin' or niyojio_private.owns_project(id) or niyojio_private.project_applicant(id));
create policy application_read on public.applications for select to authenticated using ((student_id = (select auth.uid()) and (select niyojio_private.role()) = 'student') or niyojio_private.owns_project(project_id) or (select niyojio_private.role()) = 'admin');
create policy contract_read on public.contracts for select to authenticated using (niyojio_private.contract_party(id) or (select niyojio_private.role()) = 'admin');
create policy milestones_read on public.milestones for select to authenticated using (niyojio_private.contract_party(contract_id) or (select niyojio_private.role()) = 'admin');
create policy messages_read on public.messages for select to authenticated using (niyojio_private.contract_party(contract_id));
create policy notifications_read on public.notifications for select to authenticated using (user_id = (select auth.uid()) and (select niyojio_private.role()) is not null);
create policy payments_read on public.payments for select to authenticated using (niyojio_private.contract_party(contract_id) or (select niyojio_private.role()) = 'admin');
create policy reviews_read on public.reviews for select to authenticated using (niyojio_private.contract_party(contract_id) or (select niyojio_private.role()) = 'admin');
create policy certificates_read on public.certificates for select to authenticated using (niyojio_private.contract_party(contract_id) or (select niyojio_private.role()) = 'admin');
create policy saved_projects_read on public.saved_projects for select to authenticated using (student_id = (select auth.uid()) and (select niyojio_private.role()) = 'student');
create policy saved_projects_add on public.saved_projects for insert to authenticated with check (student_id = (select auth.uid()) and (select niyojio_private.role()) = 'student' and exists(select 1 from public.projects p where p.id = project_id and p.status = 'open' and p.deadline > now() and p.available and niyojio_private.active_business(p.business_id)));
create policy saved_projects_remove on public.saved_projects for delete to authenticated using (student_id = (select auth.uid()) and (select niyojio_private.role()) = 'student');
create policy reports_read on public.reports for select to authenticated using ((reporter_id = (select auth.uid()) and (select niyojio_private.role()) is not null) or (select niyojio_private.role()) = 'admin');
create policy settings_read on public.platform_settings for select to authenticated using ((select niyojio_private.role()) = 'admin');

-- A private bucket is provisioned but resume uploads are not yet enabled in the UI.
-- Use object paths beginning with the student's Auth UUID. No cross-account reads.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('niyojio-resumes','niyojio-resumes',false,5242880,array['application/pdf'])
on conflict (id) do update set public=false,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;
create policy niyojio_resume_read on storage.objects for select to authenticated using
  (bucket_id = 'niyojio-resumes' and (storage.foldername(name))[1] = (select auth.uid())::text and (select niyojio_private.role()) = 'student');
create policy niyojio_resume_insert on storage.objects for insert to authenticated with check
  (bucket_id = 'niyojio-resumes' and (storage.foldername(name))[1] = (select auth.uid())::text and lower(storage.extension(name)) = 'pdf' and (select niyojio_private.role()) = 'student');
create policy niyojio_resume_delete on storage.objects for delete to authenticated using
  (bucket_id = 'niyojio-resumes' and (storage.foldername(name))[1] = (select auth.uid())::text and (select niyojio_private.role()) = 'student');
commit;
