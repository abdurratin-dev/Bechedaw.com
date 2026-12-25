
function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-muted-foreground/15 ${className}`}
    />
  );
}

export default function AdminReviewsSkeleton() {
  return (
    <div
      className="flex flex-col gap-6"
      aria-busy="true"
      aria-label="Loading admin reviews"
    >
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-4 w-72 max-w-full" />
        </div>

        {/* Total Reviews */}
        <div className="rounded-lg border border-border bg-card px-4 py-3">
          <Skeleton className="h-4 w-32" />
        </div>
      </div>

      {/* Review Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        {/* Total Reviews Card */}
        <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-sm">
          <Skeleton className="h-12 w-12 shrink-0 rounded-xl" />

          <div className="space-y-2">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-7 w-16" />
          </div>
        </div>

        {/* Average Rating Card */}
        <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-sm">
          <Skeleton className="h-12 w-12 shrink-0 rounded-xl" />

          <div className="space-y-2">
            <Skeleton className="h-4 w-28" />

            <div className="flex items-center gap-2">
              <Skeleton className="h-7 w-16" />
              <Skeleton className="h-3 w-12" />
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">

        {/* Table Heading */}
        <div className="space-y-2 border-b border-border px-5 py-4">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-3 w-72 max-w-full" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-sm">

            {/* Table Header */}
            <thead className="border-b border-border bg-muted/50">
              <tr>
                {[
                  "Reviewer",
                  "Rating",
                  "Seller",
                  "Listing",
                  "Comment",
                  "Date",
                  "Actions",
                ].map((header, index) => (
                  <th
                    key={header}
                    className={`px-5 py-4 ${
                      index === 6 ? "text-right" : "text-left"
                    }`}
                  >
                    <Skeleton
                      className={`h-4 ${
                        index === 0
                          ? "w-20"
                          : index === 1
                            ? "w-14"
                            : index === 2
                              ? "w-14"
                              : index === 3
                                ? "w-16"
                                : index === 4
                                  ? "w-20"
                                  : index === 5
                                    ? "w-12"
                                    : "ml-auto w-16"
                      }`}
                    />
                  </th>
                ))}
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-border">
              {Array.from({ length: 6 }).map((_, index) => (
                <tr key={index}>

                  {/* Reviewer */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-10 w-10 shrink-0 rounded-full" />
                      <Skeleton className="h-4 w-28" />
                    </div>
                  </td>

                  {/* Rating Stars */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, starIndex) => (
                          <Skeleton
                            key={starIndex}
                            className="h-3.5 w-3.5 rounded-sm"
                          />
                        ))}
                      </div>

                      <Skeleton className="h-3 w-8" />
                    </div>
                  </td>

                  {/* Seller */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-4 w-28" />
                  </td>

                  {/* Listing */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-4 w-32" />
                  </td>

                  {/* Comment */}
                  <td className="px-5 py-4">
                    <div className="space-y-2">
                      <Skeleton className="h-3.5 w-40" />
                      <Skeleton className="h-3.5 w-24" />
                    </div>
                  </td>

                  {/* Date */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-4 w-24" />
                  </td>

                  {/* Remove Action */}
                  <td className="px-5 py-4">
                    <div className="flex justify-end">
                      <Skeleton className="h-8 w-24 rounded-md" />
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="flex items-center justify-between border-t border-border bg-muted/30 px-5 py-4">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-3 w-24" />
        </div>
      </div>
    </div>
  );
}
