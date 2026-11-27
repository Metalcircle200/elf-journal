"use client";

export default function JournalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto w-full max-w-lg flex-1 px-4 py-16">
      <div className="panel flex flex-col gap-4 text-[var(--cream-muted)]">
        <h1 className="font-display text-2xl font-semibold text-[var(--cream)]">
          Journal couldn&apos;t load
        </h1>
        <p>
          Something failed on the server while opening your journal. On Vercel this is
          usually a missing database migration or a bad{" "}
          <code className="rounded bg-black/30 px-1">DATABASE_URL</code>.
        </p>
        {error.digest ? (
          <p className="text-sm text-[var(--text-dim)]">
            Reference: <code className="rounded bg-black/30 px-1">{error.digest}</code>{" "}
            (search this in Vercel → Logs)
          </p>
        ) : null}
        <ol className="list-decimal space-y-2 pl-5 text-sm">
          <li>Confirm Neon is connected and Production has DATABASE_URL.</li>
          <li>
            From your machine:{" "}
            <code className="rounded bg-black/30 px-1">vercel env pull .env.local</code>{" "}
            then <code className="rounded bg-black/30 px-1">npm run db:push</code>
          </li>
          <li>Redeploy on Vercel.</li>
        </ol>
        <button type="button" onClick={() => reset()} className="btn btn--primary w-fit">
          Try again
        </button>
      </div>
    </main>
  );
}