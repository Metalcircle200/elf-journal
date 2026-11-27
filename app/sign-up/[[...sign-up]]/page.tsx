import { SignUp } from "@clerk/nextjs";
import { Suspense } from "react";

export default function SignUpPage() {
  return (
    <main className="mx-auto flex flex-1 flex-col items-center justify-center px-4 py-16">
      <Suspense fallback={<SignUpFallback />}>
        <SignUp />
      </Suspense>
    </main>
  );
}

function SignUpFallback() {
  return <div className="h-64 w-full max-w-md animate-pulse rounded-xl bg-white/10" aria-hidden />;
}