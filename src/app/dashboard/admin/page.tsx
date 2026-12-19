"use client";

import { useEffect, useState } from "react";
import { StatCard } from "@/components/ui/stat-card";
import { getAdminData, postAdminData, patchAdminData, deleteAdminData } from "@/lib/actions/api/admin/api";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

export default function AdminDashboardPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const response: any = await getAdminData("/analytics/admin");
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
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-48 animate-pulse bg-gray-200 rounded-xl" />
          ))}
        </div>
        <div className="h-96 animate-pulse bg-gray-200 rounded-xl" />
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
  const popularCategories = data.popularCategories || [];

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Users" value={totals.users || 0} subtitle="Total users" />
        <StatCard title="Total Sellers" value={totals.sellers?.approved || 0} subtitle={`${totals.sellers?.pending || 0} pending`} />
        <StatCard title="Total Listings" value={totals.listings?.active || 0} subtitle={`${totals.listings?.pending || 0} pending`} />
        <StatCard title="Total Orders" value={totals.orders || 0} subtitle="Total orders" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Monthly Orders</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={monthlyOrders || []} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <Line type="monotone" dataKey="count" stroke="#1A7A6D" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Monthly Revenue</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={monthlyRevenue || []} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <Bar dataKey="amount" fill="#1A7A6D" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Listing Status Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={listingStatusDistribution || []} dataKey="count" nameKey="status" cx="50%" cy="50%" outerRadius={80} fill="#8884d8" label>
                  {(listingStatusDistribution || []).map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={["#1A7A6D", "#0E5B4C", "#0D4C41", "#146B5F"][index % 4]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Popular Categories</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Category</th>
                <th className="px-4 py-3 text-right text-sm font-medium text-gray-500">Listings</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {popularCategories.map((cat: any) => (
                <tr key={cat.name} className="hover:bg-gray-50">
                  <td className="px-4 py-3">{cat.name}</td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-900 text-right">{cat.listings}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}