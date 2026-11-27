# Elf Journal

Log where your Elf on the Shelf has been — with **accounts** and a **cloud database**, not browser-only storage.

Built with Next.js, [Clerk](https://clerk.com/) (auth), and [Neon](https://neon.tech/) Postgres (data).

## Local development

1. Install dependencies:

   ```bash
   cd ~/elf-journal
   npm install
   ```

2. Install the [Vercel CLI](https://vercel.com/docs/cli) and connect integrations (recommended):

   ```bash
   npm i -g vercel@latest
   vercel link
   vercel integration add clerk
   vercel integration add neon
   vercel env pull .env.local --yes
   ```

   Or copy `.env.example` to `.env.local` and paste keys from the Clerk and Neon dashboards.

3. Create tables:

   ```bash
   npm run db:push
   ```

4. Start the dev server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000), create an account, and open **Journal**.

## Deploy on Vercel

1. Push this folder to a Git repository.
2. Import the project in Vercel and add the **Clerk** and **Neon** integrations.
3. In Vercel → **Settings → Environment Variables**, confirm:
   - Clerk keys from the integration (prefer **`pk_live_` / production**, not local `pk_test_` dev keys).
   - `NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in` and `NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up`
   - `DATABASE_URL` or `POSTGRES_URL` from Neon.
4. In [Clerk Dashboard](https://dashboard.clerk.com/) → your app → **Domains**, add `https://elf-journal.vercel.app` (and your custom domain if any).
5. Create tables (pick one):
   - **CLI:** `vercel env pull .env.local --yes` then `npm run db:push`
   - **Neon SQL editor:** open your Neon project → **SQL Editor**, paste and run `drizzle/0000_init.sql` from this repo.
6. Redeploy (only needed after env var changes; migrations apply immediately to the DB).

If `/journal` shows **ERROR** with a number or a blank error page, it is usually (a) **Clerk dev keys** (`pk_test_…`) on a public Vercel URL, or (b) **Neon connected but tables not created** (`npm run db:push`).

## What’s included

- Sign up / sign in (Clerk)
- Per-user placement log: date, title, room/spot, notes, optional photo URL
- Filter journal by year
- Custom elf name on your profile

Photo **uploads** (Vercel Blob) can be added later; the schema already has `photo_url` for links.