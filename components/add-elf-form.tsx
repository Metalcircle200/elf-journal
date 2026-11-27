"use client";

import { useState } from "react";
import { createElfFromForm } from "@/lib/actions/elves";

export function AddElfForm() {
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <button
        type="button"
        className="btn btn--ghost text-sm"
        onClick={() => setOpen(true)}
      >
        + Add another elf
      </button>
    );
  }

  return (
    <form
      action={createElfFromForm}
      className="flex flex-wrap items-end gap-2 rounded-lg border border-white/10 bg-black/15 p-3"
    >
      <label className="flex min-w-[10rem] flex-1 flex-col gap-1 text-sm">
        <span className="text-[var(--cream-muted)]">New elf&apos;s name</span>
        <input
          name="elfName"
          required
          maxLength={60}
          placeholder="Jingle"
          className="field"
          autoFocus
        />
      </label>
      <button type="submit" className="btn btn--primary">
        Create journal
      </button>
      <button
        type="button"
        className="btn btn--ghost"
        onClick={() => setOpen(false)}
      >
        Cancel
      </button>
    </form>
  );
}