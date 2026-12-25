"use client";

import {
  useDebouncedFilterValue,
  useFilterNavigation,
} from "./url-filter-state";

/**
 * Search input — debounced so typing doesn't trigger a navigation on
 * every keystroke. Commits `q` to the URL; clearing it removes the
 * parameter.
 *
 * `id` lets the same control be rendered twice on a page (inline mobile
 * search + filter sheet) without duplicate DOM ids.
 */
export function BrowseSearch({
  value,
  id = "browse-search",
}: {
  value: string;
  id?: string;
}) {
  const { applyFilters, isPending } = useFilterNavigation();
  const [draft, setDraft] = useDebouncedFilterValue(value, (committed) =>
    applyFilters({ q: committed.trim() || null })
  );

  return (
    <div className="flex flex-col">
      <label
        htmlFor={id}
        className="mb-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground"
      >
        Search
      </label>
      <input
        id={id}
        type="search"
        placeholder="Search products..."
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        aria-busy={isPending}
        className={`h-11 w-full rounded-lg border border-input bg-card px-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-shadow focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/25 ${
          isPending ? "opacity-70" : ""
        }`}
      />
    </div>
  );
}
