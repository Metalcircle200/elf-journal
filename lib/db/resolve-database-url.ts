/** Neon on Vercel may expose different variable names; prefer pooled URL when present. */
export function resolveDatabaseUrl(): string | undefined {
  return (
    process.env.DATABASE_URL ??
    process.env.POSTGRES_URL ??
    process.env.POSTGRES_PRISMA_URL ??
    undefined
  );
}