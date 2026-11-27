"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { Placement } from "@/lib/db/schema";
import {
  createPlacement,
  updatePlacement,
  type PlacementInput,
} from "@/lib/actions/placements";

type Props = {
  mode: "create" | "edit";
  initial?: Placement;
  elfId?: string;
  backHref?: string;
};

const empty: PlacementInput = {
  spottedOn: new Date().toISOString().slice(0, 10),
  title: "",
  location: "",
  notes: "",
  photoUrl: "",
};

export function PlacementForm({ mode, initial, elfId, backHref = "/journal" }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const defaults: PlacementInput = initial
    ? {
        spottedOn: initial.spottedOn,
        title: initial.title,
        location: initial.location ?? "",
        notes: initial.notes ?? "",
        photoUrl: initial.photoUrl ?? "",
      }
    : empty;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = new FormData(e.currentTarget);
    const input: PlacementInput = {
      spottedOn: String(form.get("spottedOn") ?? ""),
      title: String(form.get("title") ?? ""),
      location: String(form.get("location") ?? ""),
      notes: String(form.get("notes") ?? ""),
      photoUrl: String(form.get("photoUrl") ?? ""),
    };

    startTransition(async () => {
      try {
        if (mode === "create") {
          if (!elfId) throw new Error("Missing elf journal.");
          await createPlacement(elfId, input);
          router.push(backHref);
        } else if (initial) {
          await updatePlacement(initial.id, input);
          router.push(backHref);
        }
        router.refresh();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      }
    });
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5" defaultValue={undefined}>
      {error ? (
        <p className="rounded-lg border border-red-400/40 bg-red-950/40 px-3 py-2 text-sm text-red-100">
          {error}
        </p>
      ) : null}

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="text-[var(--cream-muted)]">Date spotted</span>
        <input
          name="spottedOn"
          type="date"
          required
          defaultValue={defaults.spottedOn}
          className="field"
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="text-[var(--cream-muted)]">Title</span>
        <input
          name="title"
          required
          maxLength={120}
          placeholder="Hanging from the chandelier"
          defaultValue={defaults.title}
          className="field"
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="text-[var(--cream-muted)]">Room or spot (optional)</span>
        <input
          name="location"
          maxLength={120}
          placeholder="Kitchen, tree, sled…"
          defaultValue={defaults.location}
          className="field"
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="text-[var(--cream-muted)]">Notes (optional)</span>
        <textarea
          name="notes"
          rows={4}
          maxLength={2000}
          placeholder="What was the elf up to?"
          defaultValue={defaults.notes}
          className="field resize-y"
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="text-[var(--cream-muted)]">Photo URL (optional)</span>
        <input
          name="photoUrl"
          type="url"
          placeholder="https://…"
          defaultValue={defaults.photoUrl}
          className="field"
        />
        <span className="text-xs text-[var(--text-dim)]">
          Paste a link to a photo for now — camera uploads can come later.
        </span>
      </label>

      <div className="flex flex-wrap gap-3 pt-2">
        <button type="submit" disabled={pending} className="btn btn--primary">
          {pending ? "Saving…" : mode === "create" ? "Add placement" : "Save changes"}
        </button>
        <Link href={backHref} className="btn btn--ghost">
          Cancel
        </Link>
      </div>
    </form>
  );
}