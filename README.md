# SAWARIYA CAR SERVICE HUB

Existing site plus a secure, responsive admin workspace. The project uses Vite, plain JavaScript, Supabase Auth, Postgres, Row Level Security (RLS), and Supabase Storage. It was extended in place; no additional frontend framework or paid service is required.

## Admin architecture

- Public routes and `/admin` live in the existing single page app in `src/main.js`.
- The Supabase browser client uses only `VITE_SUPABASE_URL` and the publishable/anon key. RLS controls access to private data.
- SQL tables, constraints, storage policies, and admin roles are in `supabase/migrations/`, applied in filename order.
- `services`, `gallery`, `reviews`, `business_settings`, and FAQs are managed by the existing dashboard. Both public contact enquiries and appointment requests open prefilled WhatsApp messages directly; neither form stores submissions in the website or Supabase.

## Set up Supabase

1. Create a Supabase project at [supabase.com](https://supabase.com) and wait for its database to finish provisioning.
2. In **Project Settings → API**, copy the Project URL and the publishable/anon key. Do not copy the `service_role` key into this website.
3. Open **SQL Editor** and run every file in `supabase/migrations/` in filename order: `202612010001`, `202612010002`, `202612020003`, `202612020004`, `202612020005`, then `202612030001`. The later migrations add reviews and admin features, set the official business name to **SAWARIYA CAR SERVICE HUB**, and disable unused anonymous enquiry and appointment inserts. Existing rows are preserved.
4. In **Authentication → Providers**, keep email/password enabled. Disable public signups so visitors cannot register as admins. Under **URL Configuration**, set the local site URL to `http://localhost:5173` and add `http://localhost:5173/admin/reset-password` to the allowed redirect URLs. Add the production site's equivalent after deployment.
5. In the project folder, copy `.env.example` to `.env`. Replace its values:

   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_PUBLISHABLE_OR_ANON_KEY
   ```

6. In **Authentication → Users**, create and confirm the business owner's account. Copy that user's UUID. In **SQL Editor**, grant that specific account admin access:

   ```sql
   insert into public.admin_users (id, role)
   values ('PASTE_THE_OWNER_USER_UUID_HERE', 'admin');
   ```

   Do not add a public admin-registration page. Only create additional admin users from the Supabase dashboard, then add their UUIDs to `admin_users` deliberately.

## Run the website

1. Install Node.js 20 or newer.
2. Open PowerShell in this project folder and run `npm install`.
3. Run `npm run dev`, then open the local address printed by Vite.
4. Visit `/admin`, sign in with the owner email and password, and use the sidebar to manage the site.
5. Use **Forgot password?** on the sign-in form if needed. The reset email returns to `/admin/reset-password`; the redirect URL must be allowed in Supabase as described above.

## Test direct WhatsApp enquiries and appointments

1. Run the website with `npm run dev` and open the local Vite URL.
2. Open **Contact** from the navigation.
3. Leave a required field blank and click **Send Enquiry on WhatsApp**. The browser should prompt for the missing or invalid field and should not open WhatsApp.
4. Enter a name, a valid Indian mobile number, a car model, choose a service, and type a message.
5. Click **Send Enquiry on WhatsApp**. WhatsApp should open a chat with **919929937260** and a prefilled message containing all five details.
6. Review the text and press **Send** inside WhatsApp to send it. The website only prepares and opens the message; it does not send automatically or save enquiry submissions.
7. Open **Book an appointment** from the navigation or homepage.
8. Leave a required field blank and click **Request Appointment on WhatsApp**. The browser should prompt for the missing field and should not open WhatsApp.
9. Enter the customer's name, valid Indian mobile, car brand and model, selected service, preferred date and time, and message.
10. Click **Request Appointment on WhatsApp**. WhatsApp should open a chat with **919929937260** and a formatted message containing the appointment details.
11. Review the message and press **Send** in WhatsApp. It is not sent automatically; the website does not store the submission.

Existing appointment or enquiry rows in a Supabase project are left untouched, but the website no longer reads or writes those tables.

## What the admin can manage

- **Overview:** totals for services, gallery photos, and reviews, plus direct WhatsApp contact links for enquiries and appointment requests.
- **Services:** add, edit, publish/draft, reorder, set an optional price label, and upload a service photo.
- **Gallery:** upload one or multiple photos, set category and order, edit details, publish/draft, and delete.
- **Enquiries and appointments:** open directly in WhatsApp and are not stored in the website database.
- **Reviews:** add real customer feedback, edit it, and approve or hide it. New reviews start unpublished. No example testimonials are inserted.
- **Website settings:** business name, phone, WhatsApp, address, Maps URL, hours, social links, and logo image/upload.
- **Admin profile:** view the signed-in email and role, change the password, and log out.

Photo uploads accept JPG, PNG, WebP, or AVIF up to 10 MB in the public `site-media` bucket. Only authorized admins can upload or change content. Published reviews and gallery images appear publicly; draft content remains hidden.

## Build and deploy

Run `npm run build`; deploy the contents of `dist/` as a static website. For Hostinger Single, use `HOSTINGER-READY/` inside `SAWARIYA-HOSTINGER-FINAL.zip` and follow `README-HOSTINGER.md`. The included `.htaccess` routes SPA pages such as `/admin` and `/services/1` to `index.html`. No Node.js process is required at runtime. If the admin dashboard is needed, configure the two Vite environment variables before building, add the production URL and password-reset route to Supabase Auth's allowed URLs, then apply any pending SQL migrations. Never place a service-role key in frontend code or a `VITE_` variable.

## Current setup boundary

This workspace has no Supabase project credentials, so the SQL migration, live sign-in, email recovery, database writes, and Storage uploads cannot be exercised against the owner's project here. The app builds locally and shows a setup note on the admin sign-in screen until `.env` is configured. After setup, verify the owner login, password reset, uploads, and CRUD on the real Supabase project.

## Repository structure

```text
public/                 Logo, favicon, robots/sitemap, hosting rewrite rules
src/                    Website application, styles, WhatsApp URL helpers
supabase/migrations/    Database schema, policies, and admin setup SQL
tests/                  Automated Node test suite
docs/                   Testing and manual verification guide
dist/                   Generated production build (ignored by Git)
```

## Updating and restoring

Edit the existing source files, then run `npm test` and `npm run build`. Commit each verified update so it can be restored later with Git. To return to a specific prior commit, use `git log --oneline` to find its hash and `git revert <hash>` to create a safe undo commit. For an uncommitted local change, restore a file with `git restore <path>`; this discards that file's uncommitted edits. Keep a separate copy of the current Hostinger `public_html` files before deploying, since a local source backup does not restore the live hosting site or Supabase data.
