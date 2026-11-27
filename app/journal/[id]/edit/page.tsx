import Link from "next/link";
import { notFound } from "next/navigation";
import { DeletePlacementButton } from "@/components/delete-placement-button";
import { PlacementForm } from "@/components/placement-form";
import { getPlacement } from "@/lib/actions/placements";

export const dynamic = "force-dynamic";

export default async function EditPlacementPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const placement = await getPlacement(id);
  if (!placement) notFound();

  return (
    <main className="mx-auto w-full max-w-lg flex-1 px-4 py-10">
      <header className="mb-6 flex items-center justify-between gap-4">
        <h1 className="font-display text-2xl font-semibold text-[var(--cream)]">
          Edit placement
        </h1>
        <Link href="/journal" className="text-sm text-[var(--cream-muted)] hover:text-[var(--cream)]">
          Back
        </Link>
      </header>
      <div className="panel">
        <PlacementForm mode="edit" initial={placement} />
        <div className="mt-6 border-t border-white/10 pt-4">
          <DeletePlacementButton id={placement.id} />
        </div>
      </div>
    </main>
  );
}