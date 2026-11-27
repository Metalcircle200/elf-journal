import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { redirect, unstable_rethrow } from "next/navigation";
import { AddElfForm } from "@/components/add-elf-form";
import { ElfNameForm } from "@/components/elf-name-form";
import { ElfSwitcher } from "@/components/elf-switcher";
import { listElves } from "@/lib/data/elves";
import { listPlacements } from "@/lib/data/placements";
import { friendlyDatabaseError } from "@/lib/db/friendly-error";
import { hasDatabase } from "@/lib/db";
import type { Elf, Placement } from "@/lib/db/schema";

export default async function JournalPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  try {
    return await JournalPageContent({ searchParams });
  } catch (e) {
    unstable_rethrow(e);
    return (
      <JournalFatal
        message={e instanceof Error ? e.message : "Could not open journal."}
      />
    );
  }
}

async function JournalPageContent({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { userId } = await auth();
  if (!userId) {
    redirect("/sign-in");
  }

  const query = await searchParams;
  const dbReady = hasDatabase();
  let elves: Elf[] = [];
  let placements: Placement[] = [];
  let loadError: string | null = null;

  if (dbReady) {
    try {
      elves = await listElves();
    } catch (e) {
      loadError = friendlyDatabaseError(e);
    }
  }

  const elfParam = query.elf;
  const currentElf =
    typeof elfParam === "string"
      ? elves.find((e) => e.id === elfParam) ?? elves[0]
      : elves[0];

  if (dbReady && currentElf && !loadError) {
    try {
      placements = await listPlacements(currentElf.id);
    } catch (e) {
      loadError = friendlyDatabaseError(e);
    }
  }

  const yearParam = query.year;
  const selectedYear =
    typeof yearParam === "string" && /^\d{4}$/.test(yearParam)
      ? yearParam
      : null;

  const years = [...new Set(placements.map((p) => p.spottedOn.slice(0, 4)))].sort(
    (a, b) => Number(b) - Number(a),
  );

  const filtered = selectedYear
    ? placements.filter((p) => p.spottedOn.startsWith(selectedYear))
    : placements;

  const byYear = groupByYear(filtered);

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-4 py-10">
      <header className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-semibold text-[var(--cream)]">
              {currentElf ? `${currentElf.name}'s journal` : "Your elf journals"}
            </h1>
            <p className="mt-1 text-[var(--cream-muted)]">
              {currentElf
                ? placements.length === 0
                  ? "No placements yet — add the first one."
                  : `${placements.length} placement${placements.length === 1 ? "" : "s"} logged`
                : "Create an elf to start a journal."}
            </p>
          </div>
          {currentElf ? (
            <Link
              href={`/journal/new?elf=${currentElf.id}`}
              className="btn btn--primary"
            >
              Add placement
            </Link>
          ) : null}
        </div>

        {dbReady && elves.length > 0 && currentElf ? (
          <>
            <ElfSwitcher elves={elves} currentElfId={currentElf.id} />
            <ElfNameForm elfId={currentElf.id} initialName={currentElf.name} />
            <AddElfForm />
          </>
        ) : dbReady ? (
          <AddElfForm />
        ) : (
          <SetupNotice />
        )}
      </header>

      {loadError ? (
        <div className="rounded-lg border border-red-400/40 bg-red-950/30 px-3 py-2 text-sm text-red-100">
          <p>{loadError}</p>
          <p className="mt-2 text-red-100/90">
            For multiple elves, run{" "}
            <code className="rounded bg-black/30 px-1">scripts/neon-multi-elf.sql</code>{" "}
            in the Neon SQL editor (once).
          </p>
        </div>
      ) : null}

      {currentElf && years.length > 1 ? (
        <nav className="flex flex-wrap gap-2 text-sm" aria-label="Filter by year">
          <YearLink
            elfId={currentElf.id}
            year={null}
            label="All years"
            active={!selectedYear}
          />
          {years.map((y) => (
            <YearLink
              key={y}
              elfId={currentElf.id}
              year={y}
              label={y}
              active={selectedYear === y}
            />
          ))}
        </nav>
      ) : null}

      {currentElf && filtered.length === 0 && dbReady && !loadError ? (
        <section className="panel text-center text-[var(--cream-muted)]">
          <p>Nothing for this filter yet.</p>
          <Link
            href={`/journal/new?elf=${currentElf.id}`}
            className="btn btn--primary mt-4 inline-flex"
          >
            Log a placement
          </Link>
        </section>
      ) : null}

      <div className="flex flex-col gap-8">
        {Object.entries(byYear)
          .sort(([a], [b]) => Number(b) - Number(a))
          .map(([year, items]) => (
            <section key={year} aria-labelledby={`year-${year}`}>
              <h2
                id={`year-${year}`}
                className="mb-3 font-display text-xl font-semibold text-[var(--gold)]"
              >
                {year}
              </h2>
              <ul className="flex flex-col gap-3">
                {items.map((p) => (
                  <li key={p.id}>
                    <article className="placement-card">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="text-xs uppercase tracking-wide text-[var(--text-dim)]">
                            {formatDate(p.spottedOn)}
                            {p.location ? ` · ${p.location}` : null}
                          </p>
                          <h3 className="mt-1 font-medium text-[var(--cream)]">{p.title}</h3>
                          {p.notes ? (
                            <p className="mt-2 text-sm text-[var(--cream-muted)]">{p.notes}</p>
                          ) : null}
                        </div>
                        <Link
                          href={`/journal/${p.id}/edit`}
                          className="text-sm text-[var(--pine-soft)] hover:underline"
                        >
                          Edit
                        </Link>
                      </div>
                      {p.photoUrl ? (
                        <p className="mt-2 text-sm">
                          <a
                            href={p.photoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--gold)] hover:underline"
                          >
                            View photo
                          </a>
                        </p>
                      ) : null}
                    </article>
                  </li>
                ))}
              </ul>
            </section>
          ))}
      </div>

      {currentElf ? null : (
        <p className="text-sm text-[var(--cream-muted)]">
          Each elf gets its own journal and placement history. Use{" "}
          <strong>Add another elf</strong> above to begin.
        </p>
      )}
    </main>
  );
}

