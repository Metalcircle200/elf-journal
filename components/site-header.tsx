"use client";

import Link from "next/link";
import { Show, SignInButton, UserButton } from "@clerk/nextjs";

export function SiteHeader() {
  return (
    <header className="border-b border-white/10 bg-[var(--surface)]/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="font-display text-lg font-semibold tracking-tight text-[var(--cream)]">
          Elf Journal
        </Link>
        <nav className="flex items-center gap-3 text-sm">
          <Show when="signed-in">
            <Link
              href="/journal"
              className="rounded-full px-3 py-1.5 text-[var(--cream-muted)] transition hover:bg-white/5 hover:text-[var(--cream)]"
            >
              Journal
            </Link>
            <UserButton />
          </Show>
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button
                type="button"
                className="rounded-full bg-[var(--berry)] px-4 py-2 font-medium text-white transition hover:bg-[var(--berry-soft)]"
              >
                Sign in
              </button>
            </SignInButton>
          </Show>
        </nav>
      </div>
    </header>
  );
}