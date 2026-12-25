
"use client";

import { useState, useEffect } from "react";
import {
  getAdminData,
  patchAdminData,
} from "@/lib/actions/api/admin/api";

import { StatusBadge } from "@/components/ui/status-badge";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import OrdersSkeleton from "@/components/skeleton/user-Dashboard/order";

interface OrderRow {
  _id: string;
  buyerId: {
    _id: string;
    name: string;
    email: string;
  };
  sellerId: {
    _id: string;
    name: string;
    email: string;
  };
  listingId: {
    _id: string;
    title: string;
    images?: string[];
  };
  amount: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
}

function renderOrderActions(
  order: OrderRow,
  handleRefund: (id: string, title: string) => void
) {
  return (
    <div className="flex items-center justify-end gap-2">
      {order.paymentStatus === "paid" && (
        <Button
          size="sm"
          variant="outline"
          className="border-border text-destructive hover:bg-destructive/10 hover:text-destructive"
          onClick={() =>
            handleRefund(order._id, order.listingId.title)
          }
        >
          Refund
        </Button>
      )}

      {order.paymentStatus === "refunded" && (
        <span className="text-xs font-medium text-muted-foreground">
          Refunded
        </span>
      )}
    </div>
  );
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingOrderId, setPendingOrder] = useState<string | null>(null);
  const [pendingOrderTitle, setPendingOrderTitle] = useState<string | null>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    try {
      const response = await getAdminData("/orders/v1/admin");
      setOrders(response.data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load orders"
      );
    } finally {
      setLoading(false);
    }
  }

  function handleRefund(orderId: string, orderTitle: string) {
    setPendingOrder(orderId);
    setPendingOrderTitle(orderTitle);
    setConfirmOpen(true);
  }

  async function executeRefund() {
    if (!pendingOrderId) return;

    try {
      await patchAdminData(
        `/orders/${pendingOrderId}/refund`,
        { reason: "Admin refund request" }
      );

      setOrders((prev) =>
        prev.map((order) =>
          order._id === pendingOrderId
            ? {
                ...order,
                status: "refunded",
                paymentStatus: "refunded",
              }
            : order
        )
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Refund failed"
      );
    } finally {
      setConfirmOpen(false);
      setPendingOrder(null);
      setPendingOrderTitle(null);
    }
  }

  if (loading) {
    return (
      <OrdersSkeleton />
    );
  }

  if (error && orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Failed to load orders"
          description={error}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">

      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground">
            Manage Orders
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Monitor customer orders, payments and refunds.
          </p>
        </div>

        {/* Total Orders */}
        <div className="rounded-lg border border-border bg-card px-4 py-2.5">
          <p className="text-sm text-muted-foreground">
            Total Orders:{" "}
            <span className="font-semibold text-foreground">
              {orders.length}
            </span>
          </p>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400">
          {error}
        </div>
      )}

      {/* Orders Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1200px] text-sm">

            {/* Table Header */}
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Order ID
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Buyer
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Seller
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

                <th className="px-5 py-4 text-right font-semibold text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-border">
              {orders.length === 0 ? (
                <tr>
                  <td
                    colSpan={9}
                    className="px-4 py-12 text-center text-muted-foreground"
                  >
                    No orders found.
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr
                    key={order._id}
                    className="transition-colors hover:bg-muted/50"
                  >
                    {/* Order ID */}
                    <td className="px-5 py-4">
                      <span className="font-medium text-foreground">
                        ORD-{order._id.slice(-8).toUpperCase()}
                      </span>
                    </td>

                    {/* Buyer */}
                    <td className="px-5 py-4">
                      <div className="space-y-1">
                        <p className="font-medium text-foreground">
                          {order.buyerId?.name || "Unknown Buyer"}
                        </p>

                        <p className="text-xs text-muted-foreground">
                          {order.buyerId?.email || "-"}
                        </p>
                      </div>
                    </td>

                    {/* Seller */}
                    <td className="px-5 py-4">
                      <div className="space-y-1">
                        <p className="font-medium text-foreground">
                          {order.sellerId?.name || "Unknown Seller"}
                        </p>

                        <p className="text-xs text-muted-foreground">
                          {order.sellerId?.email || "-"}
                        </p>
                      </div>
                    </td>

                    {/* Product */}
                    <td className="max-w-[180px] px-5 py-4">
                      <p className="truncate font-medium text-foreground">
                        {order.listingId?.title || "Unknown Product"}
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

                    {/* Payment Status */}
                    <td className="px-5 py-4">
                      <StatusBadge status={order.paymentStatus} />
                    </td>

                    {/* Date */}
                    <td className="whitespace-nowrap px-5 py-4">
                      <span className="text-muted-foreground">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4">
                      {renderOrderActions(order, handleRefund)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Refund Confirmation */}
      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={executeRefund}
        title="Refund Order"
        description={`Are you sure you want to refund order "${pendingOrderTitle}"? This will refund the payment to the buyer.`}
        confirmLabel="Confirm Refund"
        confirmVariant="danger"
      />
    </div>
  );
}
