
function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-muted-foreground/15 ${className}`}
    />
  );
}

export default function OrderDetailsSkeleton() {
  return (
    <div
      className="flex min-h-screen flex-col gap-6 font-sans text-foreground"
      aria-busy="true"
      aria-label="Loading order details"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">

        {/* Page Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Skeleton className="h-10 w-10 shrink-0 rounded-lg" />

            <div className="space-y-2">
              <Skeleton className="h-6 w-36" />
              <Skeleton className="h-4 w-52 max-w-full" />
            </div>
          </div>

          {/* Status Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <Skeleton className="h-7 w-28 rounded-full" />
            <Skeleton className="h-7 w-20 rounded-full" />
            <Skeleton className="h-7 w-20 rounded-full" />
          </div>
        </div>

        {/* Order Summary */}
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">

          <div className="flex items-center gap-3 border-b border-border px-5 py-5">
            <Skeleton className="h-10 w-10 rounded-lg" />

            <div className="space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-52 max-w-full" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 p-5 sm:grid-cols-2 lg:grid-cols-4">

            {/* Order ID */}
            <div className="space-y-3">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-4 w-36" />
            </div>

            {/* Order Date */}
            <div className="space-y-3">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-4 w-28" />
            </div>

            {/* Amount */}
            <div className="space-y-3">
              <Skeleton className="h-3 w-28" />
              <Skeleton className="h-7 w-28" />
            </div>

            {/* Payment Status */}
            <div className="space-y-3">
              <Skeleton className="h-3 w-28" />
              <Skeleton className="h-6 w-20 rounded-full" />
            </div>
          </div>
        </div>

        {/* Order Timeline */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">

          <div className="mb-6 flex items-center gap-3">
            <Skeleton className="h-10 w-10 rounded-lg" />

            <div className="space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-48 max-w-full" />
            </div>
          </div>

          {/* Timeline Steps */}
          <div className="flex flex-col gap-7 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="flex items-center gap-3 sm:flex-1 sm:flex-col sm:items-center"
              >
                <Skeleton className="h-10 w-10 shrink-0 rounded-full" />

                <div className="space-y-2 sm:flex sm:flex-col sm:items-center">
                  <Skeleton className="h-3.5 w-28" />
                  <Skeleton className="h-3 w-20" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Product & Seller Information */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

          {/* Product Information */}
          <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">

            <div className="mb-5 flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-lg" />

              <div className="space-y-2">
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-3 w-48 max-w-full" />
              </div>
            </div>

            {/* Listing Mini Card */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <Skeleton className="aspect-square w-full shrink-0 rounded-xl sm:h-32 sm:w-32" />

              <div className="flex-1 space-y-3">
                <Skeleton className="h-5 w-4/5" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-20" />
              </div>
            </div>

            {/* Product Description */}
            <div className="mt-5 space-y-3 rounded-xl border border-border bg-muted/40 p-4">
              <Skeleton className="h-3 w-32" />

              <div className="space-y-2">
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-3.5 w-[95%]" />
                <Skeleton className="h-3.5 w-[80%]" />
              </div>
            </div>
          </div>

          {/* Seller Information */}
          <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">

            <div className="mb-5 flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-lg" />

              <div className="space-y-2">
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-3 w-48 max-w-full" />
              </div>
            </div>

            {/* Seller Card */}
            <div className="flex flex-col gap-4 rounded-xl border border-border bg-muted/30 p-4 sm:flex-row sm:items-center">
              <Skeleton className="h-14 w-14 shrink-0 rounded-full" />

              <div className="min-w-0 flex-1 space-y-3">
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-3 w-48 max-w-full" />
                <Skeleton className="h-3 w-32" />
              </div>
            </div>
          </div>
        </div>

        {/* Shipping Address */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">

          <div className="mb-5 flex items-center gap-3">
            <Skeleton className="h-10 w-10 rounded-lg" />

            <div className="space-y-2">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-3 w-52 max-w-full" />
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-xl border border-border bg-muted/30 p-4">
            <Skeleton className="h-11 w-11 shrink-0 rounded-full" />

            <div className="flex-1 space-y-3">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-3 w-28" />
              <Skeleton className="h-3 w-[85%] max-w-sm" />
            </div>
          </div>
        </div>

        {/* Order Actions */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">

          <div className="mb-5 flex items-center gap-3">
            <Skeleton className="h-10 w-10 rounded-lg" />

            <div className="space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-56 max-w-full" />
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Skeleton className="h-10 w-44 rounded-md" />
            <Skeleton className="h-10 w-36 rounded-md" />
          </div>
        </div>

      </div>
    </div>
  );
}
