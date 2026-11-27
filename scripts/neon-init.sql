-- Fresh database: run in Neon SQL Editor (new projects).

CREATE TABLE IF NOT EXISTS "elves" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "user_id" text NOT NULL,
  "name" text DEFAULT 'Your Elf' NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "placements" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "user_id" text NOT NULL,
  "elf_id" uuid NOT NULL,
  "spotted_on" date NOT NULL,
  "title" text NOT NULL,
  "location" text,
  "notes" text,
  "photo_url" text,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "profiles" (
  "user_id" text PRIMARY KEY NOT NULL,
  "elf_name" text DEFAULT 'Your Elf' NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);