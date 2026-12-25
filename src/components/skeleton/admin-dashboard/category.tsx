
function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-muted-foreground/15 ${className}`}
    />
  );
}

export default function CategoriesSkeleton() {
  return (
    <div
      className="flex flex-col gap-6"
      aria-busy="true"
      aria-label="Loading categories"
    >
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        {/* Title & Description */}
        <div className="space-y-2">
          <Skeleton className="h-7 w-44" />
          <Skeleton className="h-4 w-64 max-w-full" />
        </div>

        {/* Total + Create Button */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-lg border border-border bg-card px-4 py-3">
            <Skeleton className="h-4 w-32" />
          </div>

          <Skeleton className="h-10 w-40 rounded-md" />
        </div>
      </div>

      {/* Categories Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-sm">

            {/* Table Header */}
            <thead className="border-b border-border bg-muted/50">
              <tr>
                {[
                  "Category",
                  "Description",
                  "Status",
                  "Created",
                  "Actions",
                ].map((header, index) => (
                  <th
                    key={header}
                    className={`px-5 py-4 ${
                      index === 4 ? "text-right" : "text-left"
                    }`}
                  >
                    <Skeleton
                      className={`h-4 ${
                        index === 0
                          ? "w-20"
                          : index === 1
                            ? "w-24"
                            : index === 2
                              ? "w-14"
                              : index === 3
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

                  {/* Category Image + Name */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-10 w-10 shrink-0 rounded-lg" />
                      <Skeleton className="h-4 w-28" />
                    </div>
                  </td>

                  {/* Description */}
                  <td className="px-5 py-4">
                    <div className="space-y-2">
                      <Skeleton className="h-3.5 w-48 max-w-full" />
                      <Skeleton className="h-3.5 w-32 max-w-full" />
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-6 w-20 rounded-full" />
                  </td>

                  {/* Created Date */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-4 w-24" />
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      {index % 2 === 0 ? (
                        <Skeleton className="h-8 w-24 rounded-md" />
                      ) : (
                        <Skeleton className="h-8 w-20 rounded-md" />
                      )}

                      <Skeleton className="h-8 w-16 rounded-md" />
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
