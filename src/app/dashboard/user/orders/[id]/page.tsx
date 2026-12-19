"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getUserData, createUserData, updateUserData } from "@/lib/actions/api/user/api";
import { StatusBadge } from "@/components/ui/status-badge";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { OrderTimeline } from "@/components/ui/order-timeline";
import { ListingMiniCard } from "@/components/ui/listing-mini-card";
import { SellerCard } from "@/components/ui/seller-card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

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
  sellerId: { _id: string; name: string; email?: string; businessName?: string };
  createdAt: string;
}

interface Order {
  _id: string;
  buyerId: string;
  sellerId: string;
  listingId: string;
  amount: number;
  status: string;
  paymentStatus: string;
  shippingAddress: {
    fullName: string;
    phone: string;
    street: string;
    city: string;
    postalCode?: string;
  };
  createdAt: string;
  updatedAt: string;
  listing: Listing;
  seller: { _id: string; name: string; email?: string; businessName?: string };
  timeline: Array<{ status: string; at: string }>;
}

export default function OrderDetailsPage() {
  const router = useRouter();
  const orderId = window.location.pathname.split("/").pop() || "";
  const [order, setOrder] = useState<Order | null>(null);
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
    if (!order) return;
    try {
      await updateUserData(`/orders/${order._id}/deliver`, {});
      setOrder((o: any) => ({ ...o, status: "delivered", reviewEligible: true }));
    } catch (err: any) {
      setError(err.message || "Failed to mark order as delivered");
    }
  }

  async function handleSubmitReview() {
    if (!order) return;
    try {
      await createUserData("/reviews", {
        orderId: order._id,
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

  async function handleDownloadReceipt() {
    if (!order) return;
    try {
      const response = await getUserData(`/payments?orderId=${order._id}`);
      const payment = response.data?.[0];
      if (payment?.transactionId) {
        // Create a downloadable receipt
        const receiptContent = `
Bechedaw.com - Order Receipt
=============================
Order ID: ${order._id}
Order Date: ${new Date(order.createdAt).toLocaleDateString()}
Order Status: ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}
Payment Status: ${order.paymentStatus.charAt(0).toUpperCase() + order.paymentStatus.slice(1)}
Transaction ID: ${payment.transactionId}
Payment Method: ${payment.method || "Stripe"}
Amount: $${order.amount.toFixed(2)}

Product: ${order.listing?.title || "Unknown Product"}
Seller: ${order.seller?.name || "Unknown Seller"}
${order.seller?.businessName ? "Business: " + order.seller.businessName + "\n" : ""}

Shipping Address:
${order.shippingAddress?.fullName || ""}
${order.shippingAddress?.street || ""}
${order.shippingAddress?.city || ""}, ${order.shippingAddress?.postalCode || ""}

Thank you for shopping with Bechedaw.com!
        `;
        const blob = new Blob([receiptContent], { type: "text/plain" });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `bechedaw-order-${order._id}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      }
    } catch (err: any) {
      setError(err.message || "Failed to download receipt");
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="h-8 w-3/4 animate-pulse bg-gray-200 rounded" />
        <div className="h-96 animate-pulse bg-gray-200 rounded-xl" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState title="Order Not Found" description={error || "An error occurred while loading the order."} />
        <Button variant="outline" onClick={() => router.push("/dashboard/user/orders")}>
          Back to Orders
        </Button>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState title="Order Not Available" description="This order is no longer available." />
        <Button variant="outline" onClick={() => router.push("/dashboard/user/orders")}>
          Back to Orders
        </Button>
      </div>
    );
  }

  const canMarkDelivered = order.status === "shipped" && order.paymentStatus === "paid";
  const canReview = order.status === "delivered";

  const timeline: Array<{ status: string; label: string; completed: boolean; date?: string }> = [
    { status: "pending", label: "Order Placed", completed: true, date: order.createdAt },
    { status: "confirmed", label: "Payment Confirmed", completed: ["confirmed", "shipped", "delivered"].includes(order.status), date: order.createdAt },
    { status: "shipped", label: "Seller Shipped", completed: ["shipped", "delivered"].includes(order.status), date: order.updatedAt },
    { status: "delivered", label: "Delivered", completed: order.status === "delivered", date: order.status === "delivered" ? order.updatedAt : undefined },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Order Details</h2>
            <p className="text-sm text-gray-600">Order #{order._id}</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="px-2 py-1 rounded text-xs font-medium">
              Standard
            </Badge>
            <StatusBadge status={order.status} />
            <StatusBadge status={order.paymentStatus} />
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 mb-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Order Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</p>
              <p className="text-sm font-medium text-gray-900 truncate">#{order._id}</p>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mt-4">Order Date</p>
              <p className="text-sm text-gray-900">{new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Order Status</p>
              <div className="mt-0.5">
                <StatusBadge status={order.status} />
              </div>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mt-4">Payment Status</p>
              <div className="mt-0.5">
                <StatusBadge status={order.paymentStatus} />
              </div>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</p>
              <p className="text-lg font-bold text-gray-900">${order.amount.toFixed(2)}</p>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mt-4">Transaction ID</p>
              <p className="text-sm text-gray-900 truncate">{order.shippingAddress?.fullName || "N/A"}</p>
            </div>
          </div>
        </div>

        {/* Order Timeline */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 mb-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Order Timeline</h3>
          <OrderTimeline steps={timeline} />
        </div>

        {/* Listing & Seller Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-6">
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Product Information</h3>
            <ListingMiniCard listing={order.listing} />
            <div className="mt-4 p-4 rounded-lg bg-gray-50 border border-gray-100">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Description</p>
              <p className="text-sm text-gray-700 line-clamp-3">{order.listing.description}</p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Seller Information</h3>
            <SellerCard seller={order.seller} />
          </div>
        </div>

        {/* Shipping Address */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 mb-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Shipping Address</h3>
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium text-gray-600">
              📦
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{order.shippingAddress?.fullName || ""}</p>
              <p className="text-sm text-gray-600">{order.shippingAddress?.phone || ""}</p>
              <p className="text-sm text-gray-600">
                {order.shippingAddress?.street || ""}
                {order.shippingAddress?.city ? ", " + order.shippingAddress.city : ""}
                {order.shippingAddress?.postalCode ? ", " + order.shippingAddress.postalCode : ""}
              </p>
            </div>
          </div>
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
            <Button variant="outline" onClick={handleDownloadReceipt}>
              Download Receipt
            </Button>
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
    </div>
  );
}

// Simple Badge component inline
function Badge({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${className}`}>
      {children}
    </span>
  );
}