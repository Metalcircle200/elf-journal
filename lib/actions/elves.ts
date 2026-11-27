"use server";

import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDb, hasDatabase } from "@/lib/db";
import { elves } from "@/lib/db/schema";

function requireDb() {
  if (!hasDatabase()) {
    throw new Error("Database is not configured.");
  }
  return getDb();
}

export async function createElf(name: string) {
  const { userId } = await auth();
  if (!userId) throw new Error("Sign in to add an elf.");

  const elfName = name.trim() || "Your Elf";
  const db = requireDb();
  const [row] = await db
    .insert(elves)
    .values({ userId, name: elfName })
    .returning();

  revalidatePath("/journal");
  redirect(`/journal?elf=${row.id}`);
}

export async function createElfFromForm(formData: FormData) {
  await createElf(String(formData.get("elfName") ?? ""));
}

export async function renameElf(elfId: string, name: string) {
  const { userId } = await auth();
  if (!userId) throw new Error("Sign in to rename your elf.");

  const elfName = name.trim() || "Your Elf";
  const db = requireDb();
  const [row] = await db
    .update(elves)
    .set({ name: elfName, updatedAt: new Date() })
    .where(eq(elves.id, elfId))
    .returning();

  if (!row || row.userId !== userId) {
    throw new Error("Elf not found.");
  }

  revalidatePath("/journal");
}