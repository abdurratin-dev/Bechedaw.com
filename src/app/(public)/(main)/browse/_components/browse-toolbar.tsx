
"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import type { Category } from "@/components/Home/types";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useFilterNavigation } from "./url-filter-state";
import { BrowseSearch } from "./browse-search";
import BrowseFilters, { type ParsedFilters } from "./browse-filters";

interface BrowseToolbarProps {
  filters: ParsedFilters;
  categories: Category[];
}

const CONDITION_LABELS: Record<string, string> = {
  new: "New",
  "like-new": "Like new",
  used: "Used",
  refurbished: "Refurbished",
};

const SORT_LABELS: Record<string, string> = {
  price_asc: "Price: low to high",
  price_desc: "Price: high to low",
  popular: "Most popular",
};

interface Chip {
  key: string;
  label: string;
  clear: () => void;
}

export function BrowseToolbar({
  filters,
  categories,
}: BrowseToolbarProps) {
  const [sheetOpen, setSheetOpen] = useState(false);

  const { applyFilters, isPending } = useFilterNavigation();

  const activeFilterCount = [
    filters.categoryId,
    filters.condition,
    filters.location,
    filters.minPrice || filters.maxPrice ? "price" : "",
    filters.sort !== "newest" ? filters.sort : "",
  ].filter(Boolean).length;

  const chips = useMemo<Chip[]>(() => {
    const list: Chip[] = [];

    if (filters.q) {
      list.push({
        key: "q",
        label: `“${filters.q}”`,
        clear: () => applyFilters({ q: null }),
      });
    }

    if (filters.categoryId) {
      const category = categories.find(
        (c) => c._id === filters.categoryId
      );

      list.push({
        key: "categoryId",
        label: category?.name ?? "Category",
        clear: () => applyFilters({ categoryId: null }),
      });
    }

    if (filters.condition) {
      list.push({
        key: "condition",
        label:
          CONDITION_LABELS[filters.condition] ??
          filters.condition,
        clear: () => applyFilters({ condition: null }),
      });
    }

    if (filters.location) {
      list.push({
        key: "location",
        label: filters.location,
        clear: () => applyFilters({ location: null }),
      });
    }

    if (filters.minPrice || filters.maxPrice) {
      const min = filters.minPrice || "0";
      const max = filters.maxPrice || "Any";

      list.push({
        key: "price",
        label: `$${min} – $${max}`,
        clear: () =>
          applyFilters({
            minPrice: null,
            maxPrice: null,
          }),
      });
    }

    if (filters.sort !== "newest") {
      list.push({
        key: "sort",
        label: SORT_LABELS[filters.sort] ?? filters.sort,
        clear: () => applyFilters({ sort: null }),
      });
    }

    return list;
  }, [filters, categories, applyFilters]);

  const clearAllFilters = () => {
    applyFilters({
      q: null,
      categoryId: null,
      condition: null,
      location: null,
      minPrice: null,
      maxPrice: null,
      sort: null,
    });
  };

  return (
    <div className="mb-5 flex flex-col gap-3">
      {/* Search and Filter Button */}
      <div className="flex gap-2 lg:hidden">
        <div className="min-w-0 flex-1">
          <BrowseSearch
            value={filters.q}
            id="browse-search-inline"
          />
        </div>

        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          aria-haspopup="dialog"
          className="relative mt-auto inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
        >
          <SlidersHorizontal
            className="size-4"
            aria-hidden="true"
          />

          <span>Filters</span>

          {activeFilterCount > 0 && (
            <span className="inline-flex size-5 items-center justify-center rounded-full bg-[#117A66] text-[11px] font-semibold text-white">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {/* Active Filter Chips */}
      {chips.length > 0 && (
        <div
          className="flex flex-wrap items-center gap-2"
          aria-label="Active filters"
        >
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Active:
          </span>

          {chips.map((chip) => (
            <span
              key={chip.key}
              className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-[#117A66]/25 bg-[#EEF8F5] py-1 pl-3 pr-1.5 text-xs font-medium text-[#0E5B4C] dark:border-[#159A82]/30 dark:bg-[#16332C] dark:text-[#7FD3C1]"
            >
              <span className="truncate">{chip.label}</span>

              <button
                type="button"
                onClick={chip.clear}
                aria-label={`Remove filter ${chip.label}`}
                disabled={isPending}
                className="inline-flex size-6 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-[#117A66]/15 focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-50"
              >
                <X
                  className="size-3.5"
                  aria-hidden="true"
                />
              </button>
            </span>
          ))}

          <button
            type="button"
            onClick={clearAllFilters}
            disabled={isPending}
            className="inline-flex h-8 items-center rounded-lg px-2.5 text-xs font-semibold text-[#117A66] underline-offset-2 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-50 dark:text-[#4DC7B1]"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Mobile and Tablet Filter Sheet */}
      <Sheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
      >
        <SheetContent
          side="bottom"
          className="max-h-[85vh] overflow-y-auto rounded-t-2xl border-border bg-background"
        >
          <SheetHeader>
            <SheetTitle className="text-left text-lg font-semibold text-foreground">
              Filter listings
            </SheetTitle>

            <SheetDescription className="text-left">
              Narrow results by category, condition, location and price.
            </SheetDescription>
          </SheetHeader>

          <div className="mt-5">
            <BrowseFilters
              categories={categories}
              filters={filters}
              variant="sheet"
            />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
