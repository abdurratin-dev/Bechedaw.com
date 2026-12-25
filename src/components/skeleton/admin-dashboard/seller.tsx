
function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-muted-foreground/15 ${className}`}
    />
  );
}

export default function SellersSkeleton() {
  return (
    <div
      className="flex flex-col gap-6"
      aria-busy="true"
      aria-label="Loading sellers"
    >
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <Skeleton className="h-7 w-36" />
          <Skeleton className="h-4 w-64 max-w-full" />
        </div>

        {/* Total Sellers */}
        <div className="rounded-lg border border-border bg-card px-4 py-3">
          <Skeleton className="h-4 w-32" />
        </div>
      </div>

      {/* Sellers Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-sm">

            {/* Table Header */}
            <thead className="border-b border-border bg-muted/50">
              <tr>
                {[
                  "Seller",
                  "Email",
                  "Business",
                  "Status",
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
                          ? "w-16"
                          : index === 1
                            ? "w-16"
                            : index === 2
                              ? "w-20"
                              : index === 3
                                ? "w-14"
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

                  {/* Seller Profile */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-10 w-10 shrink-0 rounded-full" />

                      <div className="min-w-0 space-y-2">
                        <Skeleton className="h-4 w-28" />
                        <Skeleton className="h-3 w-24" />
                      </div>
                    </div>
                  </td>

                  {/* Email */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-4 w-40" />
                  </td>

                  {/* Business */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-4 w-32" />
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4">
                    <div className="flex flex-col items-start gap-2">
                      <Skeleton className="h-6 w-20 rounded-full" />

                      {index === 2 && (
                        <Skeleton className="h-3 w-16" />
                      )}
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      {index < 2 && (
                        <Skeleton className="h-8 w-16 rounded-md" />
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
