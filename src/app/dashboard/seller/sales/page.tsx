
"use client";

import { useEffect, useState } from "react";
import {
  getSellerData,
  updateSellerData,
} from "@/lib/actions/api/seller/api";

import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

import {
  ShoppingBag,
  Package,
  Truck,
  RefreshCcw,
  CircleDollarSign,
  AlertCircle,
  ArrowUpRight,
  Loader2,
  CalendarDays,
  UserRound,
  Receipt,
} from "lucide-react";

interface OrderRow {
  id: string;
  buyerName: string;
  listingTitle: string;
  amount: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
}

export default function SalesPage() {
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingOrderId, setPendingOrder] = useState<string | null>(null);
  const [pendingOrderTitle, setPendingOrderTitle] = useState<string | null>(
    null
  );
  const [work, setWork] = useState<"shipped" | "refunded" | "">("");
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    let active = true;

    const fetchOrders = async () => {
      try {
        const response = await getSellerData("/seller/sales");

        if (active) {
          setOrders(
            Array.isArray(response?.data) ? response.data : []
          );
        }
      } catch (err: unknown) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load sales."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchOrders();

    return () => {
      active = false;
    };
  }, []);

  const handleAction = (
    orderId: string,
    orderTitle: string,
    action: "shipped" | "refunded"
  ) => {
    setPendingOrder(orderId);
    setPendingOrderTitle(orderTitle);
    setWork(action);
    setConfirmOpen(true);
  };

  const executeAction = async () => {
    if (!pendingOrderId || !work) return;

    setActionLoading(true);
    setError(null);

    try {
      await updateSellerData(
        `/seller/sales/${pendingOrderId}/status`,
        { status: work }
      );

      setOrders((prev) =>
        prev.map((order) =>
          order.id === pendingOrderId
            ? {
                ...order,
                status: work,
                paymentStatus:
                  work === "refunded" ? "refunded" : "paid",
              }
            : order
        )
      );

      setConfirmOpen(false);
      setPendingOrder(null);
      setPendingOrderTitle(null);
      setWork("");
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : `Failed to ${work} order.`
      );
    } finally {
      setActionLoading(false);
    }
  };

  const totalSales = orders.reduce(
    (sum, order) => sum + Number(order.amount || 0),
    0
  );

  const paidOrders = orders.filter(
    (order) => order.paymentStatus === "paid"
  ).length;

  const shippedOrders = orders.filter(
    (order) => order.status === "shipped"
  ).length;

  const refundedOrders = orders.filter(
    (order) => order.status === "refunded"
  ).length;

  const stats = [
    {
      title: "Total Sales",
      value: orders.length,
      description: "All received orders",
      icon: ShoppingBag,
    },
    {
      title: "Total Revenue",
      value: `৳${totalSales.toLocaleString()}`,
      description: "Total order amount",
      icon: CircleDollarSign,
    },
    {
      title: "Shipped Orders",
      value: shippedOrders,
      description: "Orders shipped",
      icon: Truck,
    },
    {
      title: "Refunded Orders",
      value: refundedOrders,
      description: "Total refunded orders",
      icon: RefreshCcw,
    },
  ];

  if (loading) {
    return <SalesSkeleton />;
  }

  if (error && orders.length === 0) {
    return (
      <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-border bg-card p-8 text-center">
        <AlertCircle className="mb-3 text-destructive" size={36} />
        <h2 className="text-lg font-semibold text-foreground">
          Failed to load sales
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">{error}</p>
        <Button
          className="mt-5"
          onClick={() => window.location.reload()}
        >
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <ShoppingBag size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              My Sales
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage your orders, payments and shipments.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground">
          <Receipt size={16} />
          <span>{orders.length} Total Orders</span>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-3 rounded-xl border border-destructive/20 bg-destructive/10 p-4">
          <AlertCircle size={19} className="text-destructive" />
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </p>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon size={20} />
                </div>
              </div>

              <h3 className="mt-4 text-2xl font-bold text-foreground">
                {stat.value}
              </h3>

              <p className="mt-1 text-xs text-muted-foreground">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Sales Overview */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex items-center justify-between rounded-xl border border-border bg-card p-5">
          <div>
            <p className="text-sm text-muted-foreground">
              Paid Orders
            </p>
            <h3 className="mt-2 text-2xl font-bold text-foreground">
              {paidOrders}
            </h3>
          </div>

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <CircleDollarSign size={22} />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-border bg-card p-5">
          <div>
            <p className="text-sm text-muted-foreground">
              Pending Shipments
            </p>
            <h3 className="mt-2 text-2xl font-bold text-foreground">
              {orders.filter((o) => o.status === "paid").length}
            </h3>
          </div>

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600">
            <Package size={22} />
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="flex flex-col gap-2 border-b border-border px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="font-semibold text-foreground">
              Sales Orders
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              View and manage all your customer orders.
            </p>
          </div>

          <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            {orders.length} Orders
          </span>
        </div>

        {orders.length === 0 ? (
          <div className="px-5 py-12">
            <EmptyState
              title="No sales found"
              description="Your customer orders will appear here."
            />
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1050px] text-sm">
                <thead className="border-b border-border bg-muted/40">
                  <tr>
                    {[
                      "Order ID",
                      "Buyer",
                      "Product",
                      "Amount",
                      "Order Status",
                      "Payment",
                      "Date",
                      "Actions",
                    ].map((heading, index) => (
                      <th
                        key={heading}
                        className={`px-5 py-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground ${
                          index === 3 || index === 7
                            ? "text-right"
                            : "text-left"
                        }`}
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-border">
                  {orders.map((order) => (
                    <tr
                      key={order.id}
                      className="transition-colors hover:bg-muted/30"
                    >
                      {/* Order ID */}
                      <td className="px-5 py-4">
                        <span className="font-semibold text-foreground">
                          #{order.id.slice(-8)}
                        </span>
                      </td>

                      {/* Buyer */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                            <UserRound size={16} />
                          </div>
                          <span className="font-medium text-foreground">
                            {order.buyerName}
                          </span>
                        </div>
                      </td>

                      {/* Product */}
                      <td className="max-w-52 px-5 py-4">
                        <p className="truncate font-medium text-foreground">
                          {order.listingTitle}
                        </p>
                      </td>

                      {/* Amount */}
                      <td className="px-5 py-4 text-right">
                        <span className="font-semibold text-foreground">
                          ৳{Number(order.amount).toLocaleString()}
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
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <CalendarDays size={15} />
                          <span>
                            {new Date(order.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          {order.status === "confirmed" && (
                            <Button
                              size="sm"
                              onClick={() =>
                                handleAction(
                                  order.id,
                                  order.listingTitle,
                                  "shipped"
                                )
                              }
                              className="gap-1.5"
                            >
                              <Truck size={14} />
                              Ship
                            </Button>
                          )}

                          {order.status !== "refunded" &&
                            order.status !== "shipped" && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() =>
                                  handleAction(
                                    order.id,
                                    order.listingTitle,
                                    "refunded"
                                  )
                                }
                              >
                                Refund
                              </Button>
                            )}

                          {order.status === "shipped" && (
                            <span className="text-xs font-medium text-primary">
                              Shipped
                            </span>
                          )}

                          {order.status === "refunded" && (
                            <span className="text-xs font-medium text-muted-foreground">
                              Refunded
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-border bg-muted/20 px-5 py-4">
              <p className="text-xs text-muted-foreground">
                Showing {orders.length} sales orders
              </p>
              <ArrowUpRight
                size={16}
                className="text-muted-foreground"
              />
            </div>
          </>
        )}
      </section>

      {/* Confirmation Dialog */}
      <ConfirmDialog
        open={confirmOpen}
        onClose={() => {
          if (!actionLoading) {
            setConfirmOpen(false);
          }
        }}
        onConfirm={executeAction}
        title={
          work === "shipped" ? "Ship Order" : "Refund Order"
        }
        description={
          work === "shipped"
            ? `Are you sure you want to ship "${pendingOrderTitle}"?`
            : `Are you sure you want to refund "${pendingOrderTitle}"? This action will refund the payment to the buyer.`
        }
        confirmLabel={
          actionLoading
            ? "Processing..."
            : work === "shipped"
              ? "Confirm Shipment"
              : "Confirm Refund"
        }
        confirmVariant={work === "refunded" ? "danger" : "default"}
      />
    </div>
  );
}

/* Sales Skeleton */
function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-muted-foreground/15 ${className}`}
    />
  );
}

export function SalesSkeleton() {
  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Skeleton className="h-12 w-12 rounded-xl" />
        <div className="space-y-2">
          <Skeleton className="h-7 w-36" />
          <Skeleton className="h-4 w-64 max-w-full" />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-border bg-card p-5"
          >
            <div className="flex items-center justify-between">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-10 w-10 rounded-xl" />
            </div>
            <Skeleton className="mt-5 h-8 w-24" />
            <Skeleton className="mt-2 h-3 w-36" />
          </div>
        ))}
      </div>

      {/* Overview */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {Array.from({ length: 2 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded-xl border border-border bg-card p-5"
          >
            <div className="space-y-3">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-8 w-16" />
            </div>
            <Skeleton className="h-11 w-11 rounded-xl" />
          </div>
        ))}
      </div>

      {/* Table */}
      <section className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-5 py-5">
          <div className="space-y-2">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-3 w-52" />
          </div>
          <Skeleton className="h-7 w-20 rounded-full" />
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[1050px]">
            <div className="grid grid-cols-8 gap-4 border-b border-border bg-muted/40 px-5 py-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} className="h-3 w-16" />
              ))}
            </div>

            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="grid grid-cols-8 items-center gap-4 border-b border-border px-5 py-5"
              >
                <Skeleton className="h-4 w-20" />
                <div className="flex items-center gap-2">
                  <Skeleton className="h-8 w-8 rounded-full" />
                  <Skeleton className="h-4 w-20" />
                </div>
                <Skeleton className="h-4 w-28" />
                <Skeleton className="ml-auto h-4 w-16" />
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-4 w-20" />
                <div className="flex justify-end gap-2">
                  <Skeleton className="h-8 w-14 rounded-lg" />
                  <Skeleton className="h-8 w-16 rounded-lg" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-border px-5 py-4">
          <Skeleton className="h-3 w-40" />
        </div>
      </section>
    </div>
  );
}
