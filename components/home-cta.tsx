"use client";

import Link from "next/link";
import { Show } from "@clerk/nextjs";

export function HomeCta() {
  return (
    <div className="flex flex-wrap gap-3">
      <Show when="signed-out">
        <Link href="/sign-up" className="btn btn--primary">
          Create account
        </Link>
        <Link href="/sign-in" className="btn btn--ghost">
          Sign in
        </Link>
      </Show>
      <Show when="signed-in">
        <Link href="/journal" className="btn btn--primary">
          Open your journal
        </Link>
      </Show>
    </div>
  );
}