import Link from "next/link";
import { redirect } from "next/navigation";
import { PlacementForm } from "@/components/placement-form";
import { getElf } from "@/lib/data/elves";

export default async function NewPlacementPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const elfId = typeof query.elf === "string" ? query.elf : null;

  if (!elfId) {
    redirect("/journal");
  }

  const elf = await getElf(elfId);
  if (!elf) {
    redirect("/journal");
  }

  const backHref = `/journal?elf=${elf.id}`;

  return (
    <main className="mx-auto w-full max-w-lg flex-1 px-4 py-10">
      <h1 className="mb-1 font-display text-2xl font-semibold text-[var(--cream)]">
        New placement
      </h1>
      <p className="mb-6 text-sm text-[var(--cream-muted)]">For {elf.name}</p>
      <div className="panel">
        <PlacementForm mode="create" elfId={elf.id} backHref={backHref} />
      </div>
      <p className="mt-4 text-center">
        <Link href={backHref} className="text-sm text-[var(--cream-muted)] hover:text-[var(--cream)]">
          Back to journal
        </Link>
      </p>
    </main>
  );
}