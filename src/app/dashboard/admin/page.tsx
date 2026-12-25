
import { StatCard } from "@/components/ui/stat-card";
import { getAdminData } from "@/lib/actions/api/admin/api";
import { EmptyState } from "@/components/ui/empty-state";
import {
  Bercharts,
  Linecharts,
  Piecharts,
} from "@/components/admin/recharts";
import { BarChart3, TrendingUp } from "lucide-react";

export default async function AdminDashboardPage() {
  const response: any = await getAdminData("/analytics/admin");
  const data = response?.data;

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="No data"
          description="No dashboard data available."
        />
      </div>
    );
  }

  const {
    totals,
    monthlyOrders,
    monthlyRevenue,
    listingStatusDistribution,
  } = data;

  const popularCategories = data.popularCategories || [];

  return (
    <div className="flex flex-col gap-6">

      {/* Page Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <BarChart3 className="h-5 w-5" />
          </div>

          <h1 className="text-xl font-bold text-foreground">
            Admin Dashboard
          </h1>
        </div>

        <p className="text-sm text-muted-foreground">
          Overview of your platform performance, users, listings and orders.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Users"
          value={totals.users || 0}
          subtitle="Total users"
        />

        <StatCard
          title="Total Sellers"
          value={totals.sellers?.approved || 0}
          subtitle={`${totals.sellers?.pending || 0} pending`}
        />

        <StatCard
          title="Total Listings"
          value={totals.listings?.active || 0}
          subtitle={`${totals.listings?.pending || 0} pending`}
        />

        <StatCard
          title="Total Orders"
          value={totals.orders || 0}
          subtitle="Total orders"
        />
      </div>

      {/* Analytics Section */}
      <div className="flex items-center gap-2">
        <TrendingUp className="h-5 w-5 text-primary" />

        <h2 className="text-base font-semibold text-foreground">
          Platform Analytics
        </h2>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

        {/* Monthly Orders */}
        <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">
          <div className="mb-5">
            <h3 className="text-sm font-semibold text-foreground">
              Monthly Orders
            </h3>

            <p className="mt-1 text-xs text-muted-foreground">
              Overview of monthly order activity.
            </p>
          </div>

          <div className="min-w-0 w-full">
            <Linecharts monthlyOrders={monthlyOrders} />
          </div>
        </div>

        {/* Monthly Revenue */}
        <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">
          <div className="mb-5">
            <h3 className="text-sm font-semibold text-foreground">
              Monthly Revenue
            </h3>

            <p className="mt-1 text-xs text-muted-foreground">
              Track your platform revenue over time.
            </p>
          </div>

          <div className="min-w-0 w-full">
            <Bercharts monthlyRevenue={monthlyRevenue} />
          </div>
        </div>

        {/* Listing Status Distribution */}
        <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6 md:col-span-2 xl:col-span-1">
          <div className="mb-5">
            <h3 className="text-sm font-semibold text-foreground">
              Listing Status Distribution
            </h3>

            <p className="mt-1 text-xs text-muted-foreground">
              Distribution of listing approval statuses.
            </p>
          </div>

          <div className="min-w-0 w-full">
            <Piecharts
              listingStatusDistribution={listingStatusDistribution}
            />
          </div>
        </div>
      </div>

      {/* Popular Categories */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">

        {/* Table Heading */}
        <div className="flex flex-col gap-2 border-b border-border px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              Popular Categories
            </h3>

            <p className="mt-1 text-xs text-muted-foreground">
              Categories with the highest number of listings.
            </p>
          </div>

          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <BarChart3 className="h-4 w-4" />
          </div>
        </div>

        {/* Categories Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[400px] text-sm">

            {/* Table Header */}
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Category
                </th>

                <th className="px-5 py-4 text-right font-semibold text-muted-foreground">
                  Listings
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-border">
              {popularCategories.length === 0 ? (
                <tr>
                  <td
                    colSpan={2}
                    className="px-5 py-10 text-center text-muted-foreground"
                  >
                    No popular categories found.
                  </td>
                </tr>
              ) : (
                popularCategories.map((cat: any) => (
                  <tr
                    key={cat.name}
                    className="transition-colors hover:bg-muted/50"
                  >
                    <td className="px-5 py-4">
                      <span className="font-medium text-foreground">
                        {cat.name}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <span className="font-semibold text-foreground">
                        {cat.listings}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="border-t border-border bg-muted/30 px-5 py-4">
          <p className="text-xs text-muted-foreground">
            Showing {popularCategories.length} popular categories
          </p>
        </div>
      </div>
    </div>
  );
}
