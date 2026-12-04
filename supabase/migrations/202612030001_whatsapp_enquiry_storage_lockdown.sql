-- Public enquiry and appointment forms now prepare WhatsApp messages locally.
-- Keep existing stored records and admin read/update/delete access, but close
-- the unused public insert endpoint to prevent anonymous table spam.
drop policy if exists "public submit enquiries" on public.enquiries;
drop policy if exists "public submit pending enquiries" on public.enquiries;
drop policy if exists "public submit appointment requests" on public.appointments;
drop policy if exists "public submit appointments" on public.appointments;

revoke insert on table public.enquiries from anon, authenticated;
revoke insert on table public.appointments from anon, authenticated;
