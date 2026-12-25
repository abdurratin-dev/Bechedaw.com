"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, Trash2 } from "lucide-react";
import { getUserData, deleteUserData } from "@/lib/actions/api/user/api";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";

/** Listing-card fields the wishlist renders (public data only). */
interface WishListing {
  _id: string;
  title: string;
  description?: string;
  price?: number;
  condition?: string;
  location?: string;
  images?: string[];
  views?: number;
}

interface WishlistMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

const PAGE_SIZE = 12;
const EMPTY_META: WishlistMeta = {
  page: 1,
  limit: PAGE_SIZE,
  total: 0,
  totalPages: 1,
};

/**
 * My Wishlist (BUY-021, WF-17, EP-WIS-01/03).
 * Lists the caller's saved listings; remove is idempotent server-side.
 */
export default function WishlistPage() {
  const [items, setItems] = useState<WishListing[]>([]);
  const [meta, setMeta] = useState<WishlistMeta>(EMPTY_META);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [removingId, setRemovingId] = useState<string | null>(null);
  // Bumped by "Try again" so the effect below refetches without a page change.
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const response = await getUserData(
          `/wishlist?page=${page}&limit=${PAGE_SIZE}`,
        );
        if (cancelled) return;
        if (!response?.success) {
          setError(response?.message || "Failed to load wishlist");
          return;
        }
        setItems(Array.isArray(response.data) ? response.data : []);
        setMeta(response.meta || EMPTY_META);
        setError(null);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load wishlist",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [page, reloadKey]);

  // Loading/error transitions happen in event handlers, not in the effect.
  const changePage = (nextPage: number) => {
    if (nextPage === page || loading) return;
    setLoading(true);
    setError(null);
    setPage(nextPage);
  };

  const retry = () => {
    setLoading(true);
    setError(null);
    setReloadKey((k) => k + 1);
  };

  const handleRemove = async (listingId: string) => {
    if (removingId) return;
    setRemovingId(listingId);
    try {
      const response = await deleteUserData(`/wishlist/${listingId}`);
      if (!response?.success) {
        setError(response?.message || "Failed to remove from wishlist");
        return;
      }

      // Optimistic local removal (server is idempotent).
      const next = items.filter((item) => item._id !== listingId);
      setItems(next);
      setMeta((prev) => ({ ...prev, total: Math.max(0, prev.total - 1) }));
      // Page emptied mid-pagination → step back one page (effect refetches).
      if (next.length === 0 && page > 1) {
        changePage(page - 1);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to remove from wishlist",
      );
    } finally {
      setRemovingId(null);
    }
  };

  if (loading && items.length === 0 && !error) {
    return (
      <div className="flex flex-col gap-4">
        <div className="h-8 w-1/3 animate-pulse bg-gray-200 rounded" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-72 animate-pulse bg-gray-200 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (error && items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Failed to load wishlist"
          description={error || "An error occurred."}
        />
        <Button variant="outline" onClick={retry}>
          Try again
        </Button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h2 className="text-xl font-bold text-gray-900">My Wishlist</h2>
          <span className="text-sm text-gray-500">0 saved items</span>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
          <EmptyState
            title="Your wishlist is empty"
            description="Save listings you love and find them here later."
            icon={<Heart className="h-7 w-7 text-gray-400" />}
          />
          <div className="flex justify-center pb-8 -mt-10">
            <Link href="/browse">
              <Button>Browse Listings</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-xl font-bold text-gray-900">My Wishlist</h2>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500">
            {meta.total} saved {meta.total === 1 ? "item" : "items"}
          </span>
          <Link href="/browse">
            <Button size="sm" variant="outline">
              Browse more listings
            </Button>
          </Link>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((listing) => (
          <div
            key={listing._id}
            className="group bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col"
          >
            <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
              <img
                src={listing.images?.[0] || "/placeholder.svg"}
                alt={listing.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
            </div>
            <div className="p-4 flex flex-col flex-1">
              <h3 className="text-base font-bold text-gray-900 group-hover:text-[#117A66] truncate">
                {listing.title}
              </h3>
              <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                {listing.description || ""}
              </p>
              <div className="flex items-center gap-4 mb-3">
                <span className="text-lg font-bold text-gray-900">
                  ${listing.price ?? 0}
                </span>
                {listing.condition && (
                  <span className="text-xs font-medium text-gray-500">
                    {listing.condition.charAt(0).toUpperCase() +
                      listing.condition.slice(1)}
                  </span>
                )}
                {listing.location && (
                  <span className="text-xs font-medium text-gray-500">
                    {listing.location}
                  </span>
                )}
              </div>
              <div className="mt-auto flex items-center justify-between pt-2">
                <Link
                  href={`/browse/${listing._id}`}
                  className="text-sm font-medium text-[#117A66] hover:text-[#117A66]/80 hover:underline"
                >
                  View Details
                </Link>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleRemove(listing._id)}
                  disabled={removingId === listing._id}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {removingId === listing._id ? "Removing..." : "Remove"}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {meta.totalPages > 1 && (
        <div className="flex items-center justify-center gap-4">
          <Button
            variant="outline"
            disabled={page <= 1 || loading}
            onClick={() => changePage(page - 1)}
          >
            Previous
          </Button>
          <span className="text-sm text-gray-500">
            Page {meta.page} of {meta.totalPages}
          </span>
          <Button
            variant="outline"
            disabled={page >= meta.totalPages || loading}
            onClick={() => changePage(page + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
