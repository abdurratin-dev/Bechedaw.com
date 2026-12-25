"use client";

import { useState, useEffect } from "react";
import { getSellerData, updateSellerData } from "@/lib/actions/api/seller/api";
import { StatusBadge } from "@/components/ui/status-badge";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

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
  const [work, setWork] = useState("");
  const [pendingOrderTitle, setPendingOrderTitle] = useState<string | null>(
    null,
  );

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    try {
      const response: any = await getSellerData("/seller/sales");
      console.log(response.data);
      setOrders(response.data);
    } catch (err: any) {
      setError(err.message || "Failed to load sales");
    } finally {
      setLoading(false);
    }
  }

  async function handleRefund(orderId: string, orderTitle: string) {
    setPendingOrder(orderId);
    setPendingOrderTitle(orderTitle);
    setWork("refunded");
    setConfirmOpen(true);
  }

  const handleShip = (orderId: string, orderTitle: string) => {
    setPendingOrder(orderId);
    setPendingOrderTitle(orderTitle);
    setWork("shipped");
    setConfirmOpen(true);
  };

  async function executeShip() {
    if (!pendingOrderId) return;
    try {
      const data = await updateSellerData(
        `/seller/sales/${pendingOrderId}/status`,
        { status: "shipped" },
      );
      console.log(data);
      setOrders((orders) =>
        orders.map((o) =>
          o.id === pendingOrderId
            ? { ...o, status: "shipped", paymentStatus: "paid" }
            : o,
        ),
      );
    } catch (err: any) {
      setError(err.message || "Shipped failed");
    } finally {
      setConfirmOpen(false);
      setPendingOrder(null);
      setPendingOrderTitle(null);
    }
  }

  async function executeRefund() {
    if (!pendingOrderId) return;
    try {
      const data = await updateSellerData(
        `/seller/sales/${pendingOrderId}/status`,
        { status: "refunded" },
      );
      console.log(data);
      setOrders((orders) =>
        orders.map((o) =>
          o.id === pendingOrderId
            ? { ...o, status: "refunded", paymentStatus: "refunded" }
            : o,
        ),
      );
    } catch (err: any) {
      setError(err.message || "Refund failed");
    } finally {
      setConfirmOpen(false);
      setPendingOrder(null);
      setPendingOrderTitle(null);
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        <div className="h-8 w-3/4 animate-pulse bg-muted rounded" />
        <div className="h-96 animate-pulse bg-muted rounded" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Failed to load sales"
          description={error || "An error occurred."}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-xl font-bold text-foreground">My Sales</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-border">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Order ID
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Buyer
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Product
              </th>
              <th className="px-4 py-3 text-right text-sm font-medium text-foreground">
                Amount
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Order Status
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Payment Status
              </th>
              <th className="px-4 py-3 text-right text-sm font-medium text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">
                  No sales found.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id} className="hover:bg-muted">
                  <td className="px-4 py-3 text-sm font-medium text-foreground truncate">
                    {order.id}
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">
                    {order.buyerName}
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground truncate">
                    {order.listingTitle}
                  </td>
                  <td className="px-4 py-3 text-sm text-right font-medium text-foreground">
                    ${order.amount}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <StatusBadge status={order.paymentStatus} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center gap-2">
                      <>
                        {order.status === "paid" && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              handleShip(order.id, order.listingTitle)
                            }
                          >
                            Ship Order
                          </Button>
                        )}
                        {order.status !== "refunded" ? (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              handleRefund(order.id, order.listingTitle)
                            }
                          >
                            Refund
                          </Button>
                        ) : (
                          <Button
                            disabled
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              handleRefund(order.id, order.listingTitle)
                            }
                          >
                            Refunded
                          </Button>
                        )}
                      </>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          if (work === "shipped") {
            executeShip();
          } else {
            executeRefund();
          }
        }}
        title={work === "shipped" ? "Shipped Order" : "Refund Order"}
        description={`Are you sure you want to ${work === "shipped" ? "Shipped" : "Refund"} order "${pendingOrderTitle}"? ${work === "refunded" && "This will refund the payment to the buyer."}`}
      />
    </div>
  );
}
