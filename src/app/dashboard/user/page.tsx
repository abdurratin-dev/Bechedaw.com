
"use client";

import { useEffect, useState } from "react";
import {
  getUserData,
} from "@/lib/actions/api/user/api";

import { StatCard } from "@/components/ui/stat-card";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusBadge } from "@/components/ui/status-badge";
import UserDashboardSkeleton from "@/components/skeleton/user-Dashboard/main";

import {
  LayoutDashboard,
  ShoppingBag,
  MessageSquareText,
  Star,
} from "lucide-react";

export default function UserDashboardPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const response: any = await getUserData("/analytics/buyer");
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
    return <UserDashboardSkeleton />;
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
  const recentOrders = data.recentOrders || [];
  const recentReviews = data.recentReviews || [];

  return (
    <div className="flex flex-col gap-6">

      {/* Dashboard Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <LayoutDashboard className="h-5 w-5" />
          </div>

          <h1 className="text-xl font-bold text-foreground">
            My Dashboard
          </h1>
        </div>

        <p className="text-sm text-muted-foreground">
          Track your orders, spending, wishlist and recent activities.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Orders"
          value={totals.totalOrders || 0}
          subtitle="Orders placed"
        />

        <StatCard
          title="Total Spent"
          value={`$${Number(totals.totalSpent || 0).toLocaleString()}`}
          subtitle="Total amount spent"
        />

        <StatCard
          title="Wishlist"
          value={totals.wishlistCount || 0}
          subtitle="Saved items"
        />

        <StatCard
          title="Recent Activity"
          value={recentOrders.length + recentReviews.length}
          subtitle="Orders & reviews"
        />
      </div>

      {/* Recent Orders */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">

        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <ShoppingBag className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Recent Orders
              </h3>

              <p className="mt-1 text-xs text-muted-foreground">
                Your latest purchase activities.
              </p>
            </div>
          </div>

          <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
            {recentOrders.length} Orders
          </span>
        </div>

        {/* Orders Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-sm">

            {/* Table Header */}
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Order ID
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Product
                </th>

                <th className="px-5 py-4 text-right font-semibold text-muted-foreground">
                  Amount
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Order Status
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Payment
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Date
                </th>
              </tr>
            </thead>

            {/* Table Body */}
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
                    {/* Order ID */}
                    <td className="px-5 py-4">
                      <span className="font-medium text-foreground">
                        {order.id}
                      </span>
                    </td>

                    {/* Product */}
                    <td className="max-w-[220px] px-5 py-4">
                      <p className="truncate font-medium text-foreground">
                        {order.listing?.title || "Unknown Product"}
                      </p>
                    </td>

                    {/* Amount */}
                    <td className="px-5 py-4 text-right">
                      <span className="font-semibold text-foreground">
                        ${Number(order.amount || 0).toLocaleString()}
                      </span>
                    </td>

                    {/* Order Status */}
                    <td className="px-5 py-4">
                      <StatusBadge status={order.status} />
                    </td>

                    {/* Payment */}
                    <td className="px-5 py-4">
                      <StatusBadge status={order.paymentStatus} />
                    </td>

                    {/* Date */}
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

        {/* Table Footer */}
        <div className="border-t border-border bg-muted/30 px-5 py-4">
          <p className="text-xs text-muted-foreground">
            Showing {recentOrders.length} recent orders
          </p>
        </div>
      </div>

      {/* Recent Reviews */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">

        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <MessageSquareText className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Recent Reviews
              </h3>

              <p className="mt-1 text-xs text-muted-foreground">
                Your latest product feedback.
              </p>
            </div>
          </div>

          <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
            {recentReviews.length} Reviews
          </span>
        </div>

        {/* Reviews List */}
        <div className="space-y-3 p-5">
          {recentReviews.length === 0 ? (
            <div className="py-10 text-center text-muted-foreground">
              No recent reviews.
            </div>
          ) : (
            recentReviews.map((review: any) => (
              <div
                key={review.id}
                className="flex items-center gap-4 rounded-xl border border-border bg-muted/30 p-4 transition-colors hover:bg-muted/60"
              >
                {/* Product Image Placeholder */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-sm font-semibold text-muted-foreground">
                  IMG
                </div>

                {/* Review Information */}
                <div className="min-w-0 flex-1">
                  <h4 className="truncate text-sm font-semibold text-foreground">
                    {review.listing?.title || "Unknown Product"}
                  </h4>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {review.seller?.name || "Unknown Seller"}
                  </p>

                  {/* Rating */}
                  <div className="mt-2 flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-3.5 w-3.5 ${
                          star <= review.rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-muted-foreground/30"
                        }`}
                      />
                    ))}

                    <span className="ml-1 text-xs text-muted-foreground">
                      {review.rating}/5
                    </span>
                  </div>
                </div>

                {/* Review Date */}
                <div className="shrink-0 text-right">
                  <p className="text-xs font-medium text-foreground">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Review Footer */}
        <div className="border-t border-border bg-muted/30 px-5 py-4">
          <p className="text-xs text-muted-foreground">
            Showing {recentReviews.length} recent reviews
          </p>
        </div>
      </div>
    </div>
  );
}
