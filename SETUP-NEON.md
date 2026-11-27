# Fix: "Could not read placements"

Your Vercel app **can** talk to Neon, but the **`placements`** and **`profiles`** tables are not in that database yet.

## 1. Open the **correct** Neon database

Do **not** pick a random project in Neon.

1. **Vercel** → project **elf-journal** → **Storage** (or **Integrations**) → **Neon**
2. Click **Open in Neon** (or equivalent) so you land on the DB Vercel uses
3. In Neon, open **SQL Editor**

## 2. Run the init script

Copy **all** of [`scripts/neon-init.sql`](./scripts/neon-init.sql) into the editor and click **Run**.

You should see success (no error).

## 3. Verify

Run:

```sql
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_name IN ('placements', 'profiles');
```

You must see **two rows**: `placements` and `profiles`.

## 4. Test the site

Refresh https://elf-journal.vercel.app/journal (hard refresh). Saving your elf name and adding placements should work.

---

## Alternative: CLI

```bash
vercel login
cd ~/elf-journal
vercel link
vercel env pull .env.local --yes
npm run db:push
```

---

## Still broken?

In **Vercel → Settings → Environment Variables → Production**, open `DATABASE_URL` and compare the host/database name with the Neon project where you ran the SQL. They must match.