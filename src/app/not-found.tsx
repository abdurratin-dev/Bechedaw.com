"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Home, Search, ShoppingBag, Store } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const router = useRouter();

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-16 text-foreground">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#117A66]/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#117A66]/10 blur-3xl" />

        <div
          className="absolute inset-0 opacity-[0.035] dark:opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(currentColor 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
        {/* Brand */}
        <Link href="/" className="mb-10 inline-flex items-center gap-2.5">
          <div className="flex size-10 items-center justify-center rounded-xl bg-[#117A66] text-white shadow-lg shadow-[#117A66]/20">
            <ShoppingBag className="size-5" />
          </div>

          <span className="text-xl font-extrabold tracking-tight">
            Bechedaw.com
          </span>
        </Link>

        {/* 404 Illustration */}
        <div className="relative mx-auto mb-8 flex max-w-md items-center justify-center">
          <div className="absolute size-64 rounded-full bg-[#117A66]/5 blur-2xl sm:size-80" />

          <div className="relative flex items-center justify-center gap-2 sm:gap-4">
            <span className="text-[110px] font-black leading-none tracking-tighter text-[#117A66]/15 sm:text-[170px]">
              4
            </span>

            <div className="relative flex size-24 items-center justify-center rounded-[2rem] border border-[#117A66]/20 bg-[#117A66]/10 shadow-xl shadow-[#117A66]/10 sm:size-36">
              <div className="absolute inset-2 rounded-[1.5rem] border border-dashed border-[#117A66]/30" />

              <Search className="size-12 text-[#117A66] sm:size-16" />

              <div className="absolute -right-2 -top-2 flex size-9 items-center justify-center rounded-full border-4 border-background bg-[#117A66] text-white sm:size-11">
                <span className="text-lg font-bold">?</span>
              </div>
            </div>

            <span className="text-[110px] font-black leading-none tracking-tighter text-[#117A66]/15 sm:text-[170px]">
              4
            </span>
          </div>
        </div>

        {/* Text Content */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#117A66]/20 bg-[#117A66]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#117A66]">
            <span className="size-1.5 animate-pulse rounded-full bg-[#117A66]" />
            Error 404
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            Oops! Page Not Found
          </h1>

          <p className="mx-auto max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
            The page you're looking for doesn't exist, has been moved, or is
            temporarily unavailable. Let's get you back on track.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="h-12 rounded-xl bg-[#117A66] px-6 text-white shadow-lg shadow-[#117A66]/20 transition-all hover:bg-[#0E5B4C] hover:shadow-xl flex items-center">
            <Home className="mr-2 size-4" />
            Back to Home
          </Link>

          <Link
            href="/browse"
            className="h-12 rounded-xl border border-[#117A66] px-6 flex items-center hover:text-[#117A66]"
          >
            <ShoppingBag className="mr-2 size-4" />
            Browse Listings
            <ArrowRight className="ml-2 size-4" />
          </Link>
        </div>

        {/* Quick Links */}
        <div className="mx-auto mt-12 max-w-md border-t border-border pt-7">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Need a little help?
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <Link
              href="/browse"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-[#117A66]"
            >
              <Search className="size-4" />
              Explore Products
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-[#117A66]"
            >
              <Store className="size-4" />
              Visit Bechedaw.com
            </Link>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-12 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Bechedaw.com . All rights reserved.
        </p>
      </div>
    </main>
  );
}
