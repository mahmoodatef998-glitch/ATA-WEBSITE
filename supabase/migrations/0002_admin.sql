-- ATA website: admin (phase 5). Run after 0001_init.sql.
-- The admin signs in with ADMIN_USER / ADMIN_PASSWORD_HASH (env), not Supabase Auth, and
-- reads/writes through server code with the service-role key. RLS stays ON with no
-- policies, so anon/authenticated keys still see nothing.

-- Single env-based admin: assignee and actor are names, not auth.users ids.
alter table public.leads alter column assignee type text using assignee::text;
alter table public.admin_events alter column actor type text using actor::text;
create index if not exists leads_form_type_idx on public.leads (form_type);

-- Projects: sector + city as in the brief; updated_at for the admin list.
alter table public.projects
  add column if not exists sector     text,
  add column if not exists city       text,
  add column if not exists updated_at timestamptz not null default now();

-- Articles: FAQ pairs and an owner sign-off for ⚠️ regulatory/tariff articles.
alter table public.articles
  add column if not exists faq_en      jsonb not null default '[]'::jsonb,
  add column if not exists faq_ar      jsonb not null default '[]'::jsonb,
  add column if not exists reviewed_at timestamptz,
  add column if not exists reviewed_by text,
  add column if not exists updated_at  timestamptz not null default now();
-- A ⚠️ article cannot be published until someone records the owner's review.
alter table public.articles drop constraint if exists articles_review_before_publish;
alter table public.articles add constraint articles_review_before_publish
  check (not (published and needs_review and reviewed_at is null));

-- Price list: SKU is the import key (re-importing a list updates rows instead of duplicating them).
alter table public.price_list_items add column if not exists created_at timestamptz not null default now();
alter table public.price_list_items drop constraint if exists price_list_items_sku_key;
alter table public.price_list_items add constraint price_list_items_sku_key unique (sku);
create index if not exists price_list_items_brand_idx on public.price_list_items (brand);

-- SEO snapshots: page '' when the export has no page column, so (taken_on, query, page) stays unique.
update public.seo_snapshots set page = '' where page is null;
alter table public.seo_snapshots alter column page set default '';
alter table public.seo_snapshots alter column page set not null;
create index if not exists seo_snapshots_taken_idx on public.seo_snapshots (taken_on desc);

-- Same lock-down as 0001 for anything created above.
revoke all on all tables in schema public from anon, authenticated;

-- Project images: public read (they will appear on the public site), uploads only through
-- server-issued signed upload URLs, and the server checks magic bytes after upload.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('project-images', 'project-images', true, 10485760, array['image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
