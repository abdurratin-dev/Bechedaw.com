"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const DEBOUNCE_MS = 400;

/**
 * Search input for the My Orders page.
 *
 * Contains only the existing search field. Typing updates a local
 * draft; a debounce writes `search` to the URL (the Server Component
 * then re-fetches from the backend). It never fetches orders itself
 * and never filters them locally. The URL is the source of truth, so
 * refresh, Back/Forward and shared links all preserve the query.
 */
export default function OrderSearch({ value }: { value: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPanding, startTransition] = useTransition();
  const [draft, setDraft] = useState(value);
  const [prevValue, setPrevValue] = useState(value);

  // Re-sync the draft when the URL changes externally (Back/Forward,
  // direct navigation) using the guarded prev-value pattern.
  if (value !== prevValue) {
    setPrevValue(value);
    setDraft(value);
  }

  // Keep the latest navigation context without re-arming the timer on
  // every render.
  const commitRef = useRef<((committed: string) => void) | undefined>(
    undefined,
  );
  useEffect(() => {
    commitRef.current = (committed: string) => {
      const params = new URLSearchParams(searchParams.toString());
      const query = committed.trim();
      if (query) params.set("search", query);
      else params.delete("search");

      const nextQuery = params.toString();
      const currentQuery = searchParams.toString();

      // Nothing changed — skip the navigation entirely.
      if (nextQuery === currentQuery) return;

      const href = nextQuery ? `${pathname}?${nextQuery}` : pathname;
      startTransition(() => {
        router.push(href, { scroll: false });
      });
    };
  });

  useEffect(() => {
    if (draft === value) return;
    const timer = setTimeout(() => commitRef.current?.(draft), DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [draft, value]);

  return (
    <div className="relative w-full md:w-64">
      <input
        type="text"
        placeholder="Search order ID or product..."
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        className="w-full h-9 pl-10 pr-4 rounded-full border border-gray-200 bg-gray-50 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
      />
    </div>
  );
}
