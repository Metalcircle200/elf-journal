-- Run once in Neon SQL Editor if you already created placements/profiles tables.
-- Adds multiple-elf support and moves your existing elf name into the first journal.

CREATE TABLE IF NOT EXISTS "elves" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "user_id" text NOT NULL,
  "name" text DEFAULT 'Your Elf' NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

INSERT INTO "elves" ("id", "user_id", "name", "updated_at")
SELECT gen_random_uuid(), p."user_id", p."elf_name", p."updated_at"
FROM "profiles" p
WHERE NOT EXISTS (
  SELECT 1 FROM "elves" e WHERE e."user_id" = p."user_id"
);

INSERT INTO "elves" ("id", "user_id", "name")
SELECT gen_random_uuid(), u."user_id", 'Your Elf'
FROM (SELECT DISTINCT "user_id" FROM "placements") u
WHERE NOT EXISTS (
  SELECT 1 FROM "elves" e WHERE e."user_id" = u."user_id"
);

ALTER TABLE "placements" ADD COLUMN IF NOT EXISTS "elf_id" uuid;

UPDATE "placements" pl
SET "elf_id" = e."id"
FROM "elves" e
WHERE pl."user_id" = e."user_id"
  AND pl."elf_id" IS NULL;

ALTER TABLE "placements" ALTER COLUMN "elf_id" SET NOT NULL;