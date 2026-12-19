"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getUserData, updateUserData, createUserData } from "@/lib/actions/api/user/api";
import { StatusBadge } from "@/components/ui/status-badge";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Button } from "@/components/ui/button";

export default function OrderDetailsPage() {
  const router = useRouter();
  const orderId = window.location.pathname.split("/").pop() || "";
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewComment, setReviewComment] = useState("");

  useEffect(() => {
    fetchOrder();
  }, []);

  async function fetchOrder() {
    try {
      const response: any = await getUserData(`/orders/${orderId}`);
      setOrder(response.data.order);
    } catch (err: any) {
      setError(err.message || "Failed to load order");
    } finally {
      setLoading(false);
    }
  }

  async function handleMarkDelivered() {
    try {
      await updateUserData(`/orders/${orderId}/deliver`, {});
      setOrder((o: any) => ({ ...o, status: "delivered", reviewEligible: true }));
    } catch (err: any) {
      setError(err.message || "Failed to mark order as delivered");
    }
  }

  async function handleSubmitReview() {
    try {
      await createUserData("/reviews", {
        orderId,
        rating: reviewRating,
        comment: reviewComment,
      });
      setReviewOpen(false);
      setReviewRating(0);
      setReviewComment("");
      setOrder((o: any) => ({ ...o, status: "delivered", reviewEligible: false }));
    } catch (err: any) {
      setError(err.message || "Failed to submit review");
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="h-8 w-3/4 animate-pulse bg-gray-200 rounded" />
        <div className="h-96 animate-pulse bg-gray-200 rounded" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState title="Failed to load order" description={error || "An error occurred."} />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState title="Order Not Found" description="The order could not be found." />
      </div>
    );
  }

  const timeline: Array<{ status: string; label: string; completed: boolean }> = [
    { status: "pending", label: "Order Placed", completed: true },
    { status: "confirmed", label: "Payment Confirmed", completed: ["confirmed", "shipped", "delivered"].includes(order.status) },
    { status: "shipped", label: "Seller Shipped", completed: ["shipped", "delivered"].includes(order.status) },
    { status: "delivered", label: "Delivered", completed: order.status === "delivered" },
  ];

  const canMarkDelivered = order.status === "shipped" && order.paymentStatus === "paid";
  const canReview = order.status === "delivered";

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Order Details</h2>
          <p className="text-sm text-gray-600">Order #{order.id}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => router.back()}>
            Back to Orders
          </Button>
        </div>
      </div>

      {/* Order Status Badges */}
      <div className="flex gap-4 mb-6">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 border border-gray-200">
          <span className="text-sm font-medium text-gray-900">Order Status</span>
          <StatusBadge status={order.status} />
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 border border-gray-200">
          <span className="text-sm font-medium text-gray-900">Payment</span>
          <StatusBadge status={order.paymentStatus} />
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 border border-gray-200">
          <span className="text-sm font-medium text-gray-900">Amount</span>
          <span className="text-sm font-bold text-gray-900">${order.amount}</span>
        </div>
      </div>

      {/* Order Timeline */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Order Timeline</h3>
        <div className="relative">
          {timeline.map((step, i) => (
            <div key={step.status} className="relative flex items-center gap-4 mb-6">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold z-10 ${
                step.completed ? "bg-[#1A7A6D] text-white" : "bg-gray-200 text-gray-400"
              }`}>
                {step.completed ? "✓" : i + 1}
              </div>
              {i < timeline.length - 1 && (
                <div className={`absolute left-8 top-3 bottom-3 w-0.5 ${
                  step.completed ? "bg-[#1A7A6D]" : "bg-gray-200"
                }`} />
              )}
              <div className="flex-1">
                <p className={`text-sm font-medium ${step.completed ? "text-gray-900" : "text-gray-500"}`}>
                  {step.label}
                </p>
                <p className="text-xs text-gray-400">{step.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Listing & Seller Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Product Information</h3>
          <div className="flex items-center gap-4">
            <div className="w-24 h-24 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-500">
              IMG
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{order.listing?.title || "Unknown Product"}</p>
              <p className="text-xs text-gray-500">Condition: {order.listing?.condition || "-"}</p>
              <p className="text-xs text-gray-500">Price: ${order.amount}</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Seller Information</h3>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium text-gray-600">
              {order.seller?.name?.charAt(0) || "U"}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{order.seller?.name || "Unknown Seller"}</p>
              {order.seller?.businessName && (
                <p className="text-xs text-gray-500">{order.seller.businessName}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Shipping Address */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Shipping Address</h3>
        <p className="text-sm text-gray-900">{order.shippingAddress?.fullName || "-"}</p>
        <p className="text-sm text-gray-600">{order.shippingAddress?.phone || "-"}</p>
        <p className="text-sm text-gray-600">
          {order.shippingAddress?.street || ""} {order.shippingAddress?.city || ""}
          {order.shippingAddress?.postalCode || ""}
        </p>
      </div>

      {/* Actions */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Actions</h3>
        <div className="flex flex-col sm:flex-row gap-3">
          {canMarkDelivered && (
            <Button onClick={handleMarkDelivered}>
              Mark as Delivered
            </Button>
          )}
          {canReview && (
            <Button variant="outline" onClick={() => setReviewOpen(true)}>
              Leave a Review
            </Button>
          )}
        </div>
        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
            {error}
          </div>
        )}
      </div>

      {/* Review Dialog */}
      <ConfirmDialog
        open={reviewOpen}
        onClose={() => setReviewOpen(false)}
        onConfirm={handleSubmitReview}
        title="Leave a Review"
        confirmLabel="Submit Review"
        confirmVariant="default"
      >
        <div className="space-y-3">
          <p className="text-sm text-gray-600">How would you rate your experience?</p>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setReviewRating(star)}
                className={`text-2xl transition-colors ${
                  star <= reviewRating ? "text-yellow-400" : "text-gray-300 hover:text-yellow-400"
                }`}
              >
                ★
              </button>
            ))}
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Comment (optional)</label>
            <textarea
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              placeholder="Share your feedback..."
              className="w-full h-24 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
            />
          </div>
        </div>
      </ConfirmDialog>
    </div>
  );
}