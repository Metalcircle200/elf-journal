import { auth } from "@clerk/nextjs/server";
import { asc, eq } from "drizzle-orm";
import { getDb, hasDatabase } from "@/lib/db";
import { elves, profiles } from "@/lib/db/schema";

function requireDb() {
  if (!hasDatabase()) {
    throw new Error("Database is not configured.");
  }
  return getDb();
}

export async function listElves() {
  const { userId } = await auth();
  if (!userId) return [];

  const db = requireDb();
  const rows = await db
    .select()
    .from(elves)
    .where(eq(elves.userId, userId))
    .orderBy(asc(elves.createdAt));

  if (rows.length > 0) return rows;

  const [profile] = await db
    .select()
    .from(profiles)
    .where(eq(profiles.userId, userId))
    .limit(1);

  const name = profile?.elfName ?? "Your Elf";
  const [created] = await db
    .insert(elves)
    .values({ userId, name })
    .returning();

  return [created];
}

export async function getElf(elfId: string) {
  const { userId } = await auth();
  if (!userId) return null;

  const db = requireDb();
  const [row] = await db.select().from(elves).where(eq(elves.id, elfId)).limit(1);

  if (!row || row.userId !== userId) return null;
  return row;
}