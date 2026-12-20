"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getUserData } from "@/lib/actions/api/user/api";
import { authClient } from "@/lib/auth-client";
import { StatusBadge } from "@/components/ui/status-badge";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface Listing {
  _id: string;
  title: string;
  description: string;
  price: number;
  condition: string;
  location: string;
  images: string[];
  status: string;
  views: number;
  isFeatured: boolean;
  categoryId: { _id: string; name: string };
  sellerId: {
    _id: string;
    name: string;
    email?: string;
    businessName?: string;
  };
  createdAt: string;
}

export default function ListingDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const router = useRouter();
  const [listingId, setListingId] = useState("");
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const session = authClient.useSession();
  const userData = session.data?.user;

  useEffect(() => {
    const getId = async () => {
      const { id } = await params;
      setListingId(id);
    };
    getId();

    fetchListing();
  }, [params, listingId]);

  async function fetchListing() {
    try {
      const response: any = await getUserData(`/listings/${listingId}`);
      console.log(response);
      setListing(response.data);
    } catch (err: any) {
      setError(err.message || "Failed to load listing");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Listing Not Found"
          description={error || "An error occurred while loading the listing."}
        />
        <Button variant="outline" onClick={() => router.push("/browse")}>
          Back to Browse
        </Button>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Listing Not Available"
          description="This listing is no longer available."
        />
        <Button variant="outline" onClick={() => router.push("/browse")}>
          Back to Browse
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-6">
          <Button variant="outline" onClick={() => router.push("/browse")}>
            ← Back to Browse
          </Button>
          <div className="flex items-center gap-2">
            <Badge className="px-2 py-1 rounded text-xs font-medium">
              {listing.isFeatured ? "Featured" : "Standard"}
            </Badge>
            <StatusBadge status={listing?.status} />
          </div>
        </div>

        {/* Image Gallery + Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Images */}
          <div className="space-y-4">
            <div className="relative aspect-square w-full rounded-xl bg-gray-100 overflow-hidden">
              <img
                src={listing?.images?.[0] || "/placeholder.svg"}
                alt={listing?.title}
                className="w-full h-full object-cover"
              />
            </div>
            {listing.images?.length > 1 && (
              <div className="grid grid-cols-3 gap-2">
                {listing.images.slice(0, 6).map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`Image ${i + 1}`}
                    className="w-full h-24 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">
              {listing.title}
            </h1>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium">
                  {listing.sellerId?.name?.charAt(0) || "U"}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {listing.sellerId?.name}
                  </p>
                  {listing.sellerId?.businessName && (
                    <p className="text-xs text-gray-500">
                      {listing.sellerId?.businessName}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white border border-gray-200">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  ${listing.price}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-gray-200">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Condition
                </p>
                <p className="text-sm text-gray-900">
                  {listing.condition?.charAt(0).toUpperCase() +
                    listing.condition?.slice(1)}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-gray-200">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </p>
                <p className="text-sm text-gray-900">{listing.location}</p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-gray-200">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </p>
                <p className="text-sm text-gray-900">
                  {listing.categoryId?.name || "General"}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white border border-gray-200">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
                Description
              </p>
              <p className="text-gray-700 line-clamp-4">
                {listing.description}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <span className="text-xs font-medium text-gray-500">
                Views: {listing.views}
              </span>
              <span className="text-xs font-medium text-gray-500">
                Created: {new Date(listing.createdAt).toLocaleDateString()}
              </span>
            </div>
            <div>
              <button
                className="bg-[#1A7A6D] text-white hover:bg-[#146B5F] px-4 py-2 rounded-full text-sm font-medium transition-colors"
                onClick={() => {
                  if (!userData) {
                    router.push("/sign-in");
                    return;
                  }
                  router.push(`/order/create/${listing._id}`);
                }}
              >
                Order now
              </button>
            </div>
          </div>
        </div>

        {/* Related Listings Section (placeholder) */}
        <div className="mt-12">
          <h2 className="text-lg font-bold text-gray-900 mb-6">
            Related Listings
          </h2>
          <EmptyState
            title="No related listings"
            description="Browse more items to find similar products."
          />
        </div>
      </div>
    </div>
  );
}

// Simple Badge component inline
function Badge({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${className}`}
    >
      {children}
    </span>
  );
}
