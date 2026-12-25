
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  Eye,
  CalendarDays,
  Star,
  ShieldCheck,
  ShoppingBag,
  Heart,
  Package,
  Store,
  ChevronRight,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { StatusBadge } from "@/components/ui/status-badge";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { WishlistButton } from "@/components/ui/wishlist-button";
import { getPublicData } from "@/lib/actions/api/public";
import ProductDetailsSkeleton from "@/components/skeleton/browseDetails";

interface Review {
  _id: string;
  listingId: string;
  orderId: string;
  reviewerId: string;
  sellerId: string;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

interface Seller {
  _id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  createdAt: string;
  businessName: string;
  [key: string]: unknown;
}

interface Listing {
  _id: string;
  title: string;
  description: string;
  categoryId: string;
  condition: string;
  images: string[];
  price: number;
  location: string;
  isDeleted: boolean;
  isFeatured: boolean;
  sold: number;
  status: string;
  views: number;
  sellerId: string;
  sellerObjectId: string;
  seller: Seller;
  reviews: Review[];
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export default function ListingDetailPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const listingId = params.id;

  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState(0);

  const session = authClient.useSession();
  const userData = session.data?.user;

  useEffect(() => {
    if (!listingId) return;

    let cancelled = false;

    const fetchListing = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await getPublicData(`/listings/${listingId}`);

        if (!cancelled) {
          setListing(response?.data ?? null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load listing",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchListing();

    return () => {
      cancelled = true;
    };
  }, [listingId]);

  if (loading) {
    return <ProductDetailsSkeleton />;
  }

  if (error || !listing) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
        <EmptyState
          title={error ? "Listing Not Found" : "Listing Not Available"}
          description={
            error || "This listing is no longer available."
          }
        />
        <Button
          variant="outline"
          className="mt-5"
          onClick={() => router.push("/browse")}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Browse
        </Button>
      </div>
    );
  }

  const reviewsList = listing.reviews ?? [];

  const totalRating = reviewsList.reduce(
    (acc, review) => acc + review.rating,
    0,
  );

  const averageRating =
    reviewsList.length > 0
      ? (totalRating / reviewsList.length).toFixed(1)
      : "0.0";

  const images = listing.images?.length
    ? listing.images
    : ["/placeholder.svg"];

  const sellerName = listing.seller?.name || "Unknown Seller";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">

        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/browse" className="hover:text-primary transition">
              Browse
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground font-medium truncate max-w-[180px]">
              {listing.title}
            </span>
          </div>

          <Button
            variant="outline"
            onClick={() => router.push("/browse")}
            className="rounded-full"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Browse
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

          {/* Image Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
              <div className="aspect-[4/3] sm:aspect-square">
                <img
                  src={images[activeImage] || "/placeholder.svg"}
                  alt={listing.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Featured Badge */}
              <div className="absolute top-4 left-4 flex gap-2">
                {listing.isFeatured && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#117A66] px-3 py-1.5 text-xs font-semibold text-white shadow-lg">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    Featured Listing
                  </span>
                )}
              </div>

