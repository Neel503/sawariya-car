-- Keep the official public business name consistent with the website branding.
insert into public.business_settings(key, value)
values ('business_name', 'SAWARIYA CAR SERVICE HUB')
on conflict (key) do update
set value = excluded.value;