function journalHref(elfId: string, year?: string | null) {
  const params = new URLSearchParams({ elf: elfId });
  if (year) params.set("year", year);
  return `/journal?${params.toString()}`;
}

function groupByYear(items: Placement[]): Record<string, Placement[]> {
  return items.reduce<Record<string, Placement[]>>((acc, p) => {
    const year = p.spottedOn.slice(0, 4);
    (acc[year] ??= []).push(p);
    return acc;
  }, {});
}

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function YearLink({
  elfId,
  year,
  label,
  active,
}: {
  elfId: string;
  year: string | null;
  label: string;
  active: boolean;
}) {
  const href = journalHref(elfId, year);
  return (
    <Link
      href={href}
      className={`rounded-full px-3 py-1 transition ${
        active
          ? "bg-[var(--pine)] text-[var(--cream)]"
          : "bg-white/5 text-[var(--cream-muted)] hover:bg-white/10"
      }`}
    >
      {label}
    </Link>
  );
}

function SetupNotice() {
  return (
    <div className="rounded-lg border border-amber-400/30 bg-amber-950/25 px-4 py-3 text-sm text-amber-100">
      <p className="font-medium">Database not connected yet</p>
      <p className="mt-1 text-amber-100/90">
        Connect Neon in Vercel, then run the SQL scripts in{" "}
        <code className="rounded bg-black/30 px-1">scripts/</code>.
      </p>
    </div>
  );
}

function JournalFatal({ message }: { message: string }) {
  return (
    <main className="mx-auto w-full max-w-lg flex-1 px-4 py-16">
      <div className="panel flex flex-col gap-3 text-sm text-[var(--cream-muted)]">
        <h1 className="font-display text-2xl font-semibold text-[var(--cream)]">
          Journal couldn&apos;t load
        </h1>
        <p className="text-red-200/90">{message}</p>
        <SetupNotice />
      </div>
    </main>
  );
}