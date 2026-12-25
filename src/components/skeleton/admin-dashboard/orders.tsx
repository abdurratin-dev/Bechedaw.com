
function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-muted-foreground/15 ${className}`}
    />
  );
}

export default function AdminOrdersSkeleton() {
  return (
    <div
      className="flex flex-col gap-6"
      aria-busy="true"
      aria-label="Loading admin orders"
    >
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <Skeleton className="h-7 w-36" />
          <Skeleton className="h-4 w-64 max-w-full" />
        </div>

        {/* Total Orders */}
        <div className="rounded-lg border border-border bg-card px-4 py-3">
          <Skeleton className="h-4 w-32" />
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1200px] text-sm">

            {/* Table Header */}
            <thead className="border-b border-border bg-muted/50">
              <tr>
                {[
                  "Order ID",
                  "Buyer",
                  "Seller",
                  "Product",
                  "Amount",
                  "Order Status",
                  "Payment",
                  "Date",
                  "Actions",
                ].map((header, index) => (
                  <th
                    key={header}
                    className={`px-5 py-4 ${
                      index === 4 || index === 8
                        ? "text-right"
                        : "text-left"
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
                                  ? "ml-auto w-14"
                                  : index === 5
                                    ? "w-24"
                                    : index === 6
                                      ? "w-16"
                                      : index === 7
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

                  {/* Order ID */}
                  <td className="px-5 py-5">
                    <Skeleton className="h-4 w-24" />
                  </td>

                  {/* Buyer */}
                  <td className="px-5 py-5">
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-28" />
                      <Skeleton className="h-3 w-36" />
                    </div>
                  </td>

                  {/* Seller */}
                  <td className="px-5 py-5">
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-28" />
                      <Skeleton className="h-3 w-36" />
                    </div>
                  </td>

                  {/* Product */}
                  <td className="px-5 py-5">
                    <Skeleton className="h-4 w-32" />
                  </td>

                  {/* Amount */}
                  <td className="px-5 py-5">
                    <div className="flex justify-end">
                      <Skeleton className="h-4 w-16" />
                    </div>
                  </td>

                  {/* Order Status */}
                  <td className="px-5 py-5">
                    <Skeleton className="h-6 w-20 rounded-full" />
                  </td>

                  {/* Payment Status */}
                  <td className="px-5 py-5">
                    <Skeleton className="h-6 w-20 rounded-full" />
                  </td>

                  {/* Date */}
                  <td className="px-5 py-5">
                    <Skeleton className="h-4 w-24" />
                  </td>

                  {/* Refund Action */}
                  <td className="px-5 py-5">
                    <div className="flex justify-end">
                      {index % 2 === 0 && (
                        <Skeleton className="h-8 w-20 rounded-md" />
                      )}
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
