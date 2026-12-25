import Link from "next/link";
import { StatusBadge } from "../ui/status-badge";
import { Listing } from "./types";

/**
 * Shared listing card used by the home page featured grid and the
 * marketplace search results. Mirrors the browse page card markup.
 */
export function ListingCard({ listing }: { listing: Listing }) {
  return (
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
            <p className="text-lg font-bold text-[#117A66]">${listing.price}</p>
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
  );
}
