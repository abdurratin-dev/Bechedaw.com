"use server";
import { StatCard } from "@/components/ui/stat-card";
import {
  getAdminData,
} from "@/lib/actions/api/admin/api";
import { EmptyState } from "@/components/ui/empty-state";
import { Bercharts, Linecharts, Piecharts } from "@/components/admin/recharts";

export default async function AdminDashboardPage() {
  const respons: any = await getAdminData("/analytics/admin");
  const data = respons.data;
  console.log(data);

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

  const { totals, monthlyOrders, monthlyRevenue, listingStatusDistribution } =
    data;
  const popularCategories = data.popularCategories || [];
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-xl shadow-sm p-6">
          <h3 className="text-sm font-semibold text-foreground mb-4">
            Monthly Orders
          </h3>
          <Linecharts monthlyOrders={monthlyOrders}/>
        </div>
        <div className="bg-card border border-border rounded-xl shadow-sm p-6">
          <h3 className="text-sm font-semibold text-foreground mb-4">
            Monthly Revenue
          </h3>
          <Bercharts monthlyRevenue={monthlyRevenue}/>
        </div>
        <div className="bg-card border border-border rounded-xl shadow-sm p-6">
          <h3 className="text-sm font-semibold text-foreground mb-4">
            Listing Status Distribution
          </h3>
         <Piecharts listingStatusDistribution={listingStatusDistribution}/>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl shadow-sm p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4">
          Popular Categories
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-border">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                  Category
                </th>
                <th className="px-4 py-3 text-right text-sm font-medium text-muted-foreground">
                  Listings
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {popularCategories.map((cat: any) => (
                <tr key={cat.name} className="hover:bg-muted">
                  <td className="px-4 py-3">{cat.name}</td>
                  <td className="px-4 py-3 text-sm font-medium text-foreground text-right">
                    {cat.listings}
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
