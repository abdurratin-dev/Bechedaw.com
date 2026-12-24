"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getUserData, createUserData } from "@/lib/actions/api/user/api";
import { authClient } from "@/lib/auth-client";
import { StatusBadge } from "@/components/ui/status-badge";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { WishlistButton } from "@/components/ui/wishlist-button";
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

interface Review {
  id: string;
  reviewerName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

interface ReviewFormData {
  rating: number;
  comment: string;
}

export default function ListingDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const router = useRouter();
  const [listingId, setListingId] = useState("");
  const [listing, setListing] = useState<Listing | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewComment, setReviewComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);
  const [hasReviewed, setHasReviewed] = useState(false);

  const session = authClient.useSession();
  const userData = session.data?.user;

  useEffect(() => {
    let cancelled = false;
    const getId = async () => {
      const { id } = await params;
      if (!cancelled) setListingId(id);
    };
    getId();
    (async () => {
      try {
        const response = await getUserData(`/listings/${listingId}`);
        if (!cancelled) setListing(response?.data ?? null);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load listing",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    // fetchReviews();
    return () => {
      cancelled = true;
    };
  }, [params, listingId]);

  // async function fetchReviews() {
  //   try {
  //     const response: any = await getUserData(
  //       `/reviews?listingId=${listingId}`,
  //     );
  //     setReviews(response.data || []);
  //     // Check if current user has already reviewed this listing
  //     if (userData && response.data) {
  //       const userReview = response.data.find(
  //         (r: any) => r.reviewerId === userData.id,
  //       );
  //       setHasReviewed(!!userReview);
  //     }
  //   } catch (err: any) {
  //     console.warn("Failed to load reviews:", err.message);
  //   }
  // }

  // async function handleSubmitReview(e: React.FormEvent) {
  //   e.preventDefault();
  //   if (!userData) {
  //     router.push("/sign-in");
  //     return;
  //   }
  //   if (!reviewRating || reviewRating < 1 || reviewRating > 5) {
  //     setReviewError("Please select a rating");
  //     return;
  //   }
  //   setReviewLoading(true);
  //   setReviewError(null);
  //   try {
  //     const response: any = await createUserData("/reviews", {
  //       orderId: "", // Will be validated by backend
  //       rating: reviewRating,
  //       comment: reviewComment || "",
  //     });
  //     // Note: createReview requires orderId, but for public listing page we don't have order context
  //     // The backend will validate based on orderId. For now, we need order context.
  //     // This is a limitation - review creation requires an order context.
  //     // We'll show a message that review requires purchasing the item first.
  //   } catch (err: any) {
  //     setReviewError(err.message || "Failed to submit review");
  //   } finally {
  //     setReviewLoading(false);
  //   }
  // }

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
            <div className="flex items-center gap-3">
              <WishlistButton listingId={listing._id} />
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

        {/* Reviews Section
        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">
              Customer Reviews ({reviews.length})
            </h2>
          </div> */}

          {/* {reviews.length > 0 ? (
            <div className="space-y-4">
              {reviews.map((review: Review) => (
                <div
                  key={review.id}
                  className="bg-white border border-gray-200 rounded-xl shadow-sm p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium text-gray-500">
                      {review.reviewerName?.charAt(0) || "U"}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className="text-sm font-medium text-gray-900">
                          {review.reviewerName}
                        </h4>
                        <p className="text-xs text-gray-500">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 mt-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span
                            key={star}
                            className={`text-xs ${
                              star <= review.rating
                                ? "text-yellow-400"
                                : "text-gray-300"
                            }`}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                      {review.comment && (
                        <p className="text-sm text-gray-700 mt-2 italic">
                          "{review.comment}"
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mx-auto mb-4">
                ★
              </div>
              <h3 className="text-lg font-medium text-gray-900">
                No reviews yet
              </h3>
              <p className="text-sm text-gray-500 mt-2">
                Be the first to review this product.
              </p>
            </div>
          )} */}

          {/* Review Submission Form
          {userData ? (
            <div className="mt-12 bg-white border border-gray-200 rounded-xl shadow-sm p-8">
              <h3 className="text-lg font-bold text-gray-900 mb-6">
                Write a Review
              </h3>
              {hasReviewed ? (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-800">
                    You have already reviewed this listing.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-gray-700">
                      Rating
                    </label>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          className={`text-2xl transition-colors ${
                            star <= reviewRating
                              ? "text-yellow-400"
                              : "text-gray-300 hover:text-yellow-400"
                          }`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                    {reviewRating === 0 && (
                      <p className="text-xs text-gray-500 mt-1">
                        Please select a rating
                      </p>
                    )}
                  </div>
                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-gray-700">
                      Comment (optional)
                    </label>
                    <textarea
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      rows={3}
                      placeholder="Share your experience with this product..."
                      className="w-full h-24 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={submittingReview || reviewRating === 0}
                    className="w-full bg-[#1A7A6D] text-white hover:bg-[#146B5F] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submittingReview ? "Submitting..." : "Submit Review"}
                  </Button>
                  {reviewError && (
                    <p className="text-sm text-red-600 mt-2">{reviewError}</p>
                  )}
                </form>
              )}
            </div>
          ) : (
            <div className="mt-12 bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  className="h-8 w-8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Sign in to leave a review
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Only verified buyers can leave reviews. Sign in to share your
                experience with this product.
              </p>
              <Button onClick={() => router.push("/sign-in")}>Sign In</Button>
            </div>
          )} */}
        {/* </div> */}
      </div>
    </div>
  );
}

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
