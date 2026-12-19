"use client";

import { useState, useEffect } from "react";
import { getAdminData, postAdminData, patchAdminData, deleteAdminData } from "@/lib/actions/api/admin/api";
import { StatusBadge } from "@/components/ui/status-badge";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";

interface SellerRow {
  _id: string;
  name: string;
  email: string;
  businessName?: string;
  sellerStatus: string;
  isBanned: boolean;
  createdAt: string;
}

function renderSellerActions(
  seller: SellerRow,
  handleAction: (id: string, name: string, act: "approve" | "reject" | "suspend" | "reinstate") => void
): React.ReactNode {
  return (
    <div className="flex items-center gap-2">
      {seller.sellerStatus === "pending" ? (
        <div>
          <Button size="sm" onClick={() => handleAction(seller._id, seller.name, "approve")}>
            Approve
          </Button>
          <Button size="sm" variant="outline" onClick={() => handleAction(seller._id, seller.name, "reject")}>
            Reject
          </Button>
        </div>
      ) : null}
      {seller.sellerStatus === "approved" && !seller.isBanned ? (
        <Button size="sm" variant="outline" onClick={() => handleAction(seller._id, seller.name, "suspend")}>
          Suspend
        </Button>
      ) : null}
      {seller.sellerStatus === "approved" && seller.isBanned ? (
        <Button size="sm" variant="outline" onClick={() => handleAction(seller._id, seller.name, "reinstate")}>
          Reinstate
        </Button>
      ) : null}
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
  const [action, setAction] = useState<"approve" | "reject" | "suspend" | "reinstate" | null>(null);

  useEffect(() => {
    fetchSellers();
  }, []);

  async function fetchSellers() {
    try {
      const response: any = await getAdminData("/sellers");
      setSellers(response.data);
    } catch (err: any) {
      setError(err.message || "Failed to load sellers");
    } finally {
      setLoading(false);
    }
  }

  async function handleAction(sellerId: string, sellerName: string, act: "approve" | "reject" | "suspend" | "reinstate") {
    console.log(sellerId);
    setPendingSellerId(sellerId);
    setPendingSellerName(sellerName);
    setAction(act);
    setConfirmOpen(true);
  }

  async function executeAction() {
    if (!pendingSellerId) return;
    try {
      if (action === "approve") {
        const res = await patchAdminData(`/sellers/seller-applications/${pendingSellerId}/approve`, {});
        console.log(res);
        setSellers((sellers) =>
          sellers.map((s) => (s._id === pendingSellerId ? { ...s, sellerStatus: "approved" } : s))
        );
      } else if (action === "reject") {
        await patchAdminData(`/sellers/seller-applications/${pendingSellerId}/reject`, {});
        setSellers((sellers) => sellers.filter((s) => s._id !== pendingSellerId));
      } else if (action === "suspend" || action === "reinstate") {
        const suspend = await patchAdminData(`/sellers/${pendingSellerId}/suspend`, { action });
        console.log(suspend);
        setSellers((sellers) =>
          sellers.map((s) => (s._id === pendingSellerId ? { ...s, isBanned: action === "suspend" } : s))
        );
      }
    } catch (err: any) {
      setError(err.message || "Action failed");
    } finally {
      setConfirmOpen(false);
      setPendingSellerId(null);
      setPendingSellerName(null);
      setAction(null);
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
        <EmptyState title="Failed to load sellers" description={error || "An error occurred."} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-xl font-bold text-gray-900">Manage Sellers</h2>
        <div className="relative w-full md:w-64">
          <input
            type="text"
            placeholder="Search name, email, or business..."
            className="w-full h-9 pl-10 pr-4 rounded-full border border-gray-200 bg-gray-50 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Seller</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Email</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Business</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Status</th>
              <th className="px-4 py-3 text-right text-sm font-medium text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {sellers.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                  No sellers found.
                </td>
              </tr>
            ) : (
              sellers.map((seller) => (
                <tr key={seller._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium">
                        {seller.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{seller.name}</p>
                        <p className="text-xs text-gray-500">{seller.businessName || "-"}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{seller.email}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{seller.businessName || "-"}</td>
                  <td className="px-4 py-3 text-sm"><StatusBadge status={seller.sellerStatus} /></td>
                  <td className="px-4 py-3 text-right">{renderSellerActions(seller, handleAction)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={executeAction}
        title={getDialogTitle(action)}
        description={getDialogDescription(action, pendingSellerName)}
        confirmVariant={action === "reject" ? "danger" : "default"}
      />
    </div>
  );
}

function getDialogTitle(action: string | null): string {
  if (action === "approve") return "Approve Seller Application";
  if (action === "reject") return "Reject Seller Application";
  if (action === "suspend") return "Suspend Seller";
  return "Reinstate Seller";
}

function getDialogDescription(action: string | null, sellerName: string | null): string {
  if (action === "approve") return `Are you sure you want to approve ${sellerName} as a seller?`;
  if (action === "reject") return `Are you sure you want to reject ${sellerName}'s seller application?`;
  if (action === "suspend") return `Are you sure you want to suspend ${sellerName}?`;
  return `Are you sure you want to reinstate ${sellerName}?`;
}