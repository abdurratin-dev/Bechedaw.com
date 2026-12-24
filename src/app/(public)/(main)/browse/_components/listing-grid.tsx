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
          <div className="h-16 w-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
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
        <h2 className="text-lg font-bold text-gray-900">
          {meta.total} listing{meta.total !== 1 ? "s" : ""} found
        </h2>
        <p className="text-sm text-gray-600">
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
            <div
              key={listing._id}
              className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="aspect-square w-full rounded-t-xl bg-gray-100 overflow-hidden relative">
                <img
                  src={listing.images?.[0] || "/placeholder.svg"}
                  alt={listing.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
                <div className="absolute top-2 right-2">
                  <StatusBadge status={listing.status} />
                </div>
                {listing.isFeatured && (
                  <div className="absolute top-2 left-2 bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded">
                    Featured
                  </div>
                )}
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-base font-bold text-gray-900 group-hover:text-[#1A7A6D] truncate">
                    {listing.title}
                  </h3>
                </div>
                <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                  {listing.description}
                </p>
                <div className="flex items-center gap-4 mb-3">
                  <span className="text-lg font-bold text-gray-900">
                    ${listing.price}
                  </span>
                  <span className="text-xs font-medium text-gray-500">
                    {listing.condition.charAt(0).toUpperCase() +
                      listing.condition.slice(1)}
                  </span>
                  <span className="text-xs font-medium text-gray-500">
                    {listing.location}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    {listing.views} views
                  </span>
                  <Link
                    href={`/browse/${listing._id}`}
                    className="text-sm font-medium text-[#1A7A6D] hover:text-[#1A7A6D]/80 hover:underline"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showPagination && <Pagination meta={meta} />}
    </>
  );
}
