import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Elf Journal — Where your elf has been",
  description:
    "Log every Elf on the Shelf placement with your account — saved in the cloud, not in your browser.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <ClerkProvider
      signInUrl="/sign-in"
      signUpUrl="/sign-up"
      signInFallbackRedirectUrl="/journal"
      signUpFallbackRedirectUrl="/journal"
    >
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
        <body className="flex min-h-full flex-col">
          <Suspense
            fallback={
              <header className="border-b border-white/10 bg-[var(--surface)]/80 px-4 py-5" aria-hidden />
            }
          >
            <SiteHeader />
          </Suspense>
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}