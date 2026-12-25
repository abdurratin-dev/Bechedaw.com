"use client";

import { useState, useEffect } from "react";
import { getAdminData, postAdminData, patchAdminData, deleteAdminData } from "@/lib/actions/api/admin/api";
import { StatusBadge } from "@/components/ui/status-badge";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";

interface ReviewRow {
  id: string;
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
      setReviews(response.data);
    } catch (err: any) {
      setError(err.message || "Failed to load reviews");
    } finally {
      setLoading(false);
    }
  }

  async function handleRemove(reviewId: string, reviewTitle: string) {
    setPendingReviewId(reviewId);
    setPendingReviewTitle(reviewTitle);
    setConfirmOpen(true);
  }

  async function executeRemove() {
    if (!pendingReviewId) return;
    try {
      await deleteAdminData(`/admin/reviews/${pendingReviewId}`);
      setReviews((reviews) => reviews.filter((r) => r.id !== pendingReviewId));
    } catch (err: any) {
      setError(err.message || "Failed to remove review");
    } finally {
      setConfirmOpen(false);
      setPendingReviewId(null);
      setPendingReviewTitle(null);
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        <div className="h-8 w-3/4 animate-pulse bg-muted rounded" />
        <div className="h-96 animate-pulse bg-muted rounded" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState title="Failed to load reviews" description={error || "An error occurred."} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-xl font-bold text-foreground">Manage Reviews</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-border">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Reviewer</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Rating</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Seller</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Listing</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Comment</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Date</th>
              <th className="px-4 py-3 text-right text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {reviews.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">
                  No reviews found.
                </td>
              </tr>
            ) : (
              reviews.map((review) => (
                <tr key={review.id} className="hover:bg-muted">
                  <td className="px-4 py-3 text-sm font-medium text-foreground">{review.reviewerName}</td>
                  <td className="px-4 py-3 text-sm">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className={`text-xs ${star <= review.rating ? "text-yellow-400" : "text-gray-300"}`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{review.sellerName}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground truncate">{review.listingTitle}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground truncate max-w-[200px]">{review.comment}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{new Date(review.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-right">
                    <Button size="sm" variant="outline" onClick={() => handleRemove(review.id, review.listingTitle)}>
                      Remove
                    </Button>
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
        onConfirm={executeRemove}
        title="Remove Review"
        description={`Are you sure you want to remove the review for "${pendingReviewTitle}"? This action cannot be undone.`}
      />
    </div>
  );
}