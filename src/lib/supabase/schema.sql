create extension if not exists "pgcrypto";

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  image_url text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete restrict,
  name text not null,
  slug text not null unique,
  short_description text,
  description text not null,
  image_url text,
  gallery_urls text[] not null default '{}',
  brand_name text,
  brand_logo_url text,
  sort_order integer not null default 0,
  is_featured boolean not null default false,
  show_in_catalog boolean not null default true,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.hero_slides (
  id uuid primary key default gen_random_uuid(),
  label text,
  title text not null,
  description text,
  primary_cta_label text,
  primary_cta_href text,
  secondary_cta_label text,
  secondary_cta_href text,
  background_image_url text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

with ordered_hero_slides as (
  select id, row_number() over (order by sort_order asc, created_at asc) as normalized_sort_order
  from public.hero_slides
)
update public.hero_slides
set sort_order = ordered_hero_slides.normalized_sort_order
from ordered_hero_slides
where public.hero_slides.id = ordered_hero_slides.id;

alter table if exists public.hero_slides
alter column sort_order set default 1;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'hero_slides_sort_order_positive_chk'
  ) then
    alter table public.hero_slides
    add constraint hero_slides_sort_order_positive_chk check (sort_order >= 1);
  end if;
end
$$;

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  short_description text,
  description text,
  image_url text,
  icon_name text,
  sort_order integer not null default 1,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

with ordered_services as (
  select id, row_number() over (order by sort_order asc, created_at asc) as normalized_sort_order
  from public.services
)
update public.services
set sort_order = ordered_services.normalized_sort_order
from ordered_services
where public.services.id = ordered_services.id;

alter table if exists public.services
alter column sort_order set default 1;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'services_sort_order_positive_chk'
  ) then
    alter table public.services
    add constraint services_sort_order_positive_chk check (sort_order >= 1);
  end if;
end
$$;

create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  phone text,
  whatsapp_phone text,
  email text,
  address text,
  google_maps_url text,
  google_maps_embed_url text,
  instagram_url text,
  logo_url text,
  updated_at timestamptz not null default now()
);

alter table if exists public.site_settings
add column if not exists google_maps_embed_url text;

alter table if exists public.site_settings
add column if not exists logo_url text;

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  email text,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.about_page (
  id uuid primary key default gen_random_uuid(),
  eyebrow text,
  title text not null,
  subtitle text,
  main_title text,
  main_description text,
  image_url text,
  image_alt text,
  highlight_title text,
  highlight_description text,
  feature_1_title text,
  feature_1_description text,
  feature_2_title text,
  feature_2_description text,
  feature_3_title text,
  feature_3_description text,
  feature_4_title text,
  feature_4_description text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table if exists public.about_page
add column if not exists image_overlay_text text;

create index if not exists categories_is_active_idx on public.categories(is_active);
create index if not exists categories_sort_order_idx on public.categories(sort_order);
create index if not exists products_category_id_idx on public.products(category_id);
create index if not exists products_is_active_idx on public.products(is_active);
create index if not exists products_show_in_catalog_idx on public.products(show_in_catalog);
create index if not exists products_sort_order_idx on public.products(sort_order);
create index if not exists hero_slides_is_active_idx on public.hero_slides(is_active);
create index if not exists hero_slides_sort_order_idx on public.hero_slides(sort_order);
create unique index if not exists hero_slides_sort_order_unique_idx on public.hero_slides(sort_order);
create index if not exists services_is_active_idx on public.services(is_active);
create index if not exists services_sort_order_idx on public.services(sort_order);
create unique index if not exists services_sort_order_unique_idx on public.services(sort_order);
create unique index if not exists site_settings_singleton_idx on public.site_settings ((true));
create index if not exists contact_messages_is_read_idx on public.contact_messages(is_read);
create index if not exists contact_messages_created_at_idx on public.contact_messages(created_at);
create index if not exists about_page_is_active_idx on public.about_page(is_active);
create unique index if not exists about_page_singleton_idx on public.about_page ((true));

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_categories_updated_at on public.categories;
create trigger set_categories_updated_at
before update on public.categories
for each row
execute function public.set_updated_at();

drop trigger if exists set_products_updated_at on public.products;
create trigger set_products_updated_at
before update on public.products
for each row
execute function public.set_updated_at();

drop trigger if exists set_hero_slides_updated_at on public.hero_slides;
create trigger set_hero_slides_updated_at
before update on public.hero_slides
for each row
execute function public.set_updated_at();

drop trigger if exists set_services_updated_at on public.services;
create trigger set_services_updated_at
before update on public.services
for each row
execute function public.set_updated_at();

drop trigger if exists set_site_settings_updated_at on public.site_settings;
create trigger set_site_settings_updated_at
before update on public.site_settings
for each row
execute function public.set_updated_at();

drop trigger if exists set_about_page_updated_at on public.about_page;
create trigger set_about_page_updated_at
before update on public.about_page
for each row
execute function public.set_updated_at();

-- Storage delete cleanup note:
-- Admin image replacement deletes old files from these public buckets after the DB update succeeds:
-- site-assets (logos/, about/), service-images, product-images, category-images, hero-images.
-- Ensure authenticated admin users have storage.objects delete permission for these buckets.
