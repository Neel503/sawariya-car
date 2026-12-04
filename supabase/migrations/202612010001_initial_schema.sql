-- Sawariya Car Service Hub: Supabase schema
create extension if not exists pgcrypto;
create table if not exists public.admin_users (id uuid primary key references auth.users(id) on delete cascade, role text not null default 'admin' check (role in ('admin','editor')), created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.services (id uuid primary key default gen_random_uuid(), title text not null check (char_length(title) between 2 and 120), subtitle text not null default '' check (char_length(subtitle) <= 160), description text not null default '' check (char_length(description) <= 3000), image text not null default '', features jsonb not null default '[]'::jsonb, sort_order integer not null default 0, is_published boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.gallery (id uuid primary key default gen_random_uuid(), title text not null check (char_length(title) between 1 and 160), image_url text not null check (char_length(image_url) <= 2048), alt_text text not null default '' check (char_length(alt_text) <= 250), sort_order integer not null default 0, is_published boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.enquiries (id uuid primary key default gen_random_uuid(), name text not null check (char_length(name) between 2 and 100), phone text not null check (phone ~ '^[+0-9 ()-]{7,20}$'), service text not null check (char_length(service) between 1 and 120), message text not null default '' check (char_length(message) <= 2000), status text not null default 'new' check (status in ('new','read','replied','closed')), created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.appointments (id uuid primary key default gen_random_uuid(), name text not null check (char_length(name) between 2 and 100), phone text not null check (phone ~ '^[+0-9 ()-]{7,20}$'), car_brand text not null check (char_length(car_brand) between 1 and 60), car_model text not null check (char_length(car_model) between 1 and 60), service text not null check (char_length(service) between 1 and 120), preferred_date date not null check (preferred_date >= current_date), preferred_time time not null, message text not null default '' check (char_length(message) <= 2000), status text not null default 'pending' check (status in ('pending','confirmed','completed','cancelled')), created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.business_settings (key text primary key check (char_length(key) between 1 and 80), value text not null default '' check (char_length(value) <= 1000), created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.faqs (id uuid primary key default gen_random_uuid(), question text not null check (char_length(question) between 5 and 300), answer text not null check (char_length(answer) between 2 and 3000), sort_order integer not null default 0, is_published boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create index if not exists services_published_order_idx on public.services (is_published, sort_order);
create index if not exists gallery_published_order_idx on public.gallery (is_published, sort_order);
create index if not exists faqs_published_order_idx on public.faqs (is_published, sort_order);
create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_status_idx on public.enquiries (status);
create index if not exists appointments_created_at_idx on public.appointments (created_at desc);
create index if not exists appointments_date_status_idx on public.appointments (preferred_date, status);
create or replace function public.touch_updated_at() returns trigger language plpgsql set search_path = '' as $$ begin new.updated_at = now(); return new; end; $$;
do $$ declare t text; begin foreach t in array array['admin_users','services','gallery','enquiries','appointments','business_settings','faqs'] loop execute format('drop trigger if exists touch_updated_at on public.%I',t); execute format('create trigger touch_updated_at before update on public.%I for each row execute function public.touch_updated_at()',t); end loop; end $$;
create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = '' as $$ select exists (select 1 from public.admin_users where id = (select auth.uid()) and role in ('admin','editor')); $$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated, anon;
create or replace function public.is_owner() returns boolean language sql stable security definer set search_path = '' as $$ select exists (select 1 from public.admin_users where id = (select auth.uid()) and role = 'admin'); $$;
revoke all on function public.is_owner() from public;
grant execute on function public.is_owner() to authenticated, anon;
alter table public.admin_users enable row level security;
alter table public.services enable row level security;
alter table public.gallery enable row level security;
alter table public.enquiries enable row level security;
alter table public.appointments enable row level security;
alter table public.business_settings enable row level security;
alter table public.faqs enable row level security;
create policy "admins read admin profiles" on public.admin_users for select to authenticated using (id = (select auth.uid()) or public.is_owner());
create policy "owners manage admin profiles" on public.admin_users for all to authenticated using (public.is_owner()) with check (public.is_owner());
create policy "public read published services" on public.services for select to anon, authenticated using (is_published or public.is_admin());
create policy "admins manage services" on public.services for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "public read published gallery" on public.gallery for select to anon, authenticated using (is_published or public.is_admin());
create policy "admins manage gallery" on public.gallery for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "public submit enquiries" on public.enquiries for insert to anon, authenticated with check (true);
create policy "admins read enquiries" on public.enquiries for select to authenticated using (public.is_admin());
create policy "admins update enquiries" on public.enquiries for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins delete enquiries" on public.enquiries for delete to authenticated using (public.is_admin());
create policy "public submit appointment requests" on public.appointments for insert to anon, authenticated with check (status = 'pending');
create policy "admins read appointments" on public.appointments for select to authenticated using (public.is_admin());
create policy "admins update appointments" on public.appointments for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins delete appointments" on public.appointments for delete to authenticated using (public.is_admin());
create policy "public read business settings" on public.business_settings for select to anon, authenticated using (true);
create policy "admins manage business settings" on public.business_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "public read published faqs" on public.faqs for select to anon, authenticated using (is_published or public.is_admin());
create policy "admins manage faqs" on public.faqs for all to authenticated using (public.is_admin()) with check (public.is_admin());
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('site-media','site-media',true,10485760,array['image/jpeg','image/png','image/webp','image/avif']) on conflict(id) do update set public=true,file_size_limit=10485760,allowed_mime_types=array['image/jpeg','image/png','image/webp','image/avif'];
create policy "public read site media" on storage.objects for select to anon,authenticated using(bucket_id='site-media');
create policy "admins upload site media" on storage.objects for insert to authenticated with check(bucket_id='site-media' and public.is_admin());
create policy "admins update site media" on storage.objects for update to authenticated using(bucket_id='site-media' and public.is_admin()) with check(bucket_id='site-media' and public.is_admin());
create policy "admins delete site media" on storage.objects for delete to authenticated using(bucket_id='site-media' and public.is_admin());
insert into public.business_settings(key,value) values ('business_name','SAWARIYA CAR SERVICE HUB'),('contact_number',''),('whatsapp_number',''),('email',''),('address','Sagwara, Rajasthan, India'),('opening_hours','Contact us for current opening hours'),('instagram_url',''),('facebook_url','') on conflict(key) do nothing;
insert into public.services(title,subtitle,description,sort_order,image,features) values
 ('Car Washing','Foam Wash & Interior Cleaning','A careful, thorough clean that brings back that just-loved feeling.',1,'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=82','["Care from experienced hands","Clear, helpful guidance","A finish you can feel good about"]'),
 ('Detailing / Polish / Coating','Shine & Protection','Bring out the best in your paint with a finish made to last.',2,'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1000&q=82','["Paint care","Shine and protection","A finish you can feel good about"]'),
 ('3D Wheel Alignment / Balancing','Perfect Grip','A smoother drive starts with precise alignment and a balanced ride.',3,'https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1000&q=82','["Precise alignment","Balanced ride","Helpful guidance"]'),
 ('Tyre Sale / Fitting / Puncture','All Brands','The right tyres, fitted carefully and ready for the road ahead.',4,'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=82','["Tyre fitting","Puncture repair","All brands"]'),
 ('Accessories Sale','Seat Covers, Mats & More','A little more comfort and character for the journeys you take.',5,'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1000&q=82','["Seat covers","Mats and more","Friendly recommendations"]'),
 ('Car Service / Repair','Full Checkup','Straightforward care to keep your car running at its best.',6,'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1000&q=82','["Full checkup","Repair support","Clear communication"]'),
 ('Alloy Wheel / Denting Painting','Like New Look','Thoughtful restoration for the details that make your car yours.',7,'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=82','["Alloy wheel care","Denting","Painting"]'),
 ('Customer Care / Billing','Easy & Transparent','A welcoming team and clear communication at every step.',8,'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1000&q=82','["Friendly help","Transparent billing","Easy communication"]') on conflict do nothing;
insert into public.faqs(question,answer,sort_order) values ('Which services do you offer?','From a careful foam wash and interior cleaning to detailing, wheel alignment, tyres, accessories and repair, we are here to help with the complete care of your car.',1),('How do I request an appointment?','Choose Book an appointment and share your details and preferred time. Your request is not confirmed until our team gets back to you.',2),('Can I enquire before visiting?','Absolutely. Send us a message through the contact form and our team will follow up using the details you share.',3),('Where are you located?','We are in Sagwara, Rajasthan. Contact us for directions and visit information.',4) on conflict do nothing;
