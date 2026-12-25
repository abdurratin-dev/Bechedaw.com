"use client";

import { useState, useEffect } from "react";
import { getAdminData, postAdminData, patchAdminData, deleteAdminData } from "@/lib/actions/api/admin/api";
import { StatusBadge } from "@/components/ui/status-badge";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";

interface TransactionRow {
  transactionId: string;
  orderId: string;
  buyerName: string;
  sellerName: string;
  amount: number;
  method: string;
  status: string;
  createdAt: string;
}

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<TransactionRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [revenue, setRevenue] = useState({ totalPaid: 0, currency: "USD" });

  useEffect(() => {
    fetchTransactions();
  }, []);

  async function fetchTransactions() {
    try {
      const response: any = await getAdminData("/transactions/v1/admin");
      console.log(response);
      setTransactions(response.data);
      setRevenue(response.revenue || { totalPaid: 0, currency: "USD" });
    } catch (err: any) {
      setError(err.message || "Failed to load transactions");
    } finally {
      setLoading(false);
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
        <EmptyState title="Failed to load transactions" description={error || "An error occurred."} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-card border border-border rounded-xl shadow-sm p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4">Platform Revenue</h3>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-foreground">Total Paid Revenue</p>
            <p className="text-2xl font-bold text-foreground">${revenue.totalPaid.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground mt-1">Currency: {revenue.currency}</p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-border">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Transaction ID</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Order ID</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Buyer</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Seller</th>
              <th className="px-4 py-3 text-right text-sm font-medium text-foreground">Amount</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Method</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-8 text-center text-muted-foreground">
                  No transactions found.
                </td>
              </tr>
            ) : (
              transactions.map((tx) => (
                <tr key={tx.transactionId} className="hover:bg-muted">
                  <td className="px-4 py-3 text-sm font-medium text-foreground truncate">{tx.transactionId}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground truncate">{tx.orderId}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{tx.buyerName}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{tx.sellerName}</td>
                  <td className="px-4 py-3 text-sm text-right font-medium text-foreground">${tx.amount}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{tx.method}</td>
                  <td className="px-4 py-3 text-sm"><StatusBadge status={tx.status} /></td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{new Date(tx.createdAt).toLocaleDateString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}