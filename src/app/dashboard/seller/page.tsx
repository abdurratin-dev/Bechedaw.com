
"use client";

import { useEffect, useState } from "react";

import { getSellerData } from "@/lib/actions/api/seller/api";
import { StatCard } from "@/components/ui/stat-card";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusBadge } from "@/components/ui/status-badge";

import {
  ResponsiveContainer,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import {
  LayoutDashboard,
  TrendingUp,
  ShoppingBag,
  Package,
  ClipboardList,
} from "lucide-react";
import SellerDashboardSkeleton from "@/components/skeleton/seller-dashboard/main";

export default function SellerDashboardPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const response: any = await getSellerData("/seller/overview");
      setData(response.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load dashboard data"
      );
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
     <SellerDashboardSkeleton />
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Failed to load dashboard"
          description={error}
        />
      </div>
    );
  }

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

  const totals = data.totals || {};
  const monthlyOrders = data.monthlyOrders || [];
  const monthlyRevenue = data.monthlyRevenue || [];
  const listingStatusDistribution =
    data.listingStatusDistribution || [];
  const recentOrders = data.recentOrders || [];
  const recentListings = data.recentListings || [];

  const chartColors = [
    "#117A66",
    "#0E5B4C",
    "#0D4C41",
    "#48A58F",
  ];

  return (
    <div className="flex flex-col gap-6">

      {/* Dashboard Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <LayoutDashboard className="h-5 w-5" />
          </div>

          <h1 className="text-xl font-bold text-foreground">
            Seller Dashboard
          </h1>
        </div>

        <p className="text-sm text-muted-foreground">
          Monitor your listings, orders, revenue and business performance.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Listings"
          value={totals.totalListings || 0}
          subtitle={`${totals.pendingListings || 0} pending`}
        />

        <StatCard
          title="Active Listings"
          value={totals.activeListings || 0}
          subtitle="Active listings"
        />

        <StatCard
          title="Pending Listings"
          value={totals.pendingListings || 0}
          subtitle="Pending approval"
        />

        <StatCard
          title="Sold Listings"
          value={totals.soldListings || 0}
          subtitle="Sold listings"
        />

        <StatCard
          title="Orders Received"
          value={totals.totalOrdersReceived || 0}
          subtitle="Orders received"
        />

        <StatCard
          title="Total Revenue"
          value={totals.totalSalesRevenue || 0}
          subtitle="Total revenue"
        />

        <StatCard
          title="Pending Shipments"
          value={totals.pendingShipments || 0}
          subtitle="Pending shipments"
        />
      </div>

      {/* Analytics Section Header */}
      <div className="flex items-center gap-2">
        <TrendingUp className="h-5 w-5 text-primary" />

        <h2 className="text-base font-semibold text-foreground">
          Business Analytics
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
              Your monthly order activity.
            </p>
          </div>

          <div className="h-[280px] w-full text-muted-foreground">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={monthlyOrders}
                margin={{ top: 10, right: 10, left: -15, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="currentColor"
                  opacity={0.15}
                />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="#117A66"
                  strokeWidth={3}
                  dot={{ r: 4, fill: "#117A66" }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Revenue */}
        <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">
          <div className="mb-5">
            <h3 className="text-sm font-semibold text-foreground">
              Monthly Revenue
            </h3>

            <p className="mt-1 text-xs text-muted-foreground">
              Track your monthly sales revenue.
            </p>
          </div>

          <div className="h-[280px] w-full text-muted-foreground">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={monthlyRevenue}
                margin={{ top: 10, right: 10, left: -15, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="currentColor"
                  opacity={0.15}
                />

                <Tooltip />

                <Bar
                  dataKey="amount"
                  fill="#117A66"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={45}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Listing Status Distribution */}
        <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6 md:col-span-2 xl:col-span-1">
          <div className="mb-5">
            <h3 className="text-sm font-semibold text-foreground">
              Listing Status Distribution
            </h3>

            <p className="mt-1 text-xs text-muted-foreground">
              Overview of your listing statuses.
            </p>
          </div>

          <div className="h-[280px] w-full text-muted-foreground">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip />

                <Pie
                  data={listingStatusDistribution}
                  dataKey="count"
                  nameKey="status"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  innerRadius={48}
                  paddingAngle={3}
                  stroke="none"
                  label
                >
                  {listingStatusDistribution.map(
                    (_: any, index: number) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={chartColors[index % chartColors.length]}
                      />
                    )
                  )}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">

        {/* Section Header */}
        <div className="flex flex-col gap-3 border-b border-border px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <ShoppingBag className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Recent Orders
              </h3>

              <p className="mt-1 text-xs text-muted-foreground">
                Monitor your latest customer orders.
              </p>
            </div>
          </div>

          <span className="w-fit rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground">
            {recentOrders.length} Orders
          </span>
        </div>

        {/* Orders Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-sm">

            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Order ID
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Buyer
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Product
                </th>

                <th className="px-5 py-4 text-right font-semibold text-muted-foreground">
                  Amount
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Status
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Date
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {recentOrders.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-muted-foreground"
                  >
                    No recent orders.
                  </td>
                </tr>
              ) : (
                recentOrders.map((order: any) => (
                  <tr
                    key={order.id}
                    className="transition-colors hover:bg-muted/50"
                  >
                    <td className="px-5 py-4">
                      <span className="font-medium text-foreground">
                        {order.id}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className="text-muted-foreground">
                        {order.buyerName}
                      </span>
                    </td>

                    <td className="max-w-[220px] px-5 py-4">
                      <p className="truncate font-medium text-foreground">
                        {order.listingTitle}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <span className="font-semibold text-foreground">
                        ${Number(order.amount || 0).toLocaleString()}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={order.status} />
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <span className="text-muted-foreground">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="border-t border-border bg-muted/30 px-5 py-4">
          <p className="text-xs text-muted-foreground">
            Showing {recentOrders.length} recent orders
          </p>
        </div>
      </div>

      {/* Recent Listings */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">

        {/* Section Header */}
        <div className="flex flex-col gap-3 border-b border-border px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Package className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Recent Listings
              </h3>

              <p className="mt-1 text-xs text-muted-foreground">
                Manage your latest product listings.
              </p>
            </div>
          </div>

          <span className="w-fit rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground">
            {recentListings.length} Listings
          </span>
        </div>

        {/* Listings Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-sm">

            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Image
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Title
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Condition
                </th>

                <th className="px-5 py-4 text-right font-semibold text-muted-foreground">
                  Price
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Status
                </th>

                <th className="px-5 py-4 text-right font-semibold text-muted-foreground">
                  Views
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Created
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {recentListings.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-12 text-center text-muted-foreground"
                  >
                    No recent listings.
                  </td>
                </tr>
              ) : (
                recentListings.map((listing: any) => (
                  <tr
                    key={listing.id}
                    className="transition-colors hover:bg-muted/50"
                  >
                    {/* Image */}
                    <td className="px-5 py-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-muted text-xs font-medium text-muted-foreground">
                        IMG
                      </div>
                    </td>

                    {/* Title */}
                    <td className="max-w-[220px] px-5 py-4">
                      <p className="truncate font-medium text-foreground">
                        {listing.title}
                      </p>
                    </td>

                    {/* Condition */}
                    <td className="px-5 py-4">
                      <span className="capitalize text-muted-foreground">
                        {listing.condition}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="px-5 py-4 text-right">
                      <span className="font-semibold text-foreground">
                        ${Number(listing.price || 0).toLocaleString()}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <StatusBadge status={listing.status} />
                    </td>

                    {/* Views */}
                    <td className="px-5 py-4 text-right">
                      <span className="text-muted-foreground">
                        {Number(listing.views || 0).toLocaleString()}
                      </span>
                    </td>

                    {/* Created Date */}
                    <td className="whitespace-nowrap px-5 py-4">
                      <span className="text-muted-foreground">
                        {new Date(listing.createdAt).toLocaleDateString()}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="border-t border-border bg-muted/30 px-5 py-4">
          <p className="text-xs text-muted-foreground">
            Showing {recentListings.length} recent listings
          </p>
        </div>
      </div>
    </div>
  );
}
