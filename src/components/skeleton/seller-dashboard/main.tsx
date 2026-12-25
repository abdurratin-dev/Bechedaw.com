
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
      style={style}
      className={`animate-pulse rounded-lg bg-muted-foreground/15 ${className}`}
    />
  );
}

export default function SellerDashboardSkeleton() {
  return (
    <div
      className="flex flex-col gap-6"
      aria-busy="true"
      aria-label="Loading seller dashboard"
    >
      {/* Dashboard Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <Skeleton className="h-11 w-11 rounded-xl" />
          <Skeleton className="h-6 w-40" />
        </div>

        <Skeleton className="h-4 w-80 max-w-full" />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 7 }).map((_, index) => (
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

      {/* Analytics Section Header */}
      <div className="flex items-center gap-2">
        <Skeleton className="h-5 w-5 rounded" />
        <Skeleton className="h-5 w-40" />
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {/* Monthly Orders - Line Chart */}
        <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">
          <div className="mb-5 space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-48 max-w-full" />
          </div>

          <div className="flex h-[280px] flex-col justify-between">
            {/* Chart Grid Lines */}
            <div className="flex flex-1 flex-col justify-between border-b border-border pb-2">
              {Array.from({ length: 5 }).map((_, index) => (
                <Skeleton
                  key={index}
                  className="h-px w-full rounded-none"
                />
              ))}
            </div>

            {/* Line Chart Placeholder */}
            <div className="flex h-[180px] items-end justify-around gap-3 pt-4">
              {[45, 70, 55, 90, 65, 85, 50, 75].map(
                (height, index) => (
                  <Skeleton
                    key={index}
                    className="w-full max-w-5 rounded-t-md"
                    style={{ height: `${height}%` }}
                  />
                )
              )}
            </div>
          </div>
        </div>

        {/* Monthly Revenue - Bar Chart */}
        <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">
          <div className="mb-5 space-y-2">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-3 w-52 max-w-full" />
          </div>

          <div className="flex h-[280px] items-end justify-around gap-3 border-b border-border pb-2">
            {[40, 65, 85, 55, 95, 70, 45, 80, 60, 90].map(
              (height, index) => (
                <Skeleton
                  key={index}
                  className="w-full max-w-7 rounded-t-md"
                  style={{ height: `${height}%` }}
                />
              )
            )}
          </div>
        </div>

        {/* Listing Status - Donut Chart */}
        <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6 md:col-span-2 xl:col-span-1">
          <div className="mb-5 space-y-2">
            <Skeleton className="h-4 w-44" />
            <Skeleton className="h-3 w-52 max-w-full" />
          </div>

          <div className="flex h-[280px] flex-col items-center justify-center gap-5">
            {/* Donut Placeholder */}
            <div className="relative flex h-44 w-44 items-center justify-center">
              <Skeleton className="absolute inset-0 rounded-full" />

              <div className="z-10 h-24 w-24 rounded-full border border-border bg-card" />
            </div>

            {/* Legend */}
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

      {/* Recent Orders Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        {/* Section Header */}
        <div className="flex flex-col gap-3 border-b border-border px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-10 rounded-lg" />

            <div className="space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-48 max-w-full" />
            </div>
          </div>

          <Skeleton className="h-7 w-24 rounded-full" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-sm">
            <thead className="border-b border-border bg-muted/50">
              <tr>
                {[
                  "Order ID",
                  "Buyer",
                  "Product",
                  "Amount",
                  "Status",
                  "Date",
                ].map((header, index) => (
                  <th
                    key={header}
                    className={`px-5 py-4 ${
                      index === 3 ? "text-right" : "text-left"
                    }`}
                  >
                    <Skeleton className="h-4 w-20" />
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {Array.from({ length: 5 }).map((_, index) => (
                <tr key={index}>
                  {/* Order ID */}
                  <td className="px-5 py-5">
                    <Skeleton className="h-4 w-24" />
                  </td>

                  {/* Buyer */}
                  <td className="px-5 py-5">
                    <Skeleton className="h-4 w-28" />
                  </td>

                  {/* Product */}
                  <td className="px-5 py-5">
                    <Skeleton className="h-4 w-36" />
                  </td>

                  {/* Amount */}
                  <td className="px-5 py-5">
                    <div className="flex justify-end">
                      <Skeleton className="h-4 w-16" />
                    </div>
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

        {/* Footer */}
        <div className="border-t border-border bg-muted/30 px-5 py-4">
          <Skeleton className="h-3 w-40" />
        </div>
      </div>

      {/* Recent Listings Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        {/* Section Header */}
        <div className="flex flex-col gap-3 border-b border-border px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-10 rounded-lg" />

            <div className="space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-48 max-w-full" />
            </div>
          </div>

          <Skeleton className="h-7 w-24 rounded-full" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-sm">
            <thead className="border-b border-border bg-muted/50">
              <tr>
                {[
                  "Image",
                  "Title",
                  "Condition",
                  "Price",
                  "Status",
                  "Views",
                  "Created",
                ].map((header, index) => (
                  <th
                    key={header}
                    className={`px-5 py-4 ${
                      index === 3 || index === 5
                        ? "text-right"
                        : "text-left"
                    }`}
                  >
                    <Skeleton className="h-4 w-20" />
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {Array.from({ length: 5 }).map((_, index) => (
                <tr key={index}>
                  {/* Image */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-12 w-12 rounded-lg" />
                  </td>

                  {/* Title */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-4 w-36" />
                  </td>

                  {/* Condition */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-4 w-20" />
                  </td>

                  {/* Price */}
                  <td className="px-5 py-4">
                    <div className="flex justify-end">
                      <Skeleton className="h-4 w-16" />
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-6 w-20 rounded-full" />
                  </td>

                  {/* Views */}
                  <td className="px-5 py-4">
                    <div className="flex justify-end">
                      <Skeleton className="h-4 w-12" />
                    </div>
                  </td>

                  {/* Created */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-4 w-24" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="border-t border-border bg-muted/30 px-5 py-4">
          <Skeleton className="h-3 w-40" />
        </div>
      </div>
    </div>
  );
}
