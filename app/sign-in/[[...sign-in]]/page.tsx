import { SignIn } from "@clerk/nextjs";
import { Suspense } from "react";

export default function SignInPage() {
  return (
    <main className="mx-auto flex flex-1 flex-col items-center justify-center px-4 py-16">
      <Suspense fallback={<SignInFallback />}>
        <SignIn />
      </Suspense>
    </main>
  );
}

function SignInFallback() {
  return <div className="h-64 w-full max-w-md animate-pulse rounded-xl bg-white/10" aria-hidden />;
}