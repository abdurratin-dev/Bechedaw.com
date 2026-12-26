
"use client";

import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import {
  getAdminData,
  patchAdminData,
} from "@/lib/actions/api/admin/api";

import { StatusBadge } from "@/components/ui/status-badge";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import SellersSkeleton from "@/components/skeleton/admin-dashboard/seller";
import { toast } from "@/components/ui/toast";

interface SellerRow {
  _id: string;
  name: string;
  email: string;
  businessName?: string;
  sellerStatus: string;
  isBanned: boolean;
  createdAt: string;
}

type SellerAction =
  | "approve"
  | "reject"
  | "suspend"
  | "reinstate";

function renderSellerActions(
  seller: SellerRow,
  handleAction: (
    id: string,
    name: string,
    act: SellerAction
  ) => void
): ReactNode {
  return (
    <div className="flex items-center justify-end gap-2">
      {seller.sellerStatus === "pending" && (
        <>
          <Button
            size="sm"
            onClick={() =>
              handleAction(seller._id, seller.name, "approve")
            }
          >
            Approve
          </Button>

          <Button
            size="sm"
            variant="outline"
            className="border-border"
            onClick={() =>
              handleAction(seller._id, seller.name, "reject")
            }
          >
            Reject
          </Button>
        </>
      )}

      {seller.sellerStatus === "approved" && !seller.isBanned && (
        <Button
          size="sm"
          variant="outline"
          className="border-border"
          onClick={() =>
            handleAction(seller._id, seller.name, "suspend")
          }
        >
          Suspend
        </Button>
      )}

      {seller.sellerStatus === "approved" && seller.isBanned && (
        <Button
          size="sm"
          variant="outline"
          className="border-border"
          onClick={() =>
            handleAction(seller._id, seller.name, "reinstate")
          }
        >
          Reinstate
        </Button>
      )}
    </div>
  );
}

export default function SellersPage() {
  const [sellers, setSellers] = useState<SellerRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingSellerId, setPendingSellerId] = useState<string | null>(null);
  const [pendingSellerName, setPendingSellerName] = useState<string | null>(null);
  const [action, setAction] = useState<SellerAction | null>(null);

  useEffect(() => {
    fetchSellers();
  }, []);

  async function fetchSellers() {
    try {
      const response = await getAdminData("/sellers");
      setSellers(response.data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load sellers"
      );
    } finally {
      setLoading(false);
    }
  }

  function handleAction(
    sellerId: string,
    sellerName: string,
    act: SellerAction
  ) {
    setPendingSellerId(sellerId);
    setPendingSellerName(sellerName);
    setAction(act);
    setConfirmOpen(true);
  }

  async function executeAction() {
    if (!pendingSellerId) return;

    try {
      if (action === "approve") {
        const approve = await patchAdminData(
          `/sellers/seller-applications/${pendingSellerId}/approve`,
          {}
        );

        setSellers((prev) =>
          prev.map((seller) =>
            seller._id === pendingSellerId
              ? { ...seller, sellerStatus: "approved" }
              : seller
          )
        );
        if (approve.status){
          toast.add({
            type : "seccess",
            description : "seller approved"
          })
        } else {
          toast.add({
            type : "error",
            description : approve.message
          })
        }
      }

      else if (action === "reject") {
        await patchAdminData(
          `/sellers/seller-applications/${pendingSellerId}/reject`,
          {}
        );

        setSellers((prev) =>
          prev.filter((seller) => seller._id !== pendingSellerId)
        );
      }

      else if (action === "suspend" || action === "reinstate") {
        await patchAdminData(
          `/sellers/${pendingSellerId}/suspend`,
          { action }
        );

        setSellers((prev) =>
          prev.map((seller) =>
            seller._id === pendingSellerId
              ? {
                  ...seller,
                  isBanned: action === "suspend",
                }
              : seller
          )
        );
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Action failed"
      );
    } finally {
      setConfirmOpen(false);
      setPendingSellerId(null);
      setPendingSellerName(null);
      setAction(null);
    }
  }

  if (loading) {
    return (
      <SellersSkeleton />
    );
  }

  if (error && sellers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Failed to load sellers"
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
            Manage Sellers
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Manage seller applications and account status.
          </p>
        </div>

        <div className="rounded-lg border border-border bg-card px-4 py-2">
          <p className="text-sm text-muted-foreground">
            Total Sellers:{" "}
            <span className="font-semibold text-foreground">
              {sellers.length}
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

      {/* Sellers Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-sm">

            {/* Table Header */}
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Seller
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Email
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Business
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Status
                </th>

                <th className="px-5 py-4 text-right font-semibold text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-border">
              {sellers.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-12 text-center text-muted-foreground"
                  >
                    No sellers found.
                  </td>
                </tr>
              ) : (
                sellers.map((seller) => (
                  <tr
                    key={seller._id}
                    className="transition-colors hover:bg-muted/50"
                  >
                    {/* Seller Profile */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-muted text-sm font-semibold text-foreground">
                          {seller.name?.charAt(0).toUpperCase() || "S"}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-foreground">
                            {seller.name}
                          </p>

                          <p className="truncate text-xs text-muted-foreground">
                            {seller.businessName || "Individual Seller"}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="px-5 py-4">
                      <span className="text-sm text-muted-foreground">
                        {seller.email}
                      </span>
                    </td>

                    {/* Business */}
                    <td className="px-5 py-4">
                      <span className="text-sm text-foreground">
                        {seller.businessName || "-"}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <div className="flex flex-col items-start gap-1">
                        <StatusBadge status={seller.sellerStatus} />

                        {seller.isBanned && (
                          <span className="text-xs text-red-600 dark:text-red-400">
                            Suspended
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4">
                      {renderSellerActions(seller, handleAction)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Confirmation Dialog */}
      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={executeAction}
        title={getDialogTitle(action)}
        description={getDialogDescription(
          action,
          pendingSellerName
        )}
        confirmVariant={action === "reject" ? "danger" : "default"}
      />
    </div>
  );
}

function getDialogTitle(action: SellerAction | null): string {
  if (action === "approve") return "Approve Seller Application";
  if (action === "reject") return "Reject Seller Application";
  if (action === "suspend") return "Suspend Seller";
  return "Reinstate Seller";
}

function getDialogDescription(
  action: SellerAction | null,
  sellerName: string | null
): string {
  if (action === "approve") {
    return `Are you sure you want to approve ${sellerName} as a seller?`;
  }

  if (action === "reject") {
    return `Are you sure you want to reject ${sellerName}'s seller application?`;
  }

  if (action === "suspend") {
    return `Are you sure you want to suspend ${sellerName}?`;
  }

  return `Are you sure you want to reinstate ${sellerName}?`;
}
