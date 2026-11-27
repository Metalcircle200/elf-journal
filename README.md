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
2. Import the project in Vercel and add the same Clerk + Neon integrations.
3. Run `npm run db:push` once against the production `DATABASE_URL` (from your machine with `.env.local` pulled, or via CI).

## What’s included

- Sign up / sign in (Clerk)
- Per-user placement log: date, title, room/spot, notes, optional photo URL
- Filter journal by year
- Custom elf name on your profile

Photo **uploads** (Vercel Blob) can be added later; the schema already has `photo_url` for links.