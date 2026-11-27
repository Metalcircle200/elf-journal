import { auth } from "@clerk/nextjs/server";
import { desc, eq } from "drizzle-orm";
import { getDb, hasDatabase } from "@/lib/db";
import { placements, profiles } from "@/lib/db/schema";

function requireDb() {
  if (!hasDatabase()) {
    throw new Error(
      "Database is not configured. Add DATABASE_URL to Vercel (Neon) and run npm run db:push or drizzle/0000_init.sql in Neon.",
    );
  }
  return getDb();
}

export async function listPlacements() {
  const { userId } = await auth();
  if (!userId) return [];

  const db = requireDb();
  return db
    .select()
    .from(placements)
    .where(eq(placements.userId, userId))
    .orderBy(desc(placements.spottedOn), desc(placements.createdAt));
}

export async function getPlacement(id: string) {
  const { userId } = await auth();
  if (!userId) return null;

  const db = requireDb();
  const [row] = await db
    .select()
    .from(placements)
    .where(eq(placements.id, id))
    .limit(1);

  if (!row || row.userId !== userId) return null;
  return row;
}

export async function getElfName(): Promise<string> {
  const { userId } = await auth();
  if (!userId) return "Your Elf";
  if (!hasDatabase()) return "Your Elf";

  const db = getDb();
  const [profile] = await db
    .select()
    .from(profiles)
    .where(eq(profiles.userId, userId))
    .limit(1);

  return profile?.elfName ?? "Your Elf";
}