import { auth } from "@clerk/nextjs/server";
import { and, desc, eq } from "drizzle-orm";
import { getDb, hasDatabase } from "@/lib/db";
import { getElf } from "@/lib/data/elves";
import { placements } from "@/lib/db/schema";

function requireDb() {
  if (!hasDatabase()) {
    throw new Error(
      "Database is not configured. Add DATABASE_URL to Vercel (Neon) and run npm run db:push or drizzle/0000_init.sql in Neon.",
    );
  }
  return getDb();
}

export async function listPlacements(elfId: string) {
  const { userId } = await auth();
  if (!userId) return [];

  const elf = await getElf(elfId);
  if (!elf) return [];

  const db = requireDb();
  return db
    .select()
    .from(placements)
    .where(and(eq(placements.userId, userId), eq(placements.elfId, elfId)))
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