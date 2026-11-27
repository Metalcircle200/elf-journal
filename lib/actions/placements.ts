"use server";

import { auth } from "@clerk/nextjs/server";
import { desc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getDb, hasDatabase } from "@/lib/db";
import { placements, profiles } from "@/lib/db/schema";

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

export async function createPlacement(input: PlacementInput) {
  const { userId } = await auth();
  if (!userId) throw new Error("Sign in to save a placement.");

  const db = requireDb();
  const [row] = await db
    .insert(placements)
    .values({
      userId,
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

export async function setElfName(elfName: string) {
  const { userId } = await auth();
  if (!userId) throw new Error("Sign in to update your elf's name.");

  const name = elfName.trim() || "Your Elf";
  const db = requireDb();

  await db
    .insert(profiles)
    .values({ userId, elfName: name, updatedAt: new Date() })
    .onConflictDoUpdate({
      target: profiles.userId,
      set: { elfName: name, updatedAt: new Date() },
    });

  revalidatePath("/journal");
}