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
        <div className="h-8 w-3/4 animate-pulse bg-gray-200 rounded" />
        <div className="h-96 animate-pulse bg-gray-200 rounded" />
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
        <h2 className="text-xl font-bold text-gray-900">Manage Reviews</h2>
        <div className="relative w-full md:w-64">
          <input
            type="text"
            placeholder="Search reviews..."
            className="w-full h-9 pl-10 pr-4 rounded-full border border-gray-200 bg-gray-50 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Reviewer</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Rating</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Seller</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Listing</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Comment</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Date</th>
              <th className="px-4 py-3 text-right text-sm font-medium text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {reviews.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-gray-500">
                  No reviews found.
                </td>
              </tr>
            ) : (
              reviews.map((review) => (
                <tr key={review.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{review.reviewerName}</td>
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
                  <td className="px-4 py-3 text-sm text-gray-600">{review.sellerName}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 truncate">{review.listingTitle}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 truncate max-w-[200px]">{review.comment}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{new Date(review.createdAt).toLocaleDateString()}</td>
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