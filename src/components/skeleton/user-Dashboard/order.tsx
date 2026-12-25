
function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-muted-foreground/15 ${className}`}
    />
  );
}

export default function OrdersSkeleton() {
  return (
    <div
      className="flex flex-col gap-6"
      aria-busy="true"
      aria-label="Loading orders"
    >
      {/* Page Heading + Search */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <Skeleton className="h-7 w-32" />
        <Skeleton className="h-10 w-full rounded-lg md:w-64" />
      </div>

      {/* Orders Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-sm">
            {/* Table Header */}
            <thead className="border-b border-border">
              <tr>
                {[
                  "Order ID",
                  "Product",
                  "Amount",
                  "Order Status",
                  "Payment",
                  "Date",
                  "Actions",
                ].map((header, index) => (
                  <th
                    key={header}
                    className={`px-4 py-4 ${
                      index === 2 || index === 6
                        ? "text-right"
                        : "text-left"
                    }`}
                  >
                    <Skeleton className="h-4 w-20" />
                  </th>
                ))}
              </tr>
            </thead>

            {/* Table Rows */}
            <tbody className="divide-y divide-border">
              {Array.from({ length: 5 }).map((_, index) => (
                <tr key={index}>
                  {/* Order ID */}
                  <td className="px-4 py-5">
                    <Skeleton className="h-4 w-28" />
                  </td>

                  {/* Product */}
                  <td className="px-4 py-5">
                    <Skeleton className="h-4 w-36" />
                  </td>

                  {/* Amount */}
                  <td className="px-4 py-5">
                    <div className="flex justify-end">
                      <Skeleton className="h-4 w-16" />
                    </div>
                  </td>

                  {/* Order Status */}
                  <td className="px-4 py-5">
                    <Skeleton className="h-6 w-20 rounded-full" />
                  </td>

                  {/* Payment Status */}
                  <td className="px-4 py-5">
                    <Skeleton className="h-6 w-20 rounded-full" />
                  </td>

                  {/* Date */}
                  <td className="px-4 py-5">
                    <Skeleton className="h-4 w-24" />
                  </td>

                  {/* Action Button */}
                  <td className="px-4 py-5">
                    <div className="flex justify-end">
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
