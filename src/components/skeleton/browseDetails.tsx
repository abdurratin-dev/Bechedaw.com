
function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-muted-foreground/15 ${className}`}
    />
  );
}

export default function ProductDetailsSkeleton() {
  return (
    <div
      className="min-h-screen bg-muted font-sans text-foreground"
      aria-busy="true"
      aria-label="Loading listing details"
    >
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <Skeleton className="h-10 w-36 rounded-full" />

          <div className="flex items-center gap-2">
            <Skeleton className="h-7 w-20 rounded-full" />
            <Skeleton className="h-7 w-20 rounded-full" />
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">

          {/* Image Gallery */}
          <div className="space-y-4">
            <Skeleton className="aspect-square w-full rounded-xl" />

            {/* Thumbnail Images */}
            <div className="grid grid-cols-3 gap-2">
              {Array.from({ length: 3 }).map((_, index) => (
                <Skeleton
                  key={index}
                  className="h-24 w-full rounded-lg"
                />
              ))}
            </div>
          </div>

          {/* Listing Details */}
          <div className="space-y-6">

            {/* Title */}
            <div className="space-y-3">
              <Skeleton className="h-8 w-[90%]" />
              <Skeleton className="h-8 w-[65%]" />
            </div>

            {/* Seller Information */}
            <div className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 shrink-0 rounded-full" />

              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>

            {/* Information Cards */}
            <div className="grid grid-cols-2 gap-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="flex min-h-[92px] flex-col justify-center gap-2 rounded-xl border border-border bg-card p-4"
                >
                  <Skeleton className="h-3 w-20" />
                  <Skeleton className="h-6 w-28" />
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="space-y-4 rounded-xl border border-border bg-card p-4">
              <Skeleton className="h-3 w-28" />

              <div className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-[95%]" />
                <Skeleton className="h-4 w-[90%]" />
                <Skeleton className="h-4 w-[65%]" />
              </div>
            </div>

            {/* Views & Created Date */}
            <div className="flex items-center justify-between border-t border-border pt-4">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-4 w-32" />
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <Skeleton className="h-11 w-28 rounded-full" />
              <Skeleton className="h-11 w-32 rounded-full" />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
