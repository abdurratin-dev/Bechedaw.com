"use client";

import { useState, useEffect } from "react";
import { getUserData, updateUserData } from "@/lib/actions/api/user/api";
import { StatusBadge } from "@/components/ui/status-badge";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Button } from "@/components/ui/button";

interface OrderRow {
  _id: string;
  listingId: { _id: string; title: string; images?: string[] };
  amount: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [ buttonStatus , setButtonStatus ]= useState("all-Status")
    const [ buttonPayment , setButtonPayment ]= useState("all-Payment")
  const [paymentFilter, setPaymentFilter] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    try {
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      if (statusFilter) params.set("status", statusFilter);
      if (paymentFilter) params.set("paymentStatus", paymentFilter);
      const response: any = await getUserData(`/orders?${params.toString()}`);
      setOrders(response.data);
    } catch (err: any) {
      setError(err.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  }

  console.log(orders);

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
        <EmptyState
          title="Failed to load orders"
          description={error || "An error occurred."}
        />
      </div>
    );
  }

  const mapOrder = orders.map((o) => {
    return {
      _id: `ord-${o._id}`,
      listingId: o.listingId,
      amount: o.amount,
      status: o.status,
      paymentStatus: o.paymentStatus,
      createdAt: o.createdAt,
    };
  });
  const filteredOrders = mapOrder.filter((o) => {
    if (
      search &&
      !o._id.toLowerCase().includes(search.toLowerCase())
    )
      return false;
    if (
      search &&
      !o.listingId.title.toLowerCase().includes(search.toLowerCase())
    )
      return false;
    if (statusFilter && o.status !== statusFilter) {
      return false
    };
    if (paymentFilter && o.paymentStatus !== paymentFilter) return false;
    return true;
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-xl font-bold text-gray-900">My Orders</h2>
        <div className="relative w-full md:w-64">
          <input
            type="text"
            placeholder="Search order ID or product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-9 pl-10 pr-4 rounded-full border border-gray-200 bg-gray-50 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex gap-2 sm:flex-1 overflow-x-auto">
          {[
            "all-Status",
            "pending",
            "confirmed",
            "shipped",
            "delivered",
            "cancelled",
            "refunded",
          ].map((s) => (
            <button
              key={s}
              onClick={() => {
                if (s === "all-status" ) {
                  setStatusFilter("")
                  setButtonStatus("all-status")
                  return
                } 
                setStatusFilter(s)
              setButtonStatus(s)}}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border ${statusFilter === s ? "bg-[#1A7A6D] text-white border-[#1A7A6D]" : buttonStatus === s ? "bg-[#1A7A6D] text-white border-[#1A7A6D]" : "bg-gray-100 text-gray-600 border-gray-200"}`}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
        <div className="flex gap-2 sm:flex-1 overflow-x-auto">
          {["all-Payment","unpaid", "paid", "failed", "refunded"].map((p) => (
            <button
              key={p}
              onClick={() => {
                if(p === "all-Payment"){
                  setPaymentFilter("")
                  setButtonPayment("all-Payment")
                  return
                }
                setPaymentFilter(p)
              setButtonPayment(p)}}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border ${paymentFilter === p ? "bg-[#1A7A6D] text-white border-[#1A7A6D]" : buttonPayment === p ? "bg-[#1A7A6D] text-white border-[#1A7A6D]" :"bg-gray-100 text-gray-600 border-gray-200"}`}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">
                Order ID
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">
                Product
              </th>
              <th className="px-4 py-3 text-right text-sm font-medium text-gray-900">
                Amount
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">
                Order Status
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">
                Payment
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">
                Date
              </th>
              <th className="px-4 py-3 text-right text-sm font-medium text-gray-500">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-gray-500">
                  No orders found.
                </td>
              </tr>
            ) : (
              filteredOrders.map((order) => (
                <tr key={order._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900 truncate">{order._id.toUpperCase()}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 truncate max-w-[200px]">
                    {order.listingId?.title}
                  </td>
                  <td className="px-4 py-3 text-sm text-right font-medium text-gray-900">
                    ${order.amount}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <StatusBadge status={order.paymentStatus} />
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center gap-2">
                      {order.status === "shipped" &&
                        order.paymentStatus === "paid" && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleMarkDelivered(order.id)}
                          >
                            Mark Delivered
                          </Button>
                        )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