              <div className="absolute top-4 right-4">
                <StatusBadge status={listing.status} />
              </div>
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {images.slice(0, 5).map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    className={`overflow-hidden rounded-xl border-2 transition ${
                      activeImage === index
                        ? "border-[#117A66] ring-2 ring-[#117A66]/20"
                        : "border-border hover:border-muted-foreground/50"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`Product image ${index + 1}`}
                      className="w-full aspect-square object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Description */}
            <div className="hidden lg:block rounded-2xl border border-border bg-card p-6">
              <h2 className="text-lg font-bold mb-4">
                Product Description
              </h2>
              <p className="text-sm leading-7 text-muted-foreground whitespace-pre-line">
                {listing.description}
              </p>
            </div>
          </div>

          {/* Product Information */}
          <div className="lg:col-span-5 space-y-6">

            {/* Product Heading */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#117A66]">
                  {listing.categoryId || "General"}
                </span>
                <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                <span className="text-xs text-muted-foreground capitalize">
                  {listing.condition}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold leading-tight tracking-tight">
                {listing.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="font-semibold text-foreground">
                    {averageRating}
                  </span>
                  <span>({reviewsList.length} reviews)</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <Eye className="w-4 h-4" />
                  {listing.views} views
                </div>
              </div>
            </div>

            {/* Price */}
            <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Current Price
              </p>

              <div className="flex items-end gap-2 mt-2">
                <h2 className="text-3xl sm:text-4xl font-bold text-[#117A66]">
                  ${listing.price.toLocaleString("en-US")}
                </h2>
                <span className="text-sm text-muted-foreground mb-1">
                  / Negotiable
                </span>
              </div>

              <div className="flex items-center gap-2 mt-4 text-xs text-muted-foreground">
                <ShieldCheck className="w-4 h-4 text-[#117A66]" />
                Secure ordering through our marketplace
              </div>
            </div>

            {/* Seller Information */}
            <div className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold">Seller Information</h2>
                <Store className="w-5 h-5 text-muted-foreground" />
              </div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#117A66]/10 text-[#117A66] flex items-center justify-center text-lg font-bold">
                  {sellerName.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-semibold truncate">
                    {sellerName}
                  </p>
                  {listing.seller?.businessName && (
                    <p className="text-xs text-muted-foreground truncate mt-0.5">
                      {listing.seller.businessName}
                    </p>
                  )}
                  <div className="flex items-center gap-1 mt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#117A66]" />
                    <span className="text-xs text-muted-foreground">
                      Marketplace Seller
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t border-border">
                <div>
                  <p className="text-xs text-muted-foreground">
                    Total Reviews
                  </p>
                  <p className="font-semibold mt-1">
                    {reviewsList.length}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">
                    Average Rating
                  </p>
                  <p className="font-semibold mt-1 flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    {averageRating}/5
                  </p>
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className="rounded-2xl border border-border bg-card p-5">
              <h2 className="font-bold mb-4">Product Information</h2>

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Package className="w-4 h-4" />
                    Condition
                  </span>
                  <span className="text-sm font-medium capitalize">
                    {listing.condition}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    Location
                  </span>
                  <span className="text-sm font-medium text-right">
                    {listing.location}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <ShoppingBag className="w-4 h-4" />
                    Sold
                  </span>
                  <span className="text-sm font-medium">
                    {listing.sold}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CalendarDays className="w-4 h-4" />
                    Listed On
                  </span>
                  <span className="text-sm font-medium">
                    {new Date(listing.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Order Actions */}
            <div className="rounded-2xl border border-border bg-card p-5 space-y-4">
              {userData ? (
                <>
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <Link href={`/order/create/${listing._id}`}>
                        <Button className="w-full h-12 rounded-xl bg-[#117A66] hover:bg-[#0E5B4C] text-white">
                          <ShoppingBag className="w-4 h-4 mr-2" />
                          Order Now
                        </Button>
                      </Link>
                    </div>

                    <WishlistButton listingId={listing._id} />
                  </div>

                  <p className="text-xs text-center text-muted-foreground">
                    Review the product details before placing your order.
                  </p>
                </>
              ) : (
                <>
                  <Link href="/sign-in" className="block">
                    <Button className="w-full h-12 rounded-xl bg-[#117A66] hover:bg-[#0E5B4C] text-white">
                      Sign In to Order
                    </Button>
                  </Link>

                  <p className="text-xs text-center text-muted-foreground">
                    Please sign in to order this product.
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Mobile Description */}
          <div className="lg:hidden rounded-2xl border border-border bg-card p-5">
            <h2 className="text-lg font-bold mb-3">
              Product Description
            </h2>
            <p className="text-sm leading-7 text-muted-foreground whitespace-pre-line">
              {listing.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
