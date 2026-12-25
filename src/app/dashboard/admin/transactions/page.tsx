
"use client";

import { useState, useEffect } from "react";
import { getAdminData } from "@/lib/actions/api/admin/api";
import { StatusBadge } from "@/components/ui/status-badge";
import { EmptyState } from "@/components/ui/empty-state";
import { DollarSign, Wallet } from "lucide-react";
import TransactionsSkeleton from "@/components/skeleton/admin-dashboard/transection";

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

  const [revenue, setRevenue] = useState({
    totalPaid: 0,
    currency: "USD",
  });

  useEffect(() => {
    fetchTransactions();
  }, []);

  async function fetchTransactions() {
    try {
      const response: any = await getAdminData("/transactions/v1/admin");

      setTransactions(response.data || []);
      setRevenue(
        response.revenue || {
          totalPaid: 0,
          currency: "USD",
        }
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load transactions"
      );
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <TransactionsSkeleton />
    );
  }

  if (error && transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Failed to load transactions"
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
            Manage Transactions
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Monitor platform revenue and all payment transactions.
          </p>
        </div>

        {/* Total Transactions */}
        <div className="rounded-lg border border-border bg-card px-4 py-2.5">
          <p className="text-sm text-muted-foreground">
            Total Transactions:{" "}
            <span className="font-semibold text-foreground">
              {transactions.length}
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

      {/* Platform Revenue Card */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

          {/* Revenue Information */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Wallet className="h-5 w-5" />
              </div>

              <h3 className="text-sm font-semibold text-foreground">
                Platform Revenue
              </h3>
            </div>

            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Total Paid Revenue
              </p>

              <h2 className="mt-1 text-3xl font-bold tracking-tight text-foreground">
                {revenue.currency === "USD" ? "$" : ""}
                {revenue.totalPaid.toLocaleString()}
              </h2>

              <p className="mt-2 text-xs text-muted-foreground">
                Currency: {revenue.currency}
              </p>
            </div>
          </div>

          {/* Revenue Icon */}
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <DollarSign className="h-8 w-8" />
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">

        {/* Table Header */}
        <div className="border-b border-border px-5 py-4">
          <h3 className="text-sm font-semibold text-foreground">
            Recent Transactions
          </h3>

          <p className="mt-1 text-xs text-muted-foreground">
            View all buyer and seller payment records.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-sm">

            {/* Table Head */}
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Transaction ID
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Order ID
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Buyer
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Seller
                </th>

                <th className="px-5 py-4 text-right font-semibold text-muted-foreground">
                  Amount
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Method
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Status
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Date
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-border">
              {transactions.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-12 text-center text-muted-foreground"
                  >
                    No transactions found.
                  </td>
                </tr>
              ) : (
                transactions.map((tx) => (
                  <tr
                    key={tx.transactionId}
                    className="transition-colors hover:bg-muted/50"
                  >
                    {/* Transaction ID */}
                    <td className="px-5 py-4">
                      <span className="font-medium text-foreground">
                        {tx.transactionId}
                      </span>
                    </td>

                    {/* Order ID */}
                    <td className="px-5 py-4">
                      <span className="text-muted-foreground">
                        {tx.orderId}
                      </span>
                    </td>

                    {/* Buyer */}
                    <td className="px-5 py-4">
                      <span className="font-medium text-foreground">
                        {tx.buyerName}
                      </span>
                    </td>

                    {/* Seller */}
                    <td className="px-5 py-4">
                      <span className="font-medium text-foreground">
                        {tx.sellerName}
                      </span>
                    </td>

                    {/* Amount */}
                    <td className="px-5 py-4 text-right">
                      <span className="font-semibold text-foreground">
                        ${Number(tx.amount || 0).toLocaleString()}
                      </span>
                    </td>

                    {/* Payment Method */}
                    <td className="px-5 py-4">
                      <span className="capitalize text-muted-foreground">
                        {tx.method}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <StatusBadge status={tx.status} />
                    </td>

                    {/* Date */}
                    <td className="whitespace-nowrap px-5 py-4">
                      <span className="text-muted-foreground">
                        {new Date(tx.createdAt).toLocaleDateString()}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="flex items-center justify-between border-t border-border bg-muted/30 px-5 py-4">
          <p className="text-xs text-muted-foreground">
            Total Records: {transactions.length}
          </p>

          <p className="text-xs font-medium text-foreground">
            {revenue.currency}
          </p>
        </div>
      </div>
    </div>
  );
}
