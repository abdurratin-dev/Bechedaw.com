"use client";

import { useState, useEffect } from "react";
import { getSellerData, createSellerData, updateSellerData, deleteSellerData } from "@/lib/actions/api/seller/api";
import { StatusBadge } from "@/components/ui/status-badge";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";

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
      const response: any = await getSellerData("/seller/purchases");
      setPurchases(response.data);
    } catch (err: any) {
      setError(err.message || "Failed to load purchases");
    } finally {
      setLoading(false);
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
        <EmptyState title="Failed to load purchases" description={error || "An error occurred."} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-xl font-bold text-gray-900">My Purchases</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Order ID</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Seller</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Product</th>
              <th className="px-4 py-3 text-right text-sm font-medium text-gray-900">Amount</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Order Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Payment</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {purchases.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-gray-500">
                  No purchases found.
                </td>
              </tr>
            ) : (
              purchases.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900 truncate">{order.id}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{order.sellerName}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 truncate">{order.listingTitle}</td>
                  <td className="px-4 py-3 text-sm text-right font-medium text-gray-900">${order.amount}</td>
                  <td className="px-4 py-3 text-sm"><StatusBadge status={order.status} /></td>
                  <td className="px-4 py-3 text-sm"><StatusBadge status={order.paymentStatus} /></td>
                  <td className="px-4 py-3 text-sm text-gray-600">{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}