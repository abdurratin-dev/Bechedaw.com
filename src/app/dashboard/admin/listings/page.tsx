"use client";

import { useState, useEffect } from "react";
import {
  getAdminData,
  postAdminData,
  patchAdminData,
  deleteAdminData,
} from "@/lib/actions/api/admin/api";
import { StatusBadge } from "@/components/ui/status-badge";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";

interface ListingRow {
  _id: string;
  title: string;
  sellerId: string;
  categoryId: string;
  categoryName: string;
  price: number;
  condition: string;
  status: string;
  isFeatured: boolean;
  views: number;
  createdAt: string;
}

function renderActions(
  listing: ListingRow,
  handleAction: (
    id: string,
    title: string,
    act: "approve" | "reject" | "feature" | "unfeature",
  ) => void,
): React.ReactNode {
  return (
    <div className="flex items-center gap-2">
      {listing.status === "pending" ? (
        <div>
          <Button
            size="sm"
            onClick={() => handleAction(listing._id, listing.title, "approve")}
          >
            Approve
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleAction(listing._id, listing.title, "reject")}
          >
            Reject
          </Button>
        </div>
      ) : null}
      {listing.isFeatured ? (
        <Button
          size="sm"
          variant="outline"
          onClick={() => handleAction(listing._id, listing.title, "unfeature")}
        >
          Unfeature
        </Button>
      ) : (
        <Button
          size="sm"
          onClick={() => handleAction(listing._id, listing.title, "feature")}
        >
          Feature
        </Button>
      )}
    </div>
  );
}

export default function ListingsPage() {
  const [listings, setListings] = useState<ListingRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingListing, setPendingListing] = useState<{
    id: string;
    title: string;
  } | null>(null);
  const [action, setAction] = useState<
    "approve" | "reject" | "feature" | "unfeature" | null
  >(null);

  useEffect(() => {
    fetchListings();
  }, []);

  async function fetchListings() {
    try {
      const response: any = await getAdminData("/listings/v1/admin");
      console.log(response);
      setListings(response.data);
    } catch (err: any) {
      setError(err.message || "Failed to load listings");
    } finally {
      setLoading(false);
    }
  }

  async function handleAction(
    listingId: string,
    listingTitle: string,
    act: "approve" | "reject" | "feature" | "unfeature",
  ) {
    setPendingListing({ id: listingId, title: listingTitle });
    setAction(act);
    setConfirmOpen(true);
  }

  async function executeAction() {
    if (!pendingListing) return;
    try {
      if (action === "approve") {
        await patchAdminData(`/listings/${pendingListing.id}/moderation`, {
          decision: "approve",
        });
      } else if (action === "reject") {
        await patchAdminData(`/listings/${pendingListing.id}/moderation`, {
          decision: "reject",
        });
      } else if (action === "feature") {
        await patchAdminData(`/listings/${pendingListing.id}/feature`, {
          isFeatured: true,
        });
      } else if (action === "unfeature") {
        await patchAdminData(`/listings/${pendingListing.id}/feature`, {
          isFeatured: false,
        });
      }
      if (action !== "feature" && action !== "unfeature") {
        setListings((listings) =>
          listings.map((l) =>
            l._id === pendingListing.id
              ? { ...l, status: action === "approve" ? "approved" : "rejected" }
              : l,
          ),
        );
      }

      if (action === "feature" || action === "unfeature") {
        setListings((listings) =>
          listings.map((l) =>
            l._id === pendingListing.id
              ? { ...l, isFeatured: action === "feature" ? true : false }
              : l,
          ),
        );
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
        <EmptyState
          title="Failed to load listings"
          description={error || "An error occurred."}
        />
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
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">
                Image
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">
                Title
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">
                Category
              </th>
              <th className="px-4 py-3 text-right text-sm font-medium text-gray-900">
                Price
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">
                Condition
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">
                Status
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">
                Views
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">
                Created
              </th>
              <th className="px-4 py-3 text-right text-sm font-medium text-gray-500">
                Actions
              </th>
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
                <tr key={listing._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="h-12 w-12 rounded-md bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-500">
                      IMG
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">
                    {listing.title}
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">
                    {listing.categoryId}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {listing.categoryName}
                  </td>
                  <td className="px-4 py-3 text-sm text-left font-medium text-gray-900">
                    ${listing.price}
                  </td>
                  <td className="px-4 py-3 text-sm">{listing.condition}</td>
                  <td className="px-4 py-3 text-sm">
                    <StatusBadge status={listing.status} />
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {listing.views}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {new Date(listing.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {renderActions(listing, handleAction)}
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
        title={getConfirmDialogTitle(action)}
        description={getConfirmDialogDescription(action)}
        confirmLabel={getConfirmLabel(action)}
        confirmVariant={action === "reject" ? "danger" : "default"}
      />
    </div>
  );
}

function getConfirmDialogTitle(action: string | null): string {
  if (action === "approve") return "Approve Listing";
  if (action === "reject") return "Reject Listing";
  if (action === "feature") return "Feature Listing";
  return "Unfeature Listing";
}

function getConfirmDialogDescription(action: string | null): string {
  if (action === "approve")
    return "Are you sure you want to approve this listing?";
  if (action === "reject")
    return "Are you sure you want to reject this listing?";
  if (action === "feature")
    return "Are you sure you want to feature this listing?";
  return "Are you sure you want to unfeature this listing?";
}

function getConfirmLabel(action: string | null): string {
  if (action === "approve") return "Approve";
  if (action === "reject") return "Reject";
  if (action === "feature") return "Feature";
  return "Unfeature";
}
