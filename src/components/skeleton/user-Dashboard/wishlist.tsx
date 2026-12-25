
function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-muted-foreground/15 ${className}`}
    />
  );
}

export default function WishlistSkeleton() {
  return (
    <div
      className="flex flex-col gap-6"
      aria-busy="true"
      aria-label="Loading wishlist"
    >
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <Skeleton className="h-7 w-36" />

        <div className="flex items-center gap-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-9 w-44 rounded-lg" />
        </div>
      </div>

      {/* Wishlist Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm"
          >
            {/* Product Image */}
            <Skeleton className="aspect-[4/3] w-full rounded-none" />

            {/* Product Information */}
            <div className="flex flex-1 flex-col p-4">
              {/* Title */}
              <Skeleton className="mb-3 h-5 w-[85%]" />

              {/* Description */}
              <div className="mb-4 space-y-2">
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-3.5 w-[70%]" />
              </div>

              {/* Price, Condition & Location */}
              <div className="mb-4 flex flex-wrap items-center gap-4">
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-4 w-24" />
              </div>

              {/* Action Buttons */}
              <div className="mt-auto flex items-center justify-between border-t border-border pt-3">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-8 w-24 rounded-md" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-4">
        <Skeleton className="h-9 w-24 rounded-lg" />
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-9 w-24 rounded-lg" />
      </div>
    </div>
  );
}
