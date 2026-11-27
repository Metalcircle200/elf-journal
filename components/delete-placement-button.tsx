"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { deletePlacement } from "@/lib/actions/placements";

export function DeletePlacementButton({
  id,
  backHref = "/journal",
}: {
  id: string;
  backHref?: string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      className="text-sm text-red-300/90 underline-offset-2 hover:underline disabled:opacity-50"
      onClick={() => {
        if (!confirm("Delete this placement? This cannot be undone.")) return;
        startTransition(async () => {
          await deletePlacement(id);
          router.push(backHref);
          router.refresh();
        });
      }}
    >
      {pending ? "Deleting…" : "Delete"}
    </button>
  );
}