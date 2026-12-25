
function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-muted-foreground/15 ${className}`}
    />
  );
}

export default function SellerListingsSkeleton() {
  return (
    <div
      className="flex flex-col gap-6"
      aria-busy="true"
      aria-label="Loading my listings"
    >
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <Skeleton className="h-11 w-11 rounded-xl" />
            <Skeleton className="h-6 w-36" />
          </div>

          <Skeleton className="h-4 w-72 max-w-full" />
        </div>

        {/* Create Listing Button */}
        <Skeleton className="h-10 w-36 rounded-md" />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="rounded-xl border border-border bg-card p-5 shadow-sm"
          >
            <Skeleton className="h-4 w-28" />
            <Skeleton className="mt-3 h-8 w-16" />
            <Skeleton className="mt-2 h-3 w-32" />
          </div>
        ))}
      </div>

      {/* Listings Table Card */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">

        {/* Table Card Header */}
        <div className="flex flex-col gap-3 border-b border-border px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-10 rounded-lg" />

            <div className="space-y-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-3 w-48 max-w-full" />
            </div>
          </div>

          <Skeleton className="h-7 w-24 rounded-full" />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1150px] text-sm">

            {/* Table Header */}
            <thead className="border-b border-border bg-muted/50">
              <tr>
                {[
                  "Image",
                  "Title",
                  "Category",
                  "Price",
                  "Condition",
                  "Status",
                  "Views",
                  "Created",
                  "Actions",
                ].map((header, index) => (
                  <th
                    key={header}
                    className={`px-5 py-4 ${
                      index === 3 || index === 6 || index === 8
                        ? "text-right"
                        : "text-left"
                    }`}
                  >
                    <Skeleton
                      className={`h-4 ${
                        index === 0
                          ? "w-12"
                          : index === 1
                            ? "w-16"
                            : index === 2
                              ? "w-20"
                              : index === 3
                                ? "ml-auto w-12"
                                : index === 4
                                  ? "w-20"
                                  : index === 5
                                    ? "w-16"
                                    : index === 6
                                      ? "ml-auto w-12"
                                      : index === 7
                                        ? "w-16"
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

                  {/* Image */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-12 w-12 rounded-lg" />
                  </td>

                  {/* Title + ID */}
                  <td className="max-w-[220px] px-5 py-4">
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-36" />
                      <Skeleton className="h-3 w-24" />
                    </div>
                  </td>

                  {/* Category */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-4 w-24" />
                  </td>

                  {/* Price */}
                  <td className="px-5 py-4">
                    <div className="flex justify-end">
                      <Skeleton className="h-4 w-16" />
                    </div>
                  </td>

                  {/* Condition */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-4 w-20" />
                  </td>

                  {/* Status + Featured */}
                  <td className="px-5 py-4">
                    <div className="flex flex-col items-start gap-2">
                      <Skeleton className="h-6 w-20 rounded-full" />

                      {index % 2 === 0 && (
                        <Skeleton className="h-3 w-16" />
                      )}
                    </div>
                  </td>

                  {/* Views */}
                  <td className="px-5 py-4">
                    <div className="flex justify-end">
                      <Skeleton className="h-4 w-12" />
                    </div>
                  </td>

                  {/* Created Date */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-4 w-24" />
                  </td>

                  {/* Edit + Delete Actions */}
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Skeleton className="h-8 w-16 rounded-md" />
                      <Skeleton className="h-8 w-20 rounded-md" />
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="flex items-center justify-between border-t border-border bg-muted/30 px-5 py-4">
          <Skeleton className="h-3 w-32" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>
    </div>
  );
}
