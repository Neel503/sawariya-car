# Hostinger Single deployment

For GitHub Pages and Netlify deployment settings, see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Use this package

Upload the files inside `HOSTINGER-READY/` as a static PHP/HTML website. Do not select **Web App**: this project is a Vite frontend that is compiled before upload and does not need a running Node.js server. Hostinger currently lists Node.js Web Apps as available on Web Single, but the static deployment is simpler and uses fewer server resources for this project.

## Before upload

1. Keep a copy of the current live site as a backup. The included `BACKUP/sawariya-pre-audit-2026-12-03.zip` is a backup of this workspace before this update; it is not the previous live Hostinger site unless that was the exact source you deployed.
2. In Hostinger, open **Websites → Manage** for your domain and choose **Files → File Manager**.
3. Open the domain's `public_html` folder. Back up or download the files currently there before replacing them.
4. Upload the contents of `HOSTINGER-READY/` directly into `public_html` so `index.html` is at the top level. Include the `.htaccess` file. Do not upload the `HOSTINGER-READY` folder itself as a nested folder.

## Domain and SSL

If the domain is already attached to this hosting plan, deployment uses that domain automatically. If it is not, use **Websites → Manage → Domains** to connect it; if the domain is registered elsewhere, update its nameservers or DNS records to the values Hostinger shows for the website. DNS propagation can take time. In hPanel, open **Security → SSL**, install/activate the free SSL certificate for the domain, then test both `https://your-domain/` and `https://www.your-domain/` if both are configured.

## Admin and Supabase

The public pages and WhatsApp enquiry/appointment forms work without a database. The admin dashboard, editable site content, and image uploads require a Supabase project. This workspace has no Supabase credentials, so the included static build displays the admin setup note until you add valid `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` values to a local `.env`, apply all migrations, and run a fresh `npm run build`. Upload that new `dist/` output after building. Never use a `service_role` key in `.env` for this frontend.

Add the production domain and `https://your-domain/admin/reset-password` to Supabase Auth's allowed URLs. Disable public signups and grant the owner account a row in `admin_users` using its Auth user UUID. The last migration closes unused anonymous inserts for enquiries and appointments; existing stored rows remain available to authorized admins.

## Check the live site

1. Open the domain in a private/incognito browser window.
2. Check Home, About, Services, one service detail, Gallery, Contact, Book an appointment, Privacy, Terms, and `/admin`.
3. Submit an enquiry or appointment using test details. Confirm WhatsApp opens with the prefilled text; review it and close the tab without sending if you are only testing.
4. Check the browser tab favicon, phone/WhatsApp/Maps links, and a narrow mobile viewport.
5. If you configured Supabase, verify owner sign-in, content edits, upload, and password reset.

## Recovery

If the new deployment fails, restore the files you downloaded from `public_html` before upload using File Manager. If you did not download them, the workspace backup can restore the source files with this project; rebuild with any required environment values before uploading. The workspace backup does not restore Supabase data or a different live version.

