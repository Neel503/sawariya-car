-- Add optional service pricing and gallery categories/order controls.
alter table public.services
  add column if not exists price_label text not null default '';

alter table public.gallery
  add column if not exists category text not null default 'General';

-- Customer reviews are created only by authorized admins; no sample reviews are inserted.
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null check (char_length(customer_name) between 2 and 100),
  customer_label text not null default '' check (char_length(customer_label) <= 120),
  service text not null default '' check (char_length(service) <= 120),
  content text not null check (char_length(content) between 8 and 2000),
  rating smallint check (rating between 1 and 5),
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists reviews_published_order_idx
  on public.reviews (is_published, sort_order, created_at desc);

drop trigger if exists touch_updated_at on public.reviews;
create trigger touch_updated_at before update on public.reviews
  for each row execute function public.touch_updated_at();

alter table public.reviews enable row level security;
drop policy if exists "public read published reviews" on public.reviews;
create policy "public read published reviews" on public.reviews
  for select to anon, authenticated using (is_published or public.is_admin());
drop policy if exists "admins manage reviews" on public.reviews;
create policy "admins manage reviews" on public.reviews
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select on public.reviews to anon, authenticated;
grant insert, update, delete on public.reviews to authenticated;

-- Keep the existing status values valid while adding the requested Pending/Completed workflow.
alter table public.enquiries drop constraint if exists enquiries_status_check;
update public.enquiries set status='pending' where status='new';
alter table public.enquiries alter column status set default 'pending';
alter table public.enquiries add constraint enquiries_status_check
  check (status in ('pending','completed','new','read','replied','closed'));
drop policy if exists "public submit enquiries" on public.enquiries;
create policy "public submit pending enquiries" on public.enquiries
  for insert to anon, authenticated with check (status='pending');

-- Add settings consumed by the existing site. Existing links remain the fallback when blank.
insert into public.business_settings(key,value) values
  ('maps_url',''),
  ('logo_url','')
on conflict(key) do nothing;
