"use client";

import {
  useDebouncedFilterValue,
  useFilterNavigation,
} from "./url-filter-state";

/**
 * Normalize a typed price into a valid `minPrice`/`maxPrice` query
 * value. Returns `null` (remove the parameter) when the input is empty
 * or not a finite, non-negative number.
 */
function toPriceParam(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const value = Number(trimmed);
  return Number.isFinite(value) && value >= 0 ? String(value) : null;
}

interface PriceFilterProps {
  min: string;
  max: string;
}

/**
 * Min/Max price inputs — each debounced independently; both commit into
 * the same URL (the navigation hook merges them, so quick edits to both
 * fields never overwrite each other).
 */
export function PriceFilter({ min, max }: PriceFilterProps) {
  const { applyFilters, isPending } = useFilterNavigation();

  const [minDraft, setMinDraft] = useDebouncedFilterValue(min, (committed) =>
    applyFilters({ minPrice: toPriceParam(committed) })
  );
  const [maxDraft, setMaxDraft] = useDebouncedFilterValue(max, (committed) =>
    applyFilters({ maxPrice: toPriceParam(committed) })
  );

  const fieldClasses = `h-10 rounded-md border border-input px-3 py-2 text-sm focus:ring-2 focus:ring-[#117A66] outline-none ${
    isPending ? "opacity-70" : ""
  }`;

  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="flex flex-col">
        <label
          htmlFor="browse-min-price"
          className="text-xs font-medium text-muted-foreground mb-1"
        >
          Min Price
        </label>
        <input
          id="browse-min-price"
          type="number"
          inputMode="decimal"
          min="0"
          placeholder="Min"
          value={minDraft}
          onChange={(e) => setMinDraft(e.target.value)}
          aria-busy={isPending}
          className={fieldClasses}
        />
      </div>
      <div className="flex flex-col">
        <label
          htmlFor="browse-max-price"
          className="text-xs font-medium text-muted-foreground mb-1"
        >
          Max Price
        </label>
        <input
          id="browse-max-price"
          type="number"
          inputMode="decimal"
          min="0"
          placeholder="Max"
          value={maxDraft}
          onChange={(e) => setMaxDraft(e.target.value)}
          aria-busy={isPending}
          className={fieldClasses}
        />
      </div>
    </div>
  );
}
