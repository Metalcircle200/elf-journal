"use client";

import { useState, useTransition } from "react";
import { renameElf } from "@/lib/actions/elves";
import { friendlyDatabaseError } from "@/lib/db/friendly-error";

export function ElfNameForm({
  elfId,
  initialName,
}: {
  elfId: string;
  initialName: string;
}) {
  const [pending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      className="flex flex-wrap items-end gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        setSaved(false);
        setError(null);
        const name = new FormData(e.currentTarget).get("elfName");
        startTransition(async () => {
          try {
            await renameElf(elfId, String(name ?? ""));
            setSaved(true);
          } catch (err) {
            setError(friendlyDatabaseError(err));
          }
        });
      }}
    >
      <label className="flex min-w-[12rem] flex-1 flex-col gap-1 text-sm">
        <span className="text-[var(--cream-muted)]">This elf&apos;s name</span>
        <input
          name="elfName"
          defaultValue={initialName}
          maxLength={60}
          className="field"
        />
      </label>
      <button type="submit" disabled={pending} className="btn btn--ghost">
        {pending ? "Saving…" : "Save name"}
      </button>
      {saved ? (
        <span className="text-xs text-[var(--pine-soft)]">Saved</span>
      ) : null}
      {error ? (
        <p className="w-full text-sm text-red-200/90" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}