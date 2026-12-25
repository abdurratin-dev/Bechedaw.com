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
  /**
   * "sidebar"  — desktop sticky rail (rendered by the page directly)
   * "sheet"    — content inside the mobile bottom sheet (search is
   *              rendered inline on mobile, so it is skipped there to
   *              avoid a duplicate control)
   */
  variant?: "sidebar" | "sheet";
}

/**
 * Filter panel. Every control writes to the URL through
 * `useFilterNavigation`; this panel only composes them and provides the
 * Clear Filters action (which removes every filter parameter at once and
 * resets pagination).
 */
export default function BrowseFilters({
  categories,
  filters,
  variant = "sidebar",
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

  const panel = (
    <div
      aria-busy={isPending}
      className={`rounded-xl border border-border bg-card p-5 shadow-e1 transition-opacity sm:p-6 ${
        isPending ? "opacity-70" : ""
      } ${variant === "sidebar" ? "lg:sticky lg:top-24" : ""}`}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          {variant === "sheet" ? "Filters" : "Filter products"}
        </h2>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={clearFilters}
          disabled={isPending || !hasActiveFilters}
          className="text-[#117A66] disabled:text-muted-foreground"
        >
          Clear all
        </Button>
      </div>

      <div className="flex flex-col gap-4">
        {variant === "sheet" && <BrowseSearch value={filters.q} id="browse-search-sheet" />}
        <CategoryFilter categories={categories} value={filters.categoryId} />
        <ConditionFilter value={filters.condition} />
        <LocationFilter value={filters.location} />
        <PriceFilter min={filters.minPrice} max={filters.maxPrice} />
        <SortFilter value={filters.sort} />
      </div>
    </div>
  );

  if (variant === "sheet") return panel;

  return (
    <aside className="hidden w-full lg:block">
      <div className="flex flex-col gap-4">{panel}</div>
    </aside>
  );
}
