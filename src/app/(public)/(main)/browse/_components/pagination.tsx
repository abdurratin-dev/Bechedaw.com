"use client";

import { Button } from "@/components/ui/button";
import { useFilterNavigation } from "./url-filter-state";
import type { BrowseMeta } from "./listing-grid";

/**
 * Build a compact page list: all pages when few, otherwise first/last
 * plus the pages around the current one, separated by ellipses.
 */
function pageNumbers(current: number, total: number): (number | "…")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const wanted = [1, current - 1, current, current + 1, total].filter(
    (page) => page >= 1 && page <= total
  );
  const unique = [...new Set(wanted)].sort((a, b) => a - b);

  const pages: (number | "…")[] = [];
  let previous = 0;
  for (const page of unique) {
    if (page - previous > 1) pages.push("…");
    pages.push(page);
    previous = page;
  }
  return pages;
}

/**
 * URL-driven pagination: every control preserves the active filters and
 * only changes `page` (page 1 removes the parameter). Disabled states
 * mirror the backend's pagination metadata.
 */
export function Pagination({ meta }: { meta: BrowseMeta }) {
  const { applyFilters, isPending } = useFilterNavigation();

  const currentPage = meta.page;
  const totalPages = Math.max(meta.totalPages, 1);

  const goToPage = (page: number) =>
    applyFilters({ page: page <= 1 ? null : String(page) });

  return (
    <div
      aria-busy={isPending}
      className={`mt-8 flex items-center justify-between transition-opacity ${
        isPending ? "opacity-70" : ""
      }`}
    >
      <div className="flex -space-x-px items-center">
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={currentPage <= 1}
          onClick={() => goToPage(currentPage - 1)}
        >
          Previous
        </Button>

        {pageNumbers(currentPage, totalPages).map((entry, index) =>
          entry === "…" ? (
            <span
              key={`ellipsis-${index}`}
              className="px-2 py-1 text-sm text-muted-foreground select-none"
              aria-hidden="true"
            >
              …
            </span>
          ) : (
            <Button
              key={entry}
              type="button"
              size="sm"
              variant={entry === currentPage ? "default" : "outline"}
              aria-current={entry === currentPage ? "page" : undefined}
              aria-label={`Go to page ${entry}`}
              disabled={isPending}
              onClick={() => goToPage(entry)}
            >
              {entry}
            </Button>
          )
        )}

        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={currentPage >= totalPages}
          onClick={() => goToPage(currentPage + 1)}
        >
          Next
        </Button>
      </div>

      <div className="text-sm text-muted-foreground">
        Page {currentPage} of {totalPages} &nbsp;|&nbsp; {meta.total} total
        listings
      </div>
    </div>
  );
}
