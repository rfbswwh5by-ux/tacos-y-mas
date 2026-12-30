# Tacos Y Mas

Standalone Mexican restaurant & food truck website built with TanStack Start, Vite, Nitro, Postgres (Neon), and Vercel Blob.

## Local development

```bash
npm install
npm run dev
```

## Vercel deployment

1. Import the repository in Vercel (Framework Preset: **Nitro** or auto-detected via `vite build`).
2. Connect a **Neon Postgres** database in **Storage** (sets `DATABASE_URL`). Tables and starter content are created automatically on first request.
3. Connect a **Vercel Blob** public store in **Storage** (sets `BLOB_READ_WRITE_TOKEN`) for photo uploads.
4. Set environment variable `ADMIN_SETUP_KEY` (required to claim `/admin` on first visit or reset a lost access code).
5. Optional: set `RESEND_API_KEY` and `EMAIL_FROM` to receive email notifications when catering inquiries are submitted.

## Owner panel

Visit `/admin` to claim the site with `ADMIN_SETUP_KEY` and set an owner access code. From `/admin`, the owner can edit menu items, daily specials, announcement banner, hours & closures, food truck schedule, gallery photos, catering inquiries, branding/logo, and all website text.
