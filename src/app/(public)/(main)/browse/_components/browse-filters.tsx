"use client";

import type { Category } from "@/components/Home/types";
import { Button } from "@/components/ui/button";
import { useFilterNavigation } from "./url-filter-state";
import { BrowseSearch } from "./browse-search";
import { CategoryFilter } from "./category-filter";
import { ConditionFilter } from "./condition-filter";
import { LocationFilter } from "./location-filter";
import { PriceFilter } from "./price-filter";
import { SortFilter } from "./sort-filter";

/**
 * Validated filter state parsed from the URL on the server and passed
 * down as serializable props (the URL remains the single source of
 * truth — no duplicate state lives in the client).
 */
export interface ParsedFilters {
  q: string;
  categoryId: string;
  condition: string;
  location: string;
  minPrice: string;
  maxPrice: string;
  sort: string;
  page: number;
  limit: number;
}

interface BrowseFiltersProps {
  categories: Category[];
  filters: ParsedFilters;
}

/**
 * Filter sidebar. Every control writes to the URL through
 * `useFilterNavigation`; this panel only composes them and provides the
 * Clear Filters action (which removes every filter parameter at once and
 * resets pagination).
 */
export default function BrowseFilters({
  categories,
  filters,
}: BrowseFiltersProps) {
  const { applyFilters, isPending } = useFilterNavigation();

  const clearFilters = () =>
    applyFilters({
      q: null,
      categoryId: null,
      condition: null,
      location: null,
      minPrice: null,
      maxPrice: null,
      sort: null,
    });

  const hasActiveFilters = Boolean(
    filters.q ||
      filters.categoryId ||
      filters.condition ||
      filters.location ||
      filters.minPrice ||
      filters.maxPrice ||
      filters.sort !== "newest"
  );

  return (
    <aside className="w-full md:w-72 lg:w-80 shrink-0">
      <div
        aria-busy={isPending}
        className={`bg-white border border-gray-200 rounded-xl shadow-sm p-6 sticky top-4 transition-opacity ${
          isPending ? "opacity-70" : ""
        }`}
      >
        <h2 className="text-sm font-semibold text-gray-800 mb-4">
          Filter Products
        </h2>

        <div className="flex flex-col gap-4">
          <BrowseSearch value={filters.q} />
          <CategoryFilter categories={categories} value={filters.categoryId} />
          <ConditionFilter value={filters.condition} />
          <LocationFilter value={filters.location} />
          <PriceFilter min={filters.minPrice} max={filters.maxPrice} />
          <SortFilter value={filters.sort} />

          <Button
            type="button"
            variant="outline"
            className="w-full mt-2"
            onClick={clearFilters}
            disabled={isPending || !hasActiveFilters}
          >
            Clear Filters
          </Button>
        </div>
      </div>
    </aside>
  );
}
