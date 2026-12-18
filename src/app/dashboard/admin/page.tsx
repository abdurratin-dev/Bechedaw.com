"use client";

import { useEffect, useState } from "react";
import { StatCard } from "@/components/ui/stat-card";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import { getApi } from "@/lib/actions/server";
import { getOverviwData } from "@/lib/actions/api/admin/api";

const COLORS = ["#1A7A6D", "#146B5F", "#0E5B4C", "#0D4C41"];

export default function AdminDashboardPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await getOverviwData("/analytics/admin");
        console.log(response);
        setData(response.data);
      } catch (err: any) {
        setError(err.message || "Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);
  if (loading) {
    return (
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-48 animate-pulse bg-gray-200 rounded-xl"
            />
          ))}
        </div>
        <div className="h-96 animate-pulse bg-gray-200 rounded-xl" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Failed to load dashboard"
          description={
            error || "An error occurred while loading the dashboard."
          }
        />
      </div>
    );
  }

  if (!data) {
    return (
      <EmptyState title="No data" description="No dashboard data available." />
    );
  }

  const {
    totals,
    monthlyOrders,
    monthlyRevenue,
    listingStatusDistribution,
    popularCategories,
    sellerApplications,
  } = data;

  return (
    <div className="flex flex-col gap-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value={totals.users}
          icon={
            <div className="h-5 w-5 text-blue-600">
              <svg
                className="w-full h-full"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            </div>
          }
        />
        <StatCard
          title="Total Sellers"
          value={totals.sellers.approved}
          subtitle={`${totals.sellers.pending} pending`}
          icon={
            <div className="h-5 w-5 text-blue-600">
              <svg
                className="w-full h-full"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
          }
        />
        <StatCard
          title="Total Listings"
          value={totals.listings.active}
          subtitle={`${totals.listings.pending} pending`}
          icon={
            <div className="h-5 w-5 text-blue-600">
              <svg
                className="w-full h-full"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
          }
        />
        <StatCard
          title="Total Orders"
          value={totals.orders}
          icon={
            <div className="h-5 w-5 text-blue-600">
              <svg
                className="w-full h-full"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 10h18M3 10h18M3 10h18M3 10h18M3 10h18M3 10h18M3 10h18"
                />
              </svg>
            </div>
          }
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">
            Monthly Orders
          </h3>
          <div className="h-64">
            <LineChart
              width={400}
              height={300}
              data={monthlyOrders}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <ResponsiveContainer />
              <Line
                type="monotone"
                dataKey="count"
                stroke="#1A7A6D"
                strokeWidth={2}
              />
            </LineChart>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">
            Monthly Revenue
          </h3>
          <div className="h-64">
            <BarChart
              width={400}
              height={300}
              data={monthlyRevenue}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <ResponsiveContainer />
              <Bar dataKey="amount" fill="#1A7A6D" radius={[4, 4, 0, 0]} />
            </BarChart>
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">
            Listing Status Distribution
          </h3>
          <div className="h-64">
            <PieChart width={400} height={300}>
              <ResponsiveContainer />
              <Pie
                data={listingStatusDistribution}
                dataKey="count"
                nameKey="status"
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                label
              >
                {listingStatusDistribution.map((entry: any, index: number) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
            </PieChart>
          </div>
        </div>
      </div>

      {/* Popular Categories */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">
          Popular Categories
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 text-left">
                <th className="px-4 py-3 font-medium text-gray-500">
                  Category
                </th>
                <th className="px-4 py-3 font-medium text-gray-500 text-right">
                  Listings
                </th>
              </tr>
            </thead>
            <tbody>
              {popularCategories.map((cat: any) => (
                <tr
                  key={cat.name}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td className="px-4 py-3">{cat.name}</td>
                  <td className="px-4 py-3 font-medium text-gray-900 text-right">
                    {cat.listingCount}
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
