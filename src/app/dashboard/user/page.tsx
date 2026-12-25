"use client";

import { useEffect, useState } from "react";
import { getUserData } from "@/lib/actions/api/user/api";
import { StatCard } from "@/components/ui/stat-card";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusBadge } from "@/components/ui/status-badge";
import UserDashboardSkeleton from "@/components/skeleton/user-Dashboard/main";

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
    } catch (err: any) {
      setError(err.message || "Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <UserDashboardSkeleton />
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState title="Failed to load dashboard" description={error || "An error occurred while loading the dashboard."} />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState title="No data" description="No dashboard data available." />
      </div>
    );
  }

  const { totals, recentOrders, recentReviews } = data;

  return (
    <div className="flex flex-col gap-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Orders" value={totals.totalOrders || 0} subtitle="Orders placed" />
        <StatCard title="Total Spent" value={`$${(totals.totalSpent || 0).toLocaleString()}`} subtitle="Total amount spent" />
        <StatCard title="Wishlist" value={totals.wishlistCount || 0} subtitle="Saved items" />
        <StatCard title="Recent Activity" value={recentOrders.length + recentReviews.length} subtitle="Orders & reviews" />
      </div>

      {/* Recent Orders */}
      <div className="bg-card border border-border rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-foreground">Recent Orders</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-border">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Order ID</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Product</th>
                <th className="px-4 py-3 text-right text-sm font-medium text-foreground">Amount</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Status</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Payment</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {(recentOrders || []).map((order: any) => (
                <tr key={order.id} className="hover:bg-muted">
                  <td className="px-4 py-3 text-sm font-medium text-foreground truncate">{order.id}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground truncate">{order.listing?.title || "Unknown Product"}</td>
                  <td className="px-4 py-3 text-sm text-right font-medium text-foreground">${order.amount}</td>
                  <td className="px-4 py-3 text-sm"><StatusBadge status={order.status} /></td>
                  <td className="px-4 py-3 text-sm"><StatusBadge status={order.paymentStatus} /></td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
              {(recentOrders || []).length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                    No recent orders.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Reviews */}
      <div className="bg-card border border-border rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-foreground">Recent Reviews</h3>
        </div>
        <div className="space-y-3">
          {(recentReviews || []).map((review: any) => (
            <div key={review.id} className="flex items-center gap-4 p-3 bg-muted rounded-lg">
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-sm font-medium text-muted-foreground">
                IMG
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground truncate">{review.listing?.title || "Unknown Product"}</p>
                <p className="text-xs text-muted-foreground">{review.seller?.name || "Unknown Seller"}</p>
                <div className="flex items-center gap-1 mt-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className={`text-xs ${star <= review.rating ? "text-yellow-400" : "text-gray-300"}`}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">{new Date(review.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
          {(recentReviews || []).length === 0 && (
            <div className="px-4 py-8 text-center text-muted-foreground">
              No recent reviews.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}