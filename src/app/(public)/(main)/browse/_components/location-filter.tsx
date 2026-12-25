"use client";

import {
  useDebouncedFilterValue,
  useFilterNavigation,
} from "./url-filter-state";

/**
 * Location input — debounced like search; commits `location` to the URL
 * (backend matches it case-insensitively).
 */
export function LocationFilter({ value }: { value: string }) {
  const { applyFilters, isPending } = useFilterNavigation();
  const [draft, setDraft] = useDebouncedFilterValue(value, (committed) =>
    applyFilters({ location: committed.trim() || null })
  );

  return (
    <div className="flex flex-col">
      <label
        htmlFor="browse-location"
        className="text-xs font-medium text-muted-foreground mb-1"
      >
        Location
      </label>
      <input
        id="browse-location"
        type="text"
        placeholder="City, area..."
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        aria-busy={isPending}
        className={`h-10 rounded-md border border-input px-3 py-2 text-sm focus:ring-2 focus:ring-[#117A66] outline-none ${
          isPending ? "opacity-70" : ""
        }`}
      />
    </div>
  );
}
