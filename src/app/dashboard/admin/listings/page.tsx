
"use client";

import { useState, useEffect } from "react";
import {
  getAdminData,
  patchAdminData,
} from "@/lib/actions/api/admin/api";
import { StatusBadge } from "@/components/ui/status-badge";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import ListingsSkeleton from "@/components/skeleton/admin-dashboard/listig";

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

type ListingAction = "approve" | "reject" | "feature" | "unfeature";

function renderActions(
  listing: ListingRow,
  handleAction: (
    id: string,
    title: string,
    act: ListingAction
  ) => void
) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      {listing.status === "pending" && (
        <>
          <Button
            size="sm"
            onClick={() =>
              handleAction(listing._id, listing.title, "approve")
            }
          >
            Approve
          </Button>

          <Button
            size="sm"
            variant="outline"
            className="border-border"
            onClick={() =>
              handleAction(listing._id, listing.title, "reject")
            }
          >
            Reject
          </Button>
        </>
      )}

      {listing.isFeatured ? (
        <Button
          size="sm"
          variant="outline"
          className="border-border"
          onClick={() =>
            handleAction(listing._id, listing.title, "unfeature")
          }
        >
          Unfeature
        </Button>
      ) : (
        <Button
          size="sm"
          onClick={() =>
            handleAction(listing._id, listing.title, "feature")
          }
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

  const [action, setAction] = useState<ListingAction | null>(null);

  useEffect(() => {
    fetchListings();
  }, []);

  async function fetchListings() {
    try {
      const response = await getAdminData("/listings/v1/admin");
      setListings(response.data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load listings"
      );
    } finally {
      setLoading(false);
    }
  }

  function handleAction(
    listingId: string,
    listingTitle: string,
    act: ListingAction
  ) {
    setPendingListing({
      id: listingId,
      title: listingTitle,
    });

    setAction(act);
    setConfirmOpen(true);
  }

  async function executeAction() {
    if (!pendingListing || !action) return;

    try {
      if (action === "approve") {
        await patchAdminData(
          `/listings/${pendingListing.id}/moderation`,
          { decision: "approve" }
        );
      } else if (action === "reject") {
        await patchAdminData(
          `/listings/${pendingListing.id}/moderation`,
          { decision: "reject" }
        );
      } else if (action === "feature") {
        await patchAdminData(
          `/listings/${pendingListing.id}/feature`,
          { isFeatured: true }
        );
      } else if (action === "unfeature") {
        await patchAdminData(
          `/listings/${pendingListing.id}/feature`,
          { isFeatured: false }
        );
      }

      setListings((prev) =>
        prev.map((listing) => {
          if (listing._id !== pendingListing.id) return listing;

          if (action === "approve") {
            return { ...listing, status: "approved" };
          }

          if (action === "reject") {
            return { ...listing, status: "rejected" };
          }

          if (action === "feature") {
            return { ...listing, isFeatured: true };
          }

          return { ...listing, isFeatured: false };
        })
      );

    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Action failed"
      );
    } finally {
      setConfirmOpen(false);
      setPendingListing(null);
      setAction(null);
    }
  }

  if (loading) {
    return (
      <ListingsSkeleton />
    );
  }

  if (error && listings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Failed to load listings"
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
            Manage Listings
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Manage, review and feature product listings.
          </p>
        </div>

        <div className="rounded-lg border border-border bg-card px-4 py-2">
          <p className="text-sm text-muted-foreground">
            Total Listings:{" "}
            <span className="font-semibold text-foreground">
              {listings.length}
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

      {/* Listings Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-sm">

            {/* Table Header */}
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Image
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Title
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Category
                </th>

                <th className="px-5 py-4 text-right font-semibold text-muted-foreground">
                  Price
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Condition
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Status
                </th>

                <th className="px-5 py-4 text-right font-semibold text-muted-foreground">
                  Views
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Created
                </th>

                <th className="px-5 py-4 text-right font-semibold text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-border">
              {listings.length === 0 ? (
                <tr>
                  <td
                    colSpan={9}
                    className="px-4 py-12 text-center text-muted-foreground"
                  >
                    No listings found.
                  </td>
                </tr>
              ) : (
                listings.map((listing) => (
                  <tr
                    key={listing._id}
                    className="transition-colors hover:bg-muted/50"
                  >
                    {/* Image */}
                    <td className="px-5 py-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-muted text-xs font-medium text-muted-foreground">
                        IMG
                      </div>
                    </td>

                    {/* Title */}
                    <td className="max-w-[220px] px-5 py-4">
                      <p className="truncate font-medium text-foreground">
                        {listing.title}
                      </p>

                      <p className="mt-1 text-xs text-muted-foreground">
                        ID: {listing._id.slice(-8)}
                      </p>
                    </td>

                    {/* Category */}
                    <td className="px-5 py-4">
                      <span className="text-sm text-muted-foreground">
                        {listing.categoryName || listing.categoryId || "-"}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="px-5 py-4 text-right">
                      <span className="font-semibold text-foreground">
                        ${Number(listing.price || 0).toLocaleString()}
                      </span>
                    </td>

                    {/* Condition */}
                    <td className="px-5 py-4">
                      <span className="capitalize text-muted-foreground">
                        {listing.condition || "-"}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <div className="flex flex-col items-start gap-1">
                        <StatusBadge status={listing.status} />

                        {listing.isFeatured && (
                          <span className="text-xs font-medium text-[#117A66] dark:text-emerald-400">
                            Featured
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Views */}
                    <td className="px-5 py-4 text-right">
                      <span className="text-muted-foreground">
                        {(listing.views || 0).toLocaleString()}
                      </span>
                    </td>

                    {/* Created */}
                    <td className="whitespace-nowrap px-5 py-4">
                      <span className="text-muted-foreground">
                        {new Date(listing.createdAt).toLocaleDateString()}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4">
                      {renderActions(listing, handleAction)}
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
        title={getConfirmDialogTitle(action)}
        description={getConfirmDialogDescription(action)}
        confirmLabel={getConfirmLabel(action)}
        confirmVariant={action === "reject" ? "danger" : "default"}
      />
    </div>
  );
}

function getConfirmDialogTitle(action: ListingAction | null): string {
  if (action === "approve") return "Approve Listing";
  if (action === "reject") return "Reject Listing";
  if (action === "feature") return "Feature Listing";
  return "Unfeature Listing";
}

function getConfirmDialogDescription(action: ListingAction | null): string {
  if (action === "approve")
    return "Are you sure you want to approve this listing?";

  if (action === "reject")
    return "Are you sure you want to reject this listing?";

  if (action === "feature")
    return "Are you sure you want to feature this listing?";

  return "Are you sure you want to unfeature this listing?";
}

function getConfirmLabel(action: ListingAction | null): string {
  if (action === "approve") return "Approve";
  if (action === "reject") return "Reject";
  if (action === "feature") return "Feature";
  return "Unfeature";
}
