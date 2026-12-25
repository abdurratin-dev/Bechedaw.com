
"use client";

import { useEffect, useState } from "react";
import {
  ShoppingBag,
  Package,
  CreditCard,
  Wallet,
  RefreshCw,
  CalendarDays,
  Store,
  Receipt,
} from "lucide-react";

import { getSellerData } from "@/lib/actions/api/seller/api";
import { StatusBadge } from "@/components/ui/status-badge";
import { EmptyState } from "@/components/ui/empty-state";
import { PurchasesSkeleton } from "@/components/skeleton/seller-dashboard/order";

interface PurchaseRow {
  id: string;
  sellerName: string;
  listingTitle: string;
  amount: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
}

export default function PurchasesPage() {
  const [purchases, setPurchases] = useState<PurchaseRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPurchases();
  }, []);

  async function fetchPurchases() {
    try {
      setLoading(true);
      setError(null);

      const response: any = await getSellerData("/seller/purchases");
      setPurchases(response.data || []);
    } catch (err: any) {
      setError(err.message || "Failed to load purchases");
    } finally {
      setLoading(false);
    }
  }

  const totalSpent = purchases.reduce(
    (total, purchase) => total + Number(purchase.amount || 0),
    0
  );

  const paidPurchases = purchases.filter(
    (purchase) => purchase.paymentStatus?.toLowerCase() === "paid"
  ).length;

  const pendingPurchases = purchases.filter(
    (purchase) => purchase.status?.toLowerCase() === "pending"
  ).length;

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  if (loading) return <PurchasesSkeleton />;

  if (error) {
    return (
      <div className="rounded-2xl border border-border bg-card py-16 text-center">
        <EmptyState
          title="Failed to load purchases"
          description={error}
        />
        <button
          onClick={fetchPurchases}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ShoppingBag size={22} />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground">
                My Purchases
              </h1>
              <p className="mt-0.5 text-sm text-muted-foreground">
                Track and manage your purchased products.
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={fetchPurchases}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition hover:bg-muted"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Purchases"
          value={purchases.length}
          icon={<ShoppingBag size={21} />}
          description="All purchased orders"
        />

        <StatCard
          title="Total Spent"
          value={`$${totalSpent.toLocaleString("en-BD")}`}
          icon={<Wallet size={21} />}
          description="Combined purchase amount"
        />

        <StatCard
          title="Paid Orders"
          value={paidPurchases}
          icon={<CreditCard size={21} />}
          description="Successfully paid orders"
        />

        <StatCard
          title="Pending Orders"
          value={pendingPurchases}
          icon={<Package size={21} />}
          description="Orders awaiting processing"
        />
      </div>

      {/* Purchases Table */}
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="flex flex-col gap-2 border-b border-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-foreground">
              Purchase History
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              View all your order and payment information.
            </p>
          </div>

          <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {purchases.length} Orders
          </span>
        </div>

        {purchases.length === 0 ? (
          <div className="px-5 py-14 text-center">
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
              <ShoppingBag size={26} />
            </div>
            <h3 className="font-semibold text-foreground">
              No purchases yet
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Your purchased products will appear here.
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[950px] text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="px-5 py-4 text-left font-medium text-muted-foreground">
                      Order ID
                    </th>
                    <th className="px-5 py-4 text-left font-medium text-muted-foreground">
                      Seller
                    </th>
                    <th className="px-5 py-4 text-left font-medium text-muted-foreground">
                      Product
                    </th>
                    <th className="px-5 py-4 text-right font-medium text-muted-foreground">
                      Amount
                    </th>
                    <th className="px-5 py-4 text-left font-medium text-muted-foreground">
                      Order Status
                    </th>
                    <th className="px-5 py-4 text-left font-medium text-muted-foreground">
                      Payment
                    </th>
                    <th className="px-5 py-4 text-left font-medium text-muted-foreground">
                      Date
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-border">
                  {purchases.map((order) => (
                    <tr
                      key={order.id}
                      className="transition-colors hover:bg-muted/30"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <Receipt
                            size={16}
                            className="shrink-0 text-muted-foreground"
                          />
                          <span className="font-medium text-foreground">
                            #{order.id.slice(-8)}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-foreground">
                          <Store
                            size={16}
                            className="shrink-0 text-muted-foreground"
                          />
                          <span>{order.sellerName}</span>
                        </div>
                      </td>

                      <td className="max-w-[220px] px-5 py-4">
                        <p className="truncate font-medium text-foreground">
                          {order.listingTitle}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-right font-semibold tabular-nums text-foreground">
                        ${Number(order.amount).toLocaleString("en-BD")}
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={order.status} />
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={order.paymentStatus} />
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 whitespace-nowrap text-muted-foreground">
                          <CalendarDays size={15} />
                          {formatDate(order.createdAt)}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col gap-2 border-t border-border bg-muted/20 px-5 py-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
              <span>
                Showing {purchases.length} purchase
                {purchases.length !== 1 ? "s" : ""}
              </span>
              <span>
                Total amount: ৳{totalSpent.toLocaleString("en-BD")}
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  description,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 transition hover:border-primary/30">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            {title}
          </p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
            {value}
          </h3>
        </div>

        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          {icon}
        </div>
      </div>

      <p className="mt-3 text-xs text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
