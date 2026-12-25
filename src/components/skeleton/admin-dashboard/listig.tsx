
function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-muted-foreground/15 ${className}`}
    />
  );
}

export default function ListingsSkeleton() {
  return (
    <div
      className="flex flex-col gap-6"
      aria-busy="true"
      aria-label="Loading listings"
    >
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-4 w-64 max-w-full" />
        </div>

        {/* Total Listings */}
        <div className="rounded-lg border border-border bg-card px-4 py-3">
          <Skeleton className="h-4 w-32" />
        </div>
      </div>

      {/* Listings Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-sm">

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

                  {/* Product Image */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-12 w-12 rounded-lg" />
                  </td>

                  {/* Title + ID */}
                  <td className="px-5 py-4">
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
                      <Skeleton className="h-4 w-10" />
                    </div>
                  </td>

                  {/* Created Date */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-4 w-24" />
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      {index % 2 === 0 && (
                        <>
                          <Skeleton className="h-8 w-16 rounded-md" />
                          <Skeleton className="h-8 w-16 rounded-md" />
                        </>
                      )}

                      <Skeleton className="h-8 w-20 rounded-md" />
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
