
function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-muted-foreground/15 ${className}`}
    />
  );
}

export default function ReviewsSkeleton() {
  return (
    <div
      className="flex flex-col gap-6"
      aria-busy="true"
      aria-label="Loading reviews"
    >
      {/* Page Heading */}
      <Skeleton className="h-7 w-36" />

      {/* Review Cards */}
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="rounded-xl border border-border bg-card p-6 shadow-sm"
          >
            <div className="flex items-start gap-4">

              {/* Product Image */}
              <Skeleton className="h-12 w-12 shrink-0 rounded-lg" />

              {/* Review Information */}
              <div className="min-w-0 flex-1">

                {/* Product Title + Date */}
                <div className="flex items-start justify-between gap-4">
                  <Skeleton className="h-4 w-48 max-w-[65%]" />
                  <Skeleton className="h-3 w-24 shrink-0" />
                </div>

                {/* Seller Name */}
                <Skeleton className="mt-3 h-3 w-32" />

                {/* Rating Stars */}
                <div className="mt-3 flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Skeleton
                      key={starIndex}
                      className="h-3.5 w-3.5 rounded-sm"
                    />
                  ))}
                </div>

                {/* Review Comment */}
                <div className="mt-3 space-y-2">
                  <Skeleton className="h-3.5 w-full" />
                  <Skeleton className="h-3.5 w-[85%]" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
