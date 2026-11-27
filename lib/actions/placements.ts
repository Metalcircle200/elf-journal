"use server";

import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getElf } from "@/lib/data/elves";
import { getDb, hasDatabase } from "@/lib/db";
import { placements } from "@/lib/db/schema";

export type PlacementInput = {
  spottedOn: string;
  title: string;
  location?: string;
  notes?: string;
  photoUrl?: string;
};

function requireDb() {
  if (!hasDatabase()) {
    throw new Error(
      "Database is not configured. Add DATABASE_URL to .env.local and run npm run db:push.",
    );
  }
  return getDb();
}

async function assertElfAccess(elfId: string, userId: string) {
  const elf = await getElf(elfId);
  if (!elf || elf.userId !== userId) {
    throw new Error("Elf journal not found.");
  }
  return elf;
}

export async function createPlacement(elfId: string, input: PlacementInput) {
  const { userId } = await auth();
  if (!userId) throw new Error("Sign in to save a placement.");

  await assertElfAccess(elfId, userId);
  const db = requireDb();
  const [row] = await db
    .insert(placements)
    .values({
      userId,
      elfId,
      spottedOn: input.spottedOn,
      title: input.title.trim(),
      location: input.location?.trim() || null,
      notes: input.notes?.trim() || null,
      photoUrl: input.photoUrl?.trim() || null,
    })
    .returning();

  revalidatePath("/journal");
  return row;
}

export async function updatePlacement(id: string, input: PlacementInput) {
  const { userId } = await auth();
  if (!userId) throw new Error("Sign in to update.");

  const db = requireDb();
  const [row] = await db
    .update(placements)
    .set({
      spottedOn: input.spottedOn,
      title: input.title.trim(),
      location: input.location?.trim() || null,
      notes: input.notes?.trim() || null,
      photoUrl: input.photoUrl?.trim() || null,
      updatedAt: new Date(),
    })
    .where(eq(placements.id, id))
    .returning();

  if (!row || row.userId !== userId) {
    throw new Error("Placement not found.");
  }

  revalidatePath("/journal");
  revalidatePath(`/journal/${id}/edit`);
  return row;
}

export async function deletePlacement(id: string) {
  const { userId } = await auth();
  if (!userId) throw new Error("Sign in to delete.");

  const db = requireDb();
  const [row] = await db
    .delete(placements)
    .where(eq(placements.id, id))
    .returning();

  if (!row || row.userId !== userId) {
    throw new Error("Placement not found.");
  }

  revalidatePath("/journal");
}