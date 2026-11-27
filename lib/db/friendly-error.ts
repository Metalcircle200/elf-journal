export function friendlyDatabaseError(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  const lower = message.toLowerCase();

  if (
    lower.includes("relation") &&
    lower.includes("does not exist") &&
    lower.includes("placements")
  ) {
    return 'Table "placements" does not exist in Neon. Run drizzle/0000_init.sql in the Neon SQL editor.';
  }

  if (
    lower.includes("relation") &&
    lower.includes("does not exist") &&
    lower.includes("profiles")
  ) {
    return 'Table "profiles" does not exist in Neon. Run drizzle/0000_init.sql in the Neon SQL editor.';
  }

  if (
    lower.includes("relation") &&
    lower.includes("does not exist") &&
    lower.includes("elves")
  ) {
    return 'Table "elves" does not exist. Run scripts/neon-multi-elf.sql in the Neon SQL editor.';
  }

  if (lower.includes("column") && lower.includes("elf_id")) {
    return 'Column "elf_id" is missing on placements. Run scripts/neon-multi-elf.sql in Neon.';
  }

  if (lower.includes("failed query") && lower.includes("placements")) {
    return 'Could not read "placements" — run scripts/neon-multi-elf.sql or scripts/neon-init.sql in Neon.';
  }

  if (lower.includes("failed query") && lower.includes("elves")) {
    return 'Could not read "elves" — run scripts/neon-multi-elf.sql in the Neon SQL editor.';
  }

  if (lower.includes("failed query") && lower.includes("profiles")) {
    return 'Could not write your elf name — the "profiles" table is probably missing. Run drizzle/0000_init.sql in Neon.';
  }

  return message;
}