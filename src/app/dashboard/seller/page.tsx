"use client";

import { useEffect, useState } from "react";
import { getSellerData } from "@/lib/actions/api/seller/api";
import { StatCard } from "@/components/ui/stat-card";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { StatusBadge } from "@/components/ui/status-badge";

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
      // console.log(response);
      console.log(response.data);
      setData(response.data);
    } catch (err: any) {
      setError(err.message || "Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7].map((i) => (
            <div key={i} className="h-48 animate-pulse bg-muted rounded-xl" />
          ))}
        </div>
        <div className="h-96 animate-pulse bg-muted rounded-xl" />
      </div>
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

  const { totals, monthlyOrders, monthlyRevenue, listingStatusDistribution } = data;
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Listings" value={totals.totalListings || 0} subtitle={`${totals.pendingListings || 0} pending`} />
        <StatCard title="Active Listings" value={totals.activeListings || 0} subtitle="Active listings" />
        <StatCard title="Pending Listings" value={totals.pendingListings || 0} subtitle="Pending approval" />
        <StatCard title="Sold Listings" value={totals.soldListings || 0} subtitle="Sold listings" />
        <StatCard title="Orders Received" value={totals.totalOrdersReceived || 0} subtitle="Orders received" />
        <StatCard title="Total Revenue" value={totals.totalSalesRevenue || 0} subtitle="Total revenue" />
        <StatCard title="Pending Shipments" value={totals.pendingShipments || 0} subtitle="Pending shipments" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-xl shadow-sm p-6">
          <h3 className="text-sm font-semibold text-foreground mb-4">Monthly Orders</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={monthlyOrders || []} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <Line type="monotone" dataKey="count" stroke="#117A66" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl shadow-sm p-6">
          <h3 className="text-sm font-semibold text-foreground mb-4">Monthly Revenue</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={monthlyRevenue || []} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <Bar dataKey="amount" fill="#117A66" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl shadow-sm p-6">
          <h3 className="text-sm font-semibold text-foreground mb-4">Listing Status Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={listingStatusDistribution || []} dataKey="count" nameKey="status" cx="50%" cy="50%" outerRadius={80} fill="#8884d8" label>
                  {(listingStatusDistribution || []).map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={["#117A66", "#0E5B4C", "#0D4C41", "#0E5B4C"][index % 4]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl shadow-sm p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4">Recent Orders</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-border">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Order ID</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Buyer</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Product</th>
                <th className="px-4 py-3 text-right text-sm font-medium text-foreground">Amount</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Status</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {(data.recentOrders || []).map((order: any) => (
                <tr key={order.id} className="hover:bg-muted">
                  <td className="px-4 py-3 text-sm font-medium text-foreground truncate">{order.id}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{order.buyerName}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground truncate">{order.listingTitle}</td>
                  <td className="px-4 py-3 text-sm text-right font-medium text-foreground">${order.amount}</td>
                  <td className="px-4 py-3 text-sm"><StatusBadge status={order.status} /></td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
              {(data.recentOrders || []).length === 0 && (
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

      <div className="bg-card border border-border rounded-xl shadow-sm p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4">Recent Listings</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-border">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Image</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Title</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Condition</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground text-right">Price</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Status</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Views</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {(data.recentListings || []).map((listing: any) => (
                <tr key={listing.id} className="hover:bg-muted">
                  <td className="px-4 py-3">
                    <div className="h-12 w-12 rounded-md bg-muted flex items-center justify-center text-xs font-medium text-muted-foreground">
                      IMG
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-foreground">{listing.title}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{listing.condition}</td>
                  <td className="px-4 py-3 text-sm text-right font-medium text-foreground">${listing.price}</td>
                  <td className="px-4 py-3 text-sm"><StatusBadge status={listing.status} /></td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{listing.views}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{new Date(listing.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
              {(data.recentListings || []).length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">
                    No recent listings.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}