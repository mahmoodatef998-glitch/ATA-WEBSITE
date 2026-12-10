-- ATA website: growth loop (phase 7). Run after 0002_admin.sql.
-- Written only by the cron routes and the admin (service-role key). RLS on, no policies.

-- Site-wide Search Console totals per day (dimension = date). The cron re-pulls the last
-- 90 days each run, so late GSC revisions overwrite earlier numbers.
create table if not exists public.seo_daily (
  day         date primary key,
  clicks      int not null default 0,
  impressions int not null default 0,
  ctr         numeric(6,4) not null default 0,
  position    numeric(6,2) not null default 0,
  updated_at  timestamptz not null default now()
);

-- One row per stored snapshot (seo_snapshots.taken_on): which 28-day window it covers and where it came from.
create table if not exists public.seo_runs (
  taken_on     date primary key,
  period_start date not null,
  period_end   date not null,
  rows         int not null default 0,
  source       text not null check (source in ('api', 'csv')),
  created_at   timestamptz not null default now()
);

-- Emails the cron sent (weekly routine, biweekly report). unique(kind, period_end) makes a re-run a no-op.
create table if not exists public.report_log (
  id           bigint generated always as identity primary key,
  kind         text not null check (kind in ('weekly', 'report')),
  period_start date not null,
  period_end   date not null,
  sent_at      timestamptz not null default now(),
  meta         jsonb,
  unique (kind, period_end)
);
create index if not exists report_log_kind_idx on public.report_log (kind, sent_at desc);

alter table public.seo_daily  enable row level security;
alter table public.seo_runs   enable row level security;
alter table public.report_log enable row level security;

revoke all on all tables in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;
