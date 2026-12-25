import Link from "next/link";
import { StatusBadge } from "@/components/ui/status-badge";
import { EmptyState } from "@/components/ui/empty-state";
import type { Listing } from "@/components/Home/types";
import { Pagination } from "./pagination";

/**
 * Pagination metadata exactly as returned by GET /api/v1/listings.
 */
export interface BrowseMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface ListingGridProps {
  listings: Listing[];
  meta: BrowseMeta;
}

/**
 * Server Component: renders the result count, the listing cards (markup
 * preserved from the original client page), empty/boundary states and
 * the pagination controls. All data already filtered and paginated by
 * the backend — nothing is filtered here.
 */
export function ListingGrid({ listings, meta }: ListingGridProps) {
  // No results at all for the current filter combination.
  if (meta.total === 0) {
    return (
      <EmptyState
        title="No listings found"
        description="Try adjusting your search or filter criteria."
        icon={
          <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center text-muted-foreground/70">
            🔍
          </div>
        }
      />
    );
  }

  const totalPages = Math.max(meta.totalPages, 1);
  // The requested page is past the end (or a page-size change shrank the
  // result set) — show a boundary state plus pagination so the user can
  // navigate back instead of getting stuck.
  const outOfRangePage = meta.page > meta.totalPages;
  const showPagination = meta.totalPages > 1 || outOfRangePage;

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-foreground">
          {meta.total} listing{meta.total !== 1 ? "s" : ""} found
        </h2>
        <p className="text-sm text-muted-foreground">
          Page {meta.page} of {totalPages}
        </p>
      </div>

      {listings.length === 0 ? (
        <EmptyState
          title="No listings on this page"
          description="This page has no listings. Jump back or adjust your filters."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {listings.map((listing) => (
            <Link
              key={listing._id}
              href={`/browse/${listing._id}`}
              className="group block h-full"
            >
              <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-200 hover:border-[#117A66]/50 hover:shadow-md">
                {/* Product Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={listing.images?.[0] || "/placeholder.svg"}
                    alt={listing.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />

                  <div className="absolute right-2 top-2">
                    <StatusBadge status={listing.status} />
                  </div>

                  {listing.isFeatured && (
                    <span className="absolute left-2 top-2 rounded-md bg-[#117A66] px-2 py-1 text-xs font-medium text-white">
                      Featured
                    </span>
                  )}
                </div>

                {/* Product Information */}
                <div className="flex flex-1 flex-col p-3 sm:p-4">
                  <h3 className="line-clamp-1 text-sm font-semibold text-foreground transition-colors group-hover:text-[#117A66] sm:text-base">
                    {listing.title}
                  </h3>

                  <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground sm:text-sm">
                    {listing.description}
                  </p>

                  <div className="mt-3">
                    <p className="text-lg font-bold text-[#117A66]">
                      ${listing.price}
                    </p>
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-3 mt-3">
                    <span className="truncate text-xs text-muted-foreground">
                      {listing.location}
                    </span>

                    <span className="shrink-0 text-xs text-muted-foreground">
                      {listing.views} views
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs capitalize text-muted-foreground">
                      {listing.condition}
                    </span>

                    <span className="text-sm font-medium text-[#117A66] transition-colors group-hover:underline">
                      View Details →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {showPagination && <Pagination meta={meta} />}
    </>
  );
}
