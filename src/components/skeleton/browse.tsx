import { Skeleton } from "@/components/ui/skeleton";

function ListingCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      {/* Image */}
      <Skeleton className="aspect-[4/3] w-full rounded-none" />

      {/* Content */}
      <div className="space-y-3 p-4">
        {/* Title */}
        <Skeleton className="h-5 w-3/4" />

        {/* Description */}
        <div className="space-y-2">
          <Skeleton className="h-3.5 w-full" />
          <Skeleton className="h-3.5 w-2/3" />
        </div>

        {/* Price */}
        <Skeleton className="h-6 w-1/3" />

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border pt-3">
          <Skeleton className="h-3.5 w-1/3" />
          <Skeleton className="h-3.5 w-1/4" />
        </div>
      </div>
    </div>
  );
}

function FilterSidebarSkeleton() {
  return (
    <aside className="hidden lg:block">
      <div className="sticky top-24 space-y-5 rounded-xl border border-border bg-card p-5">
        <Skeleton className="h-5 w-28" />

        {/* Search */}
        <Skeleton className="h-10 w-full rounded-lg" />

        {/* Filter Groups */}
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="space-y-3">
            <Skeleton className="h-4 w-24" />

            {item === 2 ? (
              <div className="flex gap-2">
                <Skeleton className="h-10 flex-1 rounded-lg" />
                <Skeleton className="h-10 flex-1 rounded-lg" />
              </div>
            ) : (
              <div className="space-y-2">
                <Skeleton className="h-9 w-full rounded-lg" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
}

function BrowseToolbarSkeleton() {
  return (
    <div className="mb-5 space-y-4">
      {/* Search and Sort */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Skeleton className="h-11 flex-1 rounded-lg" />
        <Skeleton className="h-11 w-full rounded-lg sm:w-36" />
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-2 overflow-hidden">
        <Skeleton className="h-7 w-20 shrink-0 rounded-full" />
        <Skeleton className="h-7 w-24 shrink-0 rounded-full" />
        <Skeleton className="h-7 w-20 shrink-0 rounded-full" />
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-4 w-20" />
      </div>
    </div>
  );
}

export default function BrowseLoading() {
  return (
    <main
      role="status"
      aria-label="Loading listings"
      aria-busy="true"
      className="min-h-screen bg-background"
    >
      <span className="sr-only">Loading listings, please wait...</span>

      {/* Page Header */}
      <header className="border-b border-border bg-card">
        <div className="container-page py-6 sm:py-8">
          <Skeleton className="mb-3 h-3.5 w-32" />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3">
              <Skeleton className="h-8 w-52 sm:h-9 sm:w-64" />
              <Skeleton className="h-4 w-64 max-w-full sm:w-96" />
            </div>

            <Skeleton className="h-4 w-20" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container-page py-6 lg:py-8">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[20rem_minmax(0,1fr)]">

          {/* Desktop Filters */}
          <FilterSidebarSkeleton />

          {/* Listings */}
          <section className="min-w-0">
            <BrowseToolbarSkeleton />

            {/* Listing Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <ListingCardSkeleton key={index} />
              ))}
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}