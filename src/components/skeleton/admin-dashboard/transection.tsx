
function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-muted-foreground/15 ${className}`}
    />
  );
}

export default function TransactionsSkeleton() {
  return (
    <div
      className="flex flex-col gap-6"
      aria-busy="true"
      aria-label="Loading transactions"
    >
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <Skeleton className="h-7 w-44" />
          <Skeleton className="h-4 w-72 max-w-full" />
        </div>

        {/* Total Transactions */}
        <div className="rounded-lg border border-border bg-card px-4 py-3">
          <Skeleton className="h-4 w-36" />
        </div>
      </div>

      {/* Platform Revenue Card */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

          {/* Revenue Information */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Skeleton className="h-10 w-10 rounded-lg" />
              <Skeleton className="h-4 w-36" />
            </div>

            <div className="space-y-2">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-9 w-48" />
              <Skeleton className="h-3 w-28" />
            </div>
          </div>

          {/* Revenue Icon */}
          <Skeleton className="h-16 w-16 rounded-2xl" />
        </div>
      </div>

      {/* Transactions Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">

        {/* Table Heading */}
        <div className="space-y-2 border-b border-border px-5 py-4">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-3 w-64 max-w-full" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-sm">

            {/* Table Header */}
            <thead className="border-b border-border bg-muted/50">
              <tr>
                {[
                  "Transaction ID",
                  "Order ID",
                  "Buyer",
                  "Seller",
                  "Amount",
                  "Method",
                  "Status",
                  "Date",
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
                          ? "w-28"
                          : index === 1
                            ? "w-20"
                            : index === 2
                              ? "w-12"
                              : index === 3
                                ? "w-12"
                                : index === 4
                                  ? "ml-auto w-14"
                                  : index === 5
                                    ? "w-16"
                                    : index === 6
                                      ? "w-14"
                                      : "w-12"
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

                  {/* Transaction ID */}
                  <td className="px-5 py-5">
                    <Skeleton className="h-4 w-32" />
                  </td>

                  {/* Order ID */}
                  <td className="px-5 py-5">
                    <Skeleton className="h-4 w-24" />
                  </td>

                  {/* Buyer */}
                  <td className="px-5 py-5">
                    <Skeleton className="h-4 w-28" />
                  </td>

                  {/* Seller */}
                  <td className="px-5 py-5">
                    <Skeleton className="h-4 w-28" />
                  </td>

                  {/* Amount */}
                  <td className="px-5 py-5">
                    <div className="flex justify-end">
                      <Skeleton className="h-4 w-16" />
                    </div>
                  </td>

                  {/* Payment Method */}
                  <td className="px-5 py-5">
                    <Skeleton className="h-4 w-20" />
                  </td>

                  {/* Status */}
                  <td className="px-5 py-5">
                    <Skeleton className="h-6 w-20 rounded-full" />
                  </td>

                  {/* Date */}
                  <td className="px-5 py-5">
                    <Skeleton className="h-4 w-24" />
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="flex items-center justify-between border-t border-border bg-muted/30 px-5 py-4">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-3 w-12" />
        </div>
      </div>
    </div>
  );
}
