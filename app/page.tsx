import { Suspense } from "react";
import { HomeCta } from "@/components/home-cta";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-4 py-12 sm:py-16">
      <HeroSection />
      <section className="panel flex flex-col gap-4">
        <h2 className="font-display text-xl font-semibold text-[var(--cream)]">
          What you get
        </h2>
        <ul className="flex flex-col gap-2 text-[var(--cream-muted)]">
          <li>Sign in on any device — your timeline follows you.</li>
          <li>Log the date, spot, notes, and a photo link for each appearance.</li>
          <li>Browse past years when December rolls around again.</li>
        </ul>
      </section>
      <Suspense
        fallback={<div className="h-11 w-48 animate-pulse rounded-full bg-white/10" aria-hidden />}
      >
        <HomeCta />
      </Suspense>
    </main>
  );
}

function HeroSection() {
  return (
    <section className="flex flex-col gap-4 text-center sm:text-left">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--gold)]">
        Elf on the Shelf
      </p>
      <h1 className="font-display text-4xl font-semibold leading-tight text-[var(--cream)] sm:text-5xl">
        Remember every hiding spot
      </h1>
      <p className="max-w-xl text-lg leading-relaxed text-[var(--cream-muted)]">
        A simple journal for where your elf turned up — from the first shelf visit to the
        wildest mid-year surprise. Accounts and cloud storage, not browser-only saves.
      </p>
    </section>
  );
}