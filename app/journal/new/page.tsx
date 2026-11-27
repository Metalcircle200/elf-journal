import { PlacementForm } from "@/components/placement-form";

export default function NewPlacementPage() {
  return (
    <main className="mx-auto w-full max-w-lg flex-1 px-4 py-10">
      <h1 className="mb-6 font-display text-2xl font-semibold text-[var(--cream)]">
        New placement
      </h1>
      <div className="panel">
        <PlacementForm mode="create" />
      </div>
    </main>
  );
}