"use client";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

/**
 * Map of URL query parameters to update. `null` (or `""`) removes the
 * parameter from the URL.
 */
export type FilterUpdates = Record<string, string | null>;

/**
 * Navigation hook for filter/pagination controls.
 *
 * The URL is the single source of truth: every update reads the current
 * query string, applies the change, and pushes the new URL inside a
 * transition (so the previous results stay visible while the server
 * renders the new ones — no full-page loading flicker).
 *
 * A synchronous ref mirror of the query string prevents stale-parameter
 * races when two controls commit in quick succession (e.g. min price and
 * max price): the second update is always built on top of the first.
 *
 * Changing any filter resets `page` (unless `page` itself is being set).
 */
export function useFilterNavigation() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  // Mirror of the current query string, updated synchronously on every
  // commit so rapid successive updates never overwrite each other.
  const paramsRef = useRef(searchParams.toString());

  // Re-sync the mirror whenever the real URL changes (navigation
  // completed, or browser Back/Forward).
  useEffect(() => {
    paramsRef.current = searchParams.toString();
  }, [searchParams]);

  const applyFilters = useCallback(
    (updates: FilterUpdates) => {
      const params = new URLSearchParams(paramsRef.current);

      for (const [key, value] of Object.entries(updates)) {
        if (value === null || value === "") params.delete(key);
        else params.set(key, value);
      }

      // Applying a filter resets pagination unless the page itself changed.
      if (!("page" in updates)) params.delete("page");

      const nextQuery = params.toString();

      // Nothing changed — skip the navigation entirely (no duplicate
      // history entries, no redundant server fetches).
      if (nextQuery === paramsRef.current) return;

      paramsRef.current = nextQuery;
      const href = nextQuery ? `${pathname}?${nextQuery}` : pathname;
      startTransition(() => {
        router.push(href, { scroll: false });
      });
    },
    [router, pathname]
  );

  return { applyFilters, isPending };
}

/**
 * Local draft state for text/price inputs that commit to the URL.
 *
 * - Typing updates only the draft; a debounce pushes it to the URL.
 * - When the URL changes externally (Back/Forward, Clear Filters, a
 *   sibling control), the draft re-syncs during render using the
 *   guarded prev-value pattern (the lint-approved way to adjust state
 *   when props change — no effects, no lost focus).
 */
export function useDebouncedFilterValue(
  urlValue: string,
  commit: (value: string) => void,
  delay = 400
): [string, (value: string) => void] {
  const [draft, setDraft] = useState(urlValue);
  const [prevUrlValue, setPrevUrlValue] = useState(urlValue);

  if (urlValue !== prevUrlValue) {
    setPrevUrlValue(urlValue);
    setDraft(urlValue);
  }

  // Keep the latest commit callback without re-arming the timer on
  // every render.
  const commitRef = useRef(commit);
  useEffect(() => {
    commitRef.current = commit;
  });

  useEffect(() => {
    if (draft === urlValue) return;
    const timer = setTimeout(() => commitRef.current(draft), delay);
    return () => clearTimeout(timer);
  }, [draft, urlValue, delay]);

  return [draft, setDraft];
}
