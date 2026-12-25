import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { ListingCard } from "./ListingCard";
import type { Listing } from "./types";

interface FeaturedListingsProps {
  listings: Listing[];
  error?: boolean;
}

const FeaturedListings = ({ listings, error = false }: FeaturedListingsProps) => {
  const listingsFreash = listings.filter((list)=> list.isFeatured )
  return (
    <section aria-labelledby="featured-heading" className="border-y border-border/70 bg-muted/60 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 id="featured-heading" className="text-2xl font-bold text-foreground">
              Fresh listings
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              The latest items added by sellers on Bechedaw.
            </p>
          </div>
          <Link
            href="/browse"
            className="flex shrink-0 items-center gap-1 text-sm font-semibold text-[#117A66] hover:underline"
          >
            View All Listings <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        {error ? (
          <div role="alert" className="rounded-xl border border-red-100 bg-red-50 p-8 text-center">
            <p className="text-sm font-medium text-red-700">Couldn&apos;t load listings right now.</p>
            <Link href="/browse" className="mt-2 inline-block text-sm font-semibold text-[#117A66] hover:underline">
              Browse all listings instead
            </Link>
          </div>
        ) : listings.length === 0 ? (
          <EmptyState
            title="No listings yet"
            description="Check back soon — new items are added by sellers all the time."
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {listingsFreash.map((listing) => (
              <ListingCard key={listing._id} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedListings;
