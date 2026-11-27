"use client";

import { useState, useTransition } from "react";
import { setElfName } from "@/lib/actions/placements";

export function ElfNameForm({ initialName }: { initialName: string }) {
  const [pending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);

  return (
    <form
      className="flex flex-wrap items-end gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        setSaved(false);
        const name = new FormData(e.currentTarget).get("elfName");
        startTransition(async () => {
          await setElfName(String(name ?? ""));
          setSaved(true);
        });
      }}
    >
      <label className="flex min-w-[12rem] flex-1 flex-col gap-1 text-sm">
        <span className="text-[var(--cream-muted)]">Your elf&apos;s name</span>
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
    </form>
  );
}