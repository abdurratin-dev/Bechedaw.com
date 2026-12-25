
import type { CSSProperties } from "react";

function Skeleton({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-muted-foreground/15 ${className}`}
      style={style}
    />
  );
}

export default function AdminDashboardSkeleton() {
  return (
    <div
      className="flex flex-col gap-6"
      aria-busy="true"
      aria-label="Loading admin dashboard"
    >
      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="flex min-h-[160px] flex-col justify-between rounded-xl border border-border bg-card p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-10 w-10 rounded-lg" />
            </div>

            <div className="space-y-3">
              <Skeleton className="h-8 w-24" />
              <Skeleton className="h-3 w-32" />
            </div>
          </div>
        ))}
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

        {/* Monthly Orders - Line Chart */}
        <div className="min-w-0 rounded-xl border border-border bg-card p-6 shadow-sm">
          <Skeleton className="mb-6 h-5 w-32" />

          <div className="flex h-[260px] flex-col justify-between">
            {/* Chart Grid Lines */}
            <div className="flex flex-1 flex-col justify-between border-b border-border pb-2">
              {Array.from({ length: 5 }).map((_, index) => (
                <Skeleton
                  key={index}
                  className="h-px w-full rounded-none"
                />
              ))}
            </div>

            {/* Chart Bars Placeholder */}
            <div className="flex h-[180px] items-end justify-around gap-3 pt-4">
              {[45, 75, 55, 90, 65, 85, 50, 70].map(
                (height, index) => (
                  <Skeleton
                    key={index}
                    className="h-full w-full max-w-5 rounded-t-md"
                    style={{ height: `${height}%` }}
                  />
                ),
              )}
            </div>
          </div>

          <div className="mt-4 flex justify-between">
            {Array.from({ length: 5 }).map((_, index) => (
              <Skeleton key={index} className="h-3 w-8" />
            ))}
          </div>
        </div>

        {/* Monthly Revenue - Bar Chart */}
        <div className="min-w-0 rounded-xl border border-border bg-card p-6 shadow-sm">
          <Skeleton className="mb-6 h-5 w-36" />

          <div className="flex h-[260px] items-end justify-around gap-3 border-b border-border pb-2">
            {[40, 65, 85, 55, 95, 70, 45, 80, 60, 90].map(
              (height, index) => (
                <Skeleton
                  key={index}
                  className="w-full max-w-7 rounded-t-md"
                  style={{ height: `${height}%` }}
                />
              ),
            )}
          </div>

          <div className="mt-4 flex justify-between">
            {Array.from({ length: 5 }).map((_, index) => (
              <Skeleton key={index} className="h-3 w-8" />
            ))}
          </div>
        </div>

        {/* Listing Status - Pie Chart */}
        <div className="min-w-0 rounded-xl border border-border bg-card p-6 shadow-sm">
          <Skeleton className="mb-6 h-5 w-44" />

          <div className="flex h-[260px] flex-col items-center justify-center gap-6">
            {/* Pie Chart */}
            <Skeleton className="h-44 w-44 rounded-full" />

            {/* Chart Legend */}
            <div className="flex flex-wrap justify-center gap-4">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Skeleton className="h-3 w-3 rounded-full" />
                  <Skeleton className="h-3 w-14" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Popular Categories */}
      <div className="overflow-hidden rounded-xl border border-border bg-card p-6 shadow-sm">
        <Skeleton className="mb-6 h-5 w-40" />

        <div className="overflow-x-auto">
          <table className="w-full min-w-[400px] text-sm">
            <thead className="border-b border-border">
              <tr>
                <th className="px-4 py-4 text-left">
                  <Skeleton className="h-4 w-24" />
                </th>

                <th className="px-4 py-4 text-right">
                  <div className="flex justify-end">
                    <Skeleton className="h-4 w-20" />
                  </div>
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {Array.from({ length: 5 }).map((_, index) => (
                <tr key={index}>
                  <td className="px-4 py-5">
                    <Skeleton className="h-4 w-36" />
                  </td>

                  <td className="px-4 py-5">
                    <div className="flex justify-end">
                      <Skeleton className="h-4 w-12" />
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
