"use client";

import { useState, useEffect } from "react";
import { StatusBadge } from "@/components/ui/status-badge";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { getAdminData } from "@/lib/actions/api/admin/api";

interface ListingRow {
  id: string;
  title: string;
  sellerId: string;
  sellerName: string;
  categoryId: string;
  categoryName: string;
  price: number;
  condition: string;
  status: string;
  isFeatured: boolean;
  createdAt: string;
}

export default function ListingsPage() {
  const [listings, setListings] = useState<ListingRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingListing, setPendingListing] = useState<{ id: string; title: string } | null>(null);
  const [action, setAction] = useState<"approve" | "reject" | "feature" | "unfeature" | null>(null);

  useEffect(() => {
    fetchListings();
  }, []);

  async function fetchListings() {
    try {
      const response = await getAdminData("/listings");
      setListings(response.data.listings);
    } catch (err: any) {
      setError(err.message || "Failed to load listings");
    } finally {
      setLoading(false);
    }
  }

  async function handleAction(listingId: string, listingTitle: string, act: "approve" | "reject" | "feature" | "unfeature") {
    setPendingListing({ id: listingId, title: listingTitle });
    setAction(act);
    setConfirmOpen(true);
  }

  async function executeAction() {
    if (!pendingListing) return;
    try {
      if (action === "approve" || action === "reject") {
        await api.patch(`/admin/listings/${pendingListing.id}/moderation`, { decision: action });
        setListings(listings.map(l => l.id === pendingListing.id ? { ...l, status: action === "approve" ? "approved" : "rejected" } : l));
      } else if (action === "feature" || action === "unfeature") {
        await api.patch(`/admin/listings/${pendingListing.id}/feature`, { isFeatured: action === "feature" });
        setListings(listings.map(l => l.id === pendingListing.id ? { ...l, isFeatured: action === "feature" } : l));
      }
    } catch (err: any) {
      setError(err.message || "Action failed");
    } finally {
      setConfirmOpen(false);
      setPendingListing(null);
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
        <EmptyState title="Failed to load listings" description={error || "An error occurred."} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-xl font-bold text-gray-900">Manage Listings</h2>
        <div className="relative w-full md:w-64">
          <input
            type="text"
            placeholder="Search title..."
            className="w-full h-9 pl-10 pr-4 rounded-full border border-gray-200 bg-gray-50 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Image</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Title</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Seller</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Category</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 text-right">Price</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Condition</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Created</th>
              <th className="px-4 py-3 text-right text-sm font-medium text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {listings.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-4 py-8 text-center text-gray-500">
                  No listings found.
                </td>
              </tr>
            ) : (
              listings.map((listing) => (
                <tr key={listing.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="h-12 w-12 rounded-md bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-500">
                      IMG
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{listing.title}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{listing.sellerName}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{listing.categoryName}</td>
                  <td className="px-4 py-3 text-sm text-right font-medium text-gray-900">${listing.price}</td>
                  <td className="px-4 py-3 text-sm">
                    <StatusBadge status={listing.condition} />
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <StatusBadge status={listing.status} />
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {new Date(listing.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center gap-2">
                      {listing.status === "pending" && (
                        <>
                          <Button size="sm" onClick={() => handleAction(listing.id, listing.title, "approve")}>
                            Approve
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleAction(listing.id, listing.title, "reject")}>
                            Reject
                          </Button>
                        </>
                      )}
                      {listing.isFeatured ? (
                        <Button size="sm" variant="outline" onClick={() => handleAction(listing.id, listing.title, "unfeature")}>
                          Unfeature
                        </Button>
                      ) : (
                        <Button size="sm" onClick={() => handleAction(listing.id, listing.title, "feature")}>
                          Feature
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

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={executeAction}
      >
        {action === "approve"
          ? "Approve Listing"
          : action === "reject"
            ? "Reject Listing"
            : action === "feature"
              ? "Feature Listing"
              : "Unfeature Listing"}
        <p className="text-sm text-gray-600">
          {action === "approve"
            ? `Are you sure you want to approve "${pendingListing?.title}"?`
            : action === "reject"
              ? `Are you sure you want to reject "${pendingListing?.title}"?`
              : action === "feature"
                ? `Are you sure you want to feature "${pendingListing?.title}"?`
                : `Are you sure you want to unfeature "${pendingListing?.title}"?`}
        </p>
      </ConfirmDialog>
    </div>
  );
}
