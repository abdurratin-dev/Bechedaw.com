"use client";

import {
  useDebouncedFilterValue,
  useFilterNavigation,
} from "./url-filter-state";

/**
 * Search input — debounced so typing doesn't trigger a navigation on
 * every keystroke. Commits `q` to the URL; clearing it removes the
 * parameter.
 */
export function BrowseSearch({ value }: { value: string }) {
  const { applyFilters, isPending } = useFilterNavigation();
  const [draft, setDraft] = useDebouncedFilterValue(value, (committed) =>
    applyFilters({ q: committed.trim() || null })
  );

  return (
    <div className="flex flex-col">
      <label
        htmlFor="browse-search"
        className="text-xs font-medium text-gray-600 mb-1"
      >
        Search
      </label>
      <input
        id="browse-search"
        type="text"
        placeholder="Search products..."
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        aria-busy={isPending}
        className={`h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none ${
          isPending ? "opacity-70" : ""
        }`}
      />
    </div>
  );
}
