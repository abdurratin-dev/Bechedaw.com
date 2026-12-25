
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import {
  getSellerData,
  deleteSellerData,
} from "@/lib/actions/api/seller/api";

import { StatusBadge } from "@/components/ui/status-badge";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";

import {
  Package,
  Plus,
  Eye,
  Edit,
  Trash2,
} from "lucide-react";
import SellerListingsSkeleton from "@/components/skeleton/seller-dashboard/listing";

export interface ListingRow {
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

type ListingAction = "edit" | "delete";

export default function ListingsPage() {
  const [listings, setListings] = useState<ListingRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [confirmOpen, setConfirmOpen] = useState(false);

  const [pendingListing, setPendingListing] = useState<{
    _id: string;
    title: string;
  } | null>(null);

  const [action, setAction] = useState<ListingAction | null>(null);

  const router = useRouter();

  useEffect(() => {
    fetchListings();
  }, []);

  async function fetchListings() {
    try {
      const response: any = await getSellerData("/seller/listings");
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
      _id: listingId,
      title: listingTitle,
    });

    setAction(act);
    setConfirmOpen(true);
  }

  async function executeAction() {
    if (!pendingListing || !action) return;

    try {
      if (action === "edit") {
        router.push(
          `/dashboard/seller/listings/edit/${pendingListing._id}`
        );
      } else if (action === "delete") {
        await deleteSellerData(
          `/seller/listings/${pendingListing._id}`
        );

        setListings((prev) =>
          prev.filter(
            (listing) => listing._id !== pendingListing._id
          )
        );
      }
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
      <SellerListingsSkeleton />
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

  const totalListings = listings.length;
  const activeListings = listings.filter(
    (listing) => listing.status === "approved"
  ).length;

  const pendingListings = listings.filter(
    (listing) => listing.status === "pending"
  ).length;

  return (
    <div className="flex flex-col gap-6">

      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Package className="h-5 w-5" />
            </div>

            <h1 className="text-xl font-bold text-foreground">
              My Listings
            </h1>
          </div>

          <p className="mt-2 text-sm text-muted-foreground">
            Manage, edit and monitor all your product listings.
          </p>
        </div>

        <Button
          onClick={() =>
            router.push("/dashboard/seller/listings/create")
          }
          className="gap-2"
        >
          <Plus className="h-4 w-4" />
          Create Listing
        </Button>
      </div>

      {/* Error Message */}
      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400"
        >
          {error}
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <p className="text-sm text-muted-foreground">
            Total Listings
          </p>
          <h3 className="mt-2 text-2xl font-bold text-foreground">
            {totalListings}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            All your listings
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <p className="text-sm text-muted-foreground">
            Active Listings
          </p>
          <h3 className="mt-2 text-2xl font-bold text-foreground">
            {activeListings}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Approved listings
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <p className="text-sm text-muted-foreground">
            Pending Listings
          </p>
          <h3 className="mt-2 text-2xl font-bold text-foreground">
            {pendingListings}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Waiting for approval
          </p>
        </div>
      </div>

      {/* Listings Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">

        {/* Table Header */}
        <div className="flex flex-col gap-3 border-b border-border px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Package className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground">
                All Listings
              </h3>

              <p className="mt-1 text-xs text-muted-foreground">
                View and manage your products.
              </p>
            </div>
          </div>

          <span className="w-fit rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground">
            {totalListings} Listings
          </span>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1150px] text-sm">

            {/* Table Head */}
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
                    className="px-5 py-14 text-center"
                  >
                    <div className="flex flex-col items-center gap-3">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
                        <Package className="h-7 w-7" />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          No listings found
                        </p>

                        <p className="mt-1 text-xs text-muted-foreground">
                          Create your first listing to get started.
                        </p>
                      </div>

                      <Button
                        size="sm"
                        className="mt-2 gap-2"
                        onClick={() =>
                          router.push("/dashboard/seller/listings/create")
                        }
                      >
                        <Plus className="h-4 w-4" />
                        Create Listing
                      </Button>
                    </div>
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
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-muted text-xs font-semibold text-muted-foreground">
                        IMG
                      </div>
                    </td>

                    {/* Title */}
                    <td className="max-w-[220px] px-5 py-4">
                      <p className="truncate font-semibold text-foreground">
                        {listing.title}
                      </p>

                      <p className="mt-1 text-xs text-muted-foreground">
                        ID: {listing._id.slice(-8)}
                      </p>
                    </td>

                    {/* Category */}
                    <td className="px-5 py-4">
                      <span className="text-muted-foreground">
                        {listing.categoryName || "-"}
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
                          <span className="text-xs font-medium text-primary">
                            Featured
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Views */}
                    <td className="px-5 py-4 text-right">
                      <span className="inline-flex items-center justify-end gap-1 text-muted-foreground">
                        <Eye className="h-3.5 w-3.5" />
                        {Number(listing.views || 0).toLocaleString()}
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
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="gap-1.5 border-border"
                          onClick={() =>
                            handleAction(
                              listing._id,
                              listing.title,
                              "edit"
                            )
                          }
                        >
                          <Edit className="h-3.5 w-3.5" />
                          Edit
                        </Button>

                        <Button
                          size="sm"
                          variant="outline"
                          className="gap-1.5 border-border text-destructive hover:bg-destructive/10 hover:text-destructive"
                          onClick={() =>
                            handleAction(
                              listing._id,
                              listing.title,
                              "delete"
                            )
                          }
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </Button>
                      </div>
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
            Showing {listings.length} listings
          </p>

          <p className="text-xs font-medium text-foreground">
            {activeListings} Active
          </p>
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
          pendingListing?.title || ""
        )}
        confirmLabel={getDialogLabel(action)}
        confirmVariant={action === "delete" ? "danger" : "default"}
      />
    </div>
  );
}

function getDialogTitle(action: ListingAction | null): string {
  if (action === "edit") return "Edit Listing";
  return "Delete Listing";
}

function getDialogDescription(
  action: ListingAction | null,
  title: string
): string {
  if (action === "edit") {
    return `Do you want to edit "${title}"?`;
  }

  return `Are you sure you want to delete "${title}"? This action cannot be undone.`;
}

function getDialogLabel(action: ListingAction | null): string {
  if (action === "edit") return "Continue";
  return "Delete";
}
