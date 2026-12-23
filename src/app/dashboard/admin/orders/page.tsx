"use client";

import { useState, useEffect } from "react";
import { getAdminData, postAdminData, patchAdminData, deleteAdminData } from "@/lib/actions/api/admin/api";
import { StatusBadge } from "@/components/ui/status-badge";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";

interface OrderRow {
  _id: string;
  buyerId: {_id: string, name: string, email: string};
  sellerId: {_id: string, name: string, email: string};
  listingId : {_id: string; title: string; images?: string[]};
  amount: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
}

function renderOrderActions(order: OrderRow, handleRefund: (id: string, title: string) => void): React.ReactNode {
  return (
    <div className="flex items-center gap-2">
      {order.paymentStatus === "paid" ? (
        <Button size="sm" variant="outline" onClick={() => handleRefund(order._id, order.listingId.title)}>
          Refund
        </Button>
      ) : null}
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
      const response: any = await getAdminData("/orders/v1/admin");
      setOrders(response.data);
    } catch (err: any) {
      setError(err.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  }


  async function handleRefund(orderId: string, orderTitle: string) {
    setPendingOrder(orderId);
    setPendingOrderTitle(orderTitle);
    setConfirmOpen(true);
  }

  async function executeRefund() {
    if (!pendingOrderId) return;
    try {
      const resonse=await patchAdminData(`/orders/${pendingOrderId}/refund`, { reason: "Admin refund request" });
      console.log(resonse);
      setOrders((orders) =>
        orders.map((o) =>
          o._id === pendingOrderId ? { ...o, status: "refunded", paymentStatus: "refunded" } : o
        )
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
        <div className="h-8 w-3/4 animate-pulse bg-gray-200 rounded" />
        <div className="h-96 animate-pulse bg-gray-200 rounded" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState title="Failed to load orders" description={error || "An error occurred."} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-xl font-bold text-gray-900">Manage Orders</h2>
        <div className="relative w-full md:w-64">
          <input
            type="text"
            placeholder="Search order ID, buyer, or seller..."
            className="w-full h-9 pl-10 pr-4 rounded-full border border-gray-200 bg-gray-50 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Order ID</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Buyer</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Seller</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Product</th>
              <th className="px-4 py-3 text-right text-sm font-medium text-gray-900">Amount</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Order Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Payment Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-8 text-center text-gray-500">
                  No orders found.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900 truncate">ORD-{order._id.toUpperCase()}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{order.buyerId.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{order.sellerId.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 truncate max-w-[150px]">{order.listingId.title}</td>
                  <td className="px-4 py-3 text-sm text-right font-medium text-gray-900">${order.amount}</td>
                  <td className="px-4 py-3 text-sm"><StatusBadge status={order.status} /></td>
                  <td className="px-4 py-3 text-sm"><StatusBadge status={order.paymentStatus} /></td>
                  <td className="px-4 py-3 text-sm text-gray-600">{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-right">{renderOrderActions(order, handleRefund)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={executeRefund}
        title="Refund Order"
        description={`Are you sure you want to refund order "${pendingOrderTitle}"? This will refund the payment to the buyer.`}
      />
    </div>
  );
}