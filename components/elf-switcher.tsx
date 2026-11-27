import Link from "next/link";
import type { Elf } from "@/lib/db/schema";

export function ElfSwitcher({
  elves,
  currentElfId,
}: {
  elves: Elf[];
  currentElfId: string;
}) {
  return (
    <nav
      className="flex flex-wrap gap-2"
      aria-label="Your elves"
    >
      {elves.map((elf) => {
        const active = elf.id === currentElfId;
        return (
          <Link
            key={elf.id}
            href={`/journal?elf=${elf.id}`}
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
              active
                ? "bg-[var(--pine)] text-[var(--cream)]"
                : "bg-white/5 text-[var(--cream-muted)] hover:bg-white/10 hover:text-[var(--cream)]"
            }`}
          >
            {elf.name}
          </Link>
        );
      })}
    </nav>
  );
}