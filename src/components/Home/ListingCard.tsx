import Link from "next/link";
import { ImageIcon } from "lucide-react";
import { formatCondition, type Listing } from "./types";

/**
 * Shared listing card used by the home page featured grid and the
 * marketplace search results. Mirrors the browse page card markup.
 */
export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-gray-200 hover:shadow-md">
      <Link href={`/browse/${listing._id}`} className="flex h-full flex-col">
        <div className="relative aspect-square w-full overflow-hidden bg-gray-100">
          {listing.images?.[0] ? (
            <img
              src={listing.images[0]}
              alt={listing.title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-gray-300">
              <ImageIcon className="h-10 w-10" aria-hidden="true" />
            </div>
          )}
          {listing.isFeatured && (
            <span className="absolute left-2 top-2 rounded bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
              Featured
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-4">
          <h3 className="truncate text-base font-semibold text-gray-900 transition-colors group-hover:text-[#1A7A6D]">
            {listing.title}
          </h3>
          {listing.description && (
            <p className="mt-1 line-clamp-2 text-sm text-gray-500">{listing.description}</p>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-gray-500">
            <span className="text-lg font-bold text-gray-900">${listing.price}</span>
            {listing.condition && <span>{formatCondition(listing.condition)}</span>}
            {listing.location && <span className="truncate">{listing.location}</span>}
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-gray-50 pt-3 text-sm">
            <span className="text-xs text-gray-500">
              {listing.views} view{listing.views === 1 ? "" : "s"}
            </span>
            <span className="font-medium text-[#1A7A6D] group-hover:underline">View Details</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
