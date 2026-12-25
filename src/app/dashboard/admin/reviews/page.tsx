
"use client";

import { useState, useEffect } from "react";
import { getAdminData } from "@/lib/actions/api/admin/api";
import { deleteAdminData } from "@/lib/actions/api/admin/api";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { Star, MessageSquareText } from "lucide-react";
import ReviewsSkeleton from "@/components/skeleton/user-Dashboard/review";

interface ReviewRow {
  _id: string;
  reviewerName: string;
  sellerName: string;
  listingTitle: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<ReviewRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingReviewId, setPendingReviewId] = useState<string | null>(null);
  const [pendingReviewTitle, setPendingReviewTitle] = useState<string | null>(null);

  useEffect(() => {
    fetchReviews();
  }, []);

  async function fetchReviews() {
    try {
      const response: any = await getAdminData("/reviews/v1/admin");
      setReviews(response.data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load reviews"
      );
    } finally {
      setLoading(false);
    }
  }

  function handleRemove(reviewId: string, reviewTitle: string) {
    setPendingReviewId(reviewId);
    setPendingReviewTitle(reviewTitle);
    setConfirmOpen(true);
  }

  async function executeRemove() {
    if (!pendingReviewId) return;

    try {
      await deleteAdminData(`/admin/reviews/${pendingReviewId}`);

      setReviews((prev) =>
        prev.filter((review) => review._id !== pendingReviewId)
      );
      setError(null);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to remove review"
      );
    } finally {
      setConfirmOpen(false);
      setPendingReviewId(null);
      setPendingReviewTitle(null);
    }
  }

  if (loading) {
    return (
      <ReviewsSkeleton />
    );
  }

  if (error && reviews.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Failed to load reviews"
          description={error}
        />
      </div>
    );
  }

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((total, review) => total + review.rating, 0) /
          reviews.length
        ).toFixed(1)
      : "0.0";

  return (
    <div className="flex flex-col gap-6">

      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground">
            Manage Reviews
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Monitor customer feedback and manage product reviews.
          </p>
        </div>

        {/* Total Reviews */}
        <div className="rounded-lg border border-border bg-card px-4 py-2.5">
          <p className="text-sm text-muted-foreground">
            Total Reviews:{" "}
            <span className="font-semibold text-foreground">
              {reviews.length}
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

      {/* Review Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        {/* Total Reviews Card */}
        <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <MessageSquareText className="h-6 w-6" />
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Total Reviews
            </p>
            <h3 className="mt-1 text-2xl font-bold text-foreground">
              {reviews.length}
            </h3>
          </div>
        </div>

        {/* Average Rating Card */}
        <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-500/10 text-yellow-500">
            <Star className="h-6 w-6 fill-current" />
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Average Rating
            </p>

            <div className="mt-1 flex items-center gap-2">
              <h3 className="text-2xl font-bold text-foreground">
                {averageRating}
              </h3>

              <div className="flex items-center gap-0.5">
                <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                <span className="text-xs text-muted-foreground">
                  / 5
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">

        {/* Table Heading */}
        <div className="border-b border-border px-5 py-4">
          <h3 className="text-sm font-semibold text-foreground">
            Customer Reviews
          </h3>

          <p className="mt-1 text-xs text-muted-foreground">
            View reviewer feedback, ratings and listing information.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-sm">

            {/* Table Header */}
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Reviewer
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Rating
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Seller
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Listing
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Comment
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Date
                </th>

                <th className="px-5 py-4 text-right font-semibold text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-border">
              {reviews.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-12 text-center text-muted-foreground"
                  >
                    No reviews found.
                  </td>
                </tr>
              ) : (
                reviews.map((review) => (
                  <tr
                    key={review._id}
                    className="transition-colors hover:bg-muted/50"
                  >
                    {/* Reviewer */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-muted text-sm font-semibold text-foreground">
                          {review.reviewerName?.charAt(0).toUpperCase() || "U"}
                        </div>

                        <span className="font-medium text-foreground">
                          {review.reviewerName}
                        </span>
                      </div>
                    </td>

                    {/* Rating */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-3.5 w-3.5 ${
                                star <= review.rating
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-muted-foreground/30"
                              }`}
                            />
                          ))}
                        </div>

                        <span className="text-xs font-medium text-foreground">
                          {review.rating}/5
                        </span>
                      </div>
                    </td>

                    {/* Seller */}
                    <td className="px-5 py-4">
                      <span className="font-medium text-foreground">
                        {review.sellerName}
                      </span>
                    </td>

                    {/* Listing */}
                    <td className="max-w-[180px] px-5 py-4">
                      <p className="truncate font-medium text-foreground">
                        {review.listingTitle}
                      </p>
                    </td>

                    {/* Comment */}
                    <td className="max-w-[220px] px-5 py-4">
                      <p
                        className="truncate text-muted-foreground"
                        title={review.comment}
                      >
                        {review.comment || "No comment"}
                      </p>
                    </td>

                    {/* Date */}
                    <td className="whitespace-nowrap px-5 py-4">
                      <span className="text-muted-foreground">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4 text-right">
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-border text-destructive hover:bg-destructive/10 hover:text-destructive"
                        onClick={() =>
                          handleRemove(review._id, review.listingTitle)
                        }
                      >
                        Remove
                      </Button>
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
            Total Records: {reviews.length}
          </p>

          <p className="text-xs font-medium text-foreground">
            Average: {averageRating}/5
          </p>
        </div>
      </div>

      {/* Remove Review Confirmation */}
      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={executeRemove}
        title="Remove Review"
        description={`Are you sure you want to remove the review for "${pendingReviewTitle}"? This action cannot be undone.`}
        confirmLabel="Remove Review"
        confirmVariant="danger"
      />
    </div>
  );
}
