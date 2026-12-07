-- ATA website: initial schema.
-- Run in a NEW Supabase project (not the sister site's). Then, in the dashboard:
--   Authentication → Sign In / Providers: turn OFF "Allow new users to sign up".
--   Create admin users by invitation only.
-- Every table has RLS ON and NO policies for anon/authenticated: the public site
-- writes only through server routes with the service-role key (server-only env).
-- Admin access (phase 5) gets explicit policies keyed to an admin allow-list.

create extension if not exists pgcrypto;

-- ------------------------------------------------------------------ leads
create table public.leads (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  locale        text not null check (locale in ('en','ar')),
  source_page   text not null,
  form_type     text not null check (form_type in ('rfq','contact','calculator','panel_builder','generator','callback')),
  name          text not null,
  company       text,
  email         text not null,
  phone         text not null,
  country       text,
  city          text,
  message       text,
  payload       jsonb not null default '{}'::jsonb,
  utm           jsonb,
  referrer      text,
  ip_hash       text,
  status        text not null default 'new' check (status in ('new','contacted','quoted','won','lost','spam')),
  assignee      uuid,
  notes         text,
  updated_at    timestamptz not null default now()
);
create index leads_created_at_idx on public.leads (created_at desc);
create index leads_status_idx on public.leads (status);

create table public.lead_files (
  id            uuid primary key default gen_random_uuid(),
  lead_id       uuid not null references public.leads(id) on delete cascade,
  created_at    timestamptz not null default now(),
  path          text not null unique,           -- storage path in bucket lead-files
  original_name text not null,
  mime          text not null,
  size          bigint not null check (size > 0 and size <= 20971520),
  sha256        text not null
);
create index lead_files_lead_idx on public.lead_files (lead_id);

-- ------------------------------------------------------------- click logs
create table public.whatsapp_clicks (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  page       text not null,
  label      text,
  locale     text,
  utm        jsonb
);
create table public.call_clicks (like public.whatsapp_clicks including all);
create index whatsapp_clicks_created_idx on public.whatsapp_clicks (created_at desc);
create index call_clicks_created_idx on public.call_clicks (created_at desc);

-- ------------------------------------------------------- content (phase 4+)
create table public.projects (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  slug         text not null unique,
  title_en     text not null,
  title_ar     text not null,
  summary_en   text,
  summary_ar   text,
  body_en      text,
  body_ar      text,
  emirate      text,
  scope        text[],
  images       text[],
  client_named boolean not null default false,  -- only true with written client approval
  published    boolean not null default false,
  published_at timestamptz
);

create table public.articles (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  slug          text not null unique,
  title_en      text not null,
  title_ar      text not null,
  description_en text,
  description_ar text,
  body_en       text,
  body_ar       text,
  needs_review  boolean not null default false,  -- ⚠️ regulatory/tariff content: owner sign-off before publish
  published     boolean not null default false,
  published_at  timestamptz
);

-- Prices: admin only. Never rendered on the public site, never in git.
create table public.price_list_items (
  id          uuid primary key default gen_random_uuid(),
  updated_at  timestamptz not null default now(),
  sku         text,
  brand       text,
  description text not null,
  unit        text,
  cost        numeric(14,2),
  price       numeric(14,2),
  currency    text not null default 'AED',
  valid_until date,
  notes       text
);

-- ----------------------------------------------------------- security
-- Rate-limit hits (pruned after 2 days).
create table public.form_hits (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  ip_hash    text not null,
  route      text not null
);
create index form_hits_lookup_idx on public.form_hits (ip_hash, route, created_at desc);

-- Salted IP hashes only (no raw IPs).
create table public.blocked_ips (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  ip_hash    text not null,
  reason     text,
  expires_at timestamptz
);
create index blocked_ips_hash_idx on public.blocked_ips (ip_hash);

create table public.admin_events (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  actor      uuid,
  action     text not null,       -- login_ok, login_fail, lead_view, file_view, export, …
  target     text,
  ip_hash    text,
  meta       jsonb
);
create index admin_events_created_idx on public.admin_events (created_at desc);

create table public.seo_snapshots (
  id          bigint generated always as identity primary key,
  taken_on    date not null,
  query       text not null,
  page        text,
  locale      text,
  clicks      integer,
  impressions integer,
  ctr         numeric(6,4),
  position    numeric(6,2),
  unique (taken_on, query, page)
);

-- --------------------------------------------------------------- RLS
alter table public.leads            enable row level security;
alter table public.lead_files       enable row level security;
alter table public.whatsapp_clicks  enable row level security;
alter table public.call_clicks      enable row level security;
alter table public.projects         enable row level security;
alter table public.articles         enable row level security;
alter table public.price_list_items enable row level security;
alter table public.form_hits        enable row level security;
alter table public.blocked_ips      enable row level security;
alter table public.admin_events     enable row level security;
alter table public.seo_snapshots    enable row level security;

-- Belt and braces: no table privileges for the public roles at all.
revoke all on all tables in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke all on sequences from anon, authenticated;

-- ------------------------------------------------------ rate limit RPC
-- Records a hit and returns true if the caller is still within both limits.
create or replace function public.rate_limit_hit(p_ip_hash text, p_route text, p_per_minute int, p_per_day int)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  n_min int;
  n_day int;
begin
  insert into form_hits (ip_hash, route) values (p_ip_hash, p_route);
  select count(*) filter (where created_at > now() - interval '1 minute'),
         count(*)
    into n_min, n_day
    from form_hits
   where ip_hash = p_ip_hash and route = p_route and created_at > now() - interval '1 day';
  return n_min <= p_per_minute and n_day <= p_per_day;
end;
$$;
revoke all on function public.rate_limit_hit(text, text, int, int) from public, anon, authenticated;
grant execute on function public.rate_limit_hit(text, text, int, int) to service_role;

-- -------------------------------------------------------------- storage
-- Private bucket for uploads. No storage.objects policies for anon: uploads use
-- server-issued signed upload URLs; reads use 10-minute signed URLs (admin only).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'lead-files', 'lead-files', false, 20971520,
  array[
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'image/png', 'image/jpeg', 'image/webp',
    -- DWG: browsers report many types (or none → octet-stream); keep in sync with ALLOWED in src/lib/security/upload-sniff.ts
    'image/vnd.dwg', 'application/acad', 'application/x-acad', 'application/autocad_dwg', 'image/x-dwg', 'application/dwg', 'application/octet-stream'
  ]
)
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- ------------------------------------------------------------ housekeeping
-- Schedule with pg_cron (Database → Extensions → pg_cron), daily:
--   select cron.schedule('prune-form-hits', '15 3 * * *', $$delete from public.form_hits where created_at < now() - interval '2 days'$$);
--   select cron.schedule('prune-blocks',    '20 3 * * *', $$delete from public.blocked_ips where expires_at < now()$$);
-- Orphan uploads (files under pending/ older than 24 h with no lead_files row) are
-- removed by the admin cleanup job (phase 5), because storage deletes must go
-- through the Storage API, not SQL.
