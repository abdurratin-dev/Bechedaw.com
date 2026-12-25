
function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-muted-foreground/15 ${className}`}
    />
  );
}

export default function UserDashboardSkeleton() {
  return (
    <div
      className="flex flex-col gap-6"
      aria-busy="true"
      aria-label="Loading dashboard"
    >
      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="flex min-h-40 flex-col justify-between rounded-xl border border-border bg-card p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-10 w-10 rounded-lg" />
            </div>

            <div className="space-y-3">
              <Skeleton className="h-8 w-24" />
              <Skeleton className="h-3 w-36" />
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="overflow-hidden rounded-xl border border-border bg-card p-6 shadow-sm">
        {/* Heading */}
        <div className="mb-6 flex items-center justify-between">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-8 w-20 rounded-lg" />
        </div>

        {/* Orders Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-sm">
            <thead>
              <tr className="border-b border-border">
                {[
                  "Order ID",
                  "Product",
                  "Amount",
                  "Status",
                  "Payment",
                  "Date",
                ].map((item) => (
                  <th key={item} className="px-4 py-4 text-left">
                    <Skeleton className="h-4 w-20" />
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {Array.from({ length: 5 }).map((_, index) => (
                <tr
                  key={index}
                  className="border-b border-border last:border-0"
                >
                  <td className="px-4 py-5">
                    <Skeleton className="h-4 w-24" />
                  </td>

                  <td className="px-4 py-5">
                    <Skeleton className="h-4 w-32" />
                  </td>

                  <td className="px-4 py-5">
                    <Skeleton className="ml-auto h-4 w-16" />
                  </td>

                  <td className="px-4 py-5">
                    <Skeleton className="h-6 w-20 rounded-full" />
                  </td>

                  <td className="px-4 py-5">
                    <Skeleton className="h-6 w-20 rounded-full" />
                  </td>

                  <td className="px-4 py-5">
                    <Skeleton className="h-4 w-24" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Reviews */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
        {/* Heading */}
        <div className="mb-6 flex items-center justify-between">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-8 w-20 rounded-lg" />
        </div>

        {/* Review Items */}
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center gap-4 rounded-lg bg-muted p-3"
            >
              {/* Image */}
              <Skeleton className="h-12 w-12 shrink-0 rounded-lg" />

              {/* Review Information */}
              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-4 w-40 max-w-full" />
                <Skeleton className="h-3 w-28" />

                {/* Stars */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Skeleton
                      key={starIndex}
                      className="h-3 w-3 rounded-sm"
                    />
                  ))}
                </div>
              </div>

              {/* Date */}
              <Skeleton className="h-4 w-24 shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
