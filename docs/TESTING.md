# Testing guide

Run these checks from the project root after changing website code:

```powershell
npm ci
npm test
npm run build
```

`npm test` runs the built-in Node test suite for WhatsApp enquiry and appointment message formatting and input edge cases. `npm run build` creates the production site in `dist/`.

## Manual browser checks

1. Run `npm run dev` and open the local URL shown by Vite.
2. Check Home, About, Services, an individual service page, Gallery, Contact, Book an appointment, Privacy, Terms, and `/admin`.
3. Try each enquiry form with required fields empty; it should stop and identify missing fields.
4. Submit test details and confirm WhatsApp opens the correct number with all details prefilled. The customer must press **Send** inside WhatsApp.
5. Check phone, Maps, Instagram, theme toggle, mobile navigation, image loading, and the initial car loader.
6. If Supabase is configured, check admin sign-in, password reset, content create/edit/publish/delete, and image uploads.
7. Test a narrow mobile viewport and a desktop viewport.

The Supabase and live hosting checks need the owner's service accounts. Never put credentials or `.env` files in Git. For a live deployment, also follow `README-HOSTINGER.md`.
