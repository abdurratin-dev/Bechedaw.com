"use client";

import { useFilterNavigation } from "./url-filter-state";

/**
 * Sorting options supported by the backend (GET /api/v1/listings
 * `sort`): newest | price_asc | price_desc | popular. "newest" is the
 * backend default, so selecting it removes the parameter from the URL.
 */
const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "popular", label: "Most Popular" },
];

/**
 * Sort dropdown — pushes `sort` to the URL.
 */
export function SortFilter({ value }: { value: string }) {
  const { applyFilters, isPending } = useFilterNavigation();

  return (
    <div className="flex flex-col">
      <label
        htmlFor="browse-sort"
        className="text-xs font-medium text-muted-foreground mb-1"
      >
        Sort by
      </label>
      <select
        id="browse-sort"
        value={value}
        onChange={(e) =>
          applyFilters({
            sort: e.target.value === "newest" ? null : e.target.value,
          })
        }
        aria-busy={isPending}
        className={`h-10 rounded-md border border-input px-3 py-2 text-sm focus:ring-2 focus:ring-[#117A66] outline-none ${
          isPending ? "opacity-70" : ""
        }`}
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
