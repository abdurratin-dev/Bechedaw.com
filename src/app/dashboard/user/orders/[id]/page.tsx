
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  getUserData,
  createUserData,
  updateUserData,
} from "@/lib/actions/api/user/api";

import { StatusBadge } from "@/components/ui/status-badge";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { OrderTimeline } from "@/components/ui/order-timeline";
import { ListingMiniCard } from "@/components/ui/listing-mini-card";
import { SellerCard } from "@/components/ui/seller-card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

import {
  ArrowLeft,
  Package,
  CalendarDays,
  CreditCard,
  MapPin,
  Truck,
  ClipboardList,
  Star,
  UserRound,
} from "lucide-react";
import OrderDetailsSkeleton from "@/components/skeleton/user-Dashboard/orderdetails";
import { toast } from "@/components/ui/toast";

interface ReviewRow {
  orderId: {
    _id: string;
  };
}

export interface IBuyer {
  _id: string;
  name: string;
  email: string;
  address: string;
  phone: string;
}

export interface IListing {
  _id: string;
  title: string;
  description: string;
  images: string[];
  price: number;
  [key: string]: unknown;
}

export interface ISeller {
  _id: string;
  name: string;
  email: string;
  businessName: string;
}

export interface IShippingAddress {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  postalCode: string;
}

export interface IOrder {
  _id: string;
  amount: number;
  buyerId: IBuyer;
  listingId: IListing;
  sellerId: ISeller;
  shippingAddress: IShippingAddress;
  paymentStatus: "paid" | "unpaid" | "refunded";
  status:
    | "pending"
    | "confirmed"
    | "shipped"
    | "delivered"
    | "cancelled";
  createdAt: string;
  updatedAt: string;
  __v: number;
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
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${className}`}
    >
      {children}
    </span>
  );
}

export default function OrderDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();

  const [order, setOrder] = useState<IOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewComment, setReviewComment] = useState("");
  const [reviews, setReviews] = useState<ReviewRow[]>([]);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Fetch Order
  useEffect(() => {
    let cancelled = false;

    async function fetchOrder() {
      try {
        const { id } = await params;
        const orderId = id.startsWith("ord-") ? id.slice(4) : id;

        const response: any = await getUserData(`/orders/${orderId}`);

        if (cancelled) return;

        const orderData = response?.data?.order;
        setOrder(orderData || null);

        const reviewResponse: any = await getUserData("/reviews/me");

        if (cancelled) return;

        setReviews(
          Array.isArray(reviewResponse?.data)
            ? reviewResponse.data
            : []
        );
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load order"
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchOrder();

    return () => {
      cancelled = true;
    };
  }, [params]);

  const reviewsId = reviews.find(
    (rev) => rev.orderId?._id === order?._id
  );

  const canMarkDelivered =
    order?.status === "shipped" &&
    order.paymentStatus === "paid";

  const canReview = order?.status === "delivered";

  const hasReviewed = !!reviewsId || reviewSubmitted;

  // Mark Order Delivered
  async function handleMarkDelivered() {
    if (!order) return;

    try {
      setError(null);

      await updateUserData(`/orders/${order._id}/deliver`, {});

      setOrder((prev) =>
        prev
          ? {
              ...prev,
              status: "delivered",
            }
          : prev
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to mark order as delivered"
      );
    }
  }

  // Submit Review
  async function handleSubmitReview() {
    if (!order) return;

    if (reviewRating === 0) {
      setError("Please select a rating before submitting.");
      return;
    }

    try {
      setError(null);

      await createUserData("/reviews", {
        orderId: order._id,
        rating: reviewRating,
        comment: reviewComment,
      });

      setReviewOpen(false);
      setReviewRating(0);
      setReviewComment("");
      setReviewSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to submit review"
      );
    } finally {
      toast.add({
        type : "success",
        description : "Review submited"
      })
    }
  }

  // Loading State
  if (loading) {
    return (
      <OrderDetailsSkeleton />
    );
  }

  // Error State
  if (error && !order) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Order Not Found"
          description={error}
        />

        <Button
          variant="outline"
          className="mt-4"
          onClick={() => router.push("/dashboard/user/orders")}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Orders
        </Button>
      </div>
    );
  }

  // Empty State
  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Order Not Available"
          description="This order is no longer available."
        />

        <Button
          variant="outline"
          className="mt-4"
          onClick={() => router.push("/dashboard/user/orders")}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Orders
        </Button>
      </div>
    );
  }

  // Order Timeline
  const timeline = [
    {
      status: "pending",
      label: "Order Placed",
      completed: true,
      date: order.createdAt,
    },
    {
      status: "confirmed",
      label: "Payment Confirmed",
      completed: ["confirmed", "shipped", "delivered"].includes(
        order.status
      ),
      date: order.createdAt,
    },
    {
      status: "shipped",
      label: "Seller Shipped",
      completed: ["shipped", "delivered"].includes(order.status),
      date:
        ["shipped", "delivered"].includes(order.status)
          ? order.updatedAt
          : undefined,
    },
    {
      status: "delivered",
      label: "Delivered",
      completed: order.status === "delivered",
      date:
        order.status === "delivered"
          ? order.updatedAt
          : undefined,
    },
  ];

  return (
    <div className="min-h-screen font-sans text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">

        {/* Page Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-start gap-3">
            <Button
              variant="outline"
              size="icon"
              className="shrink-0 border-border"
              onClick={() => router.push("/dashboard/user/orders")}
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>

            <div>
              <h1 className="text-xl font-bold text-foreground">
                Order Details
              </h1>

              <p className="mt-1 text-sm text-muted-foreground">
                Order #{order._id.toUpperCase()}
              </p>
            </div>
          </div>

          {/* Status Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="border-primary/20 bg-primary/10 text-primary">
              <Package className="mr-1 h-3 w-3" />
              Standard Order
            </Badge>

            <StatusBadge status={order.status} />

            <StatusBadge status={order.paymentStatus} />
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400">
            {error}
          </div>
        )}

        {/* Order Summary */}
        <div className="mb-6 overflow-hidden rounded-xl border border-border bg-card shadow-sm">

          <div className="flex items-center gap-3 border-b border-border px-5 py-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <ClipboardList className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Order Summary
              </h3>

              <p className="mt-1 text-xs text-muted-foreground">
                Overview of your order information.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 lg:grid-cols-4">

            {/* Order ID */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Package className="h-4 w-4" />
                <p className="text-xs font-medium uppercase tracking-wider">
                  Order ID
                </p>
              </div>

              <p className="break-all text-sm font-semibold text-foreground">
                ORD-{order._id.toUpperCase()}
              </p>
            </div>

            {/* Order Date */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <CalendarDays className="h-4 w-4" />
                <p className="text-xs font-medium uppercase tracking-wider">
                  Order Date
                </p>
              </div>

              <p className="text-sm font-medium text-foreground">
                {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </div>

            {/* Amount */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <CreditCard className="h-4 w-4" />
                <p className="text-xs font-medium uppercase tracking-wider">
                  Total Amount
                </p>
              </div>

              <p className="text-xl font-bold text-foreground">
                ${order.amount.toFixed(2)}
              </p>
            </div>

            {/* Payment Status */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <CreditCard className="h-4 w-4" />
                <p className="text-xs font-medium uppercase tracking-wider">
                  Payment Status
                </p>
              </div>

              <StatusBadge status={order.paymentStatus} />
            </div>
          </div>
        </div>

        {/* Order Timeline */}
        <div className="mb-6 rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">

          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Truck className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Order Timeline
              </h3>

              <p className="mt-1 text-xs text-muted-foreground">
                Track your order progress.
              </p>
            </div>
          </div>

          <OrderTimeline steps={timeline} />
        </div>

        {/* Product & Seller Information */}
        <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">

          {/* Product Information */}
          <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">

            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Package className="h-5 w-5" />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Product Information
                </h3>

                <p className="mt-1 text-xs text-muted-foreground">
                  Details of your purchased product.
                </p>
              </div>
            </div>

            <ListingMiniCard listing={order.listingId} />

            <div className="mt-5 rounded-xl border border-border bg-muted/40 p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Product Description
              </p>

              <p className="text-sm leading-6 text-foreground/80">
                {order.listingId.description || "No description available."}
              </p>
            </div>
          </div>

          {/* Seller Information */}
          <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">

            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <UserRound className="h-5 w-5" />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Seller Information
                </h3>

                <p className="mt-1 text-xs text-muted-foreground">
                  Contact and business details.
                </p>
              </div>
            </div>

            <SellerCard seller={order.sellerId} />
          </div>
        </div>

        {/* Shipping Address */}
        <div className="mb-6 rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">

          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <MapPin className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Shipping Address
              </h3>

              <p className="mt-1 text-xs text-muted-foreground">
                Your order delivery destination.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-xl border border-border bg-muted/30 p-4">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-card text-primary">
              <MapPin className="h-5 w-5" />
            </div>

            <div className="min-w-0 flex-1 space-y-1">
              <p className="text-sm font-semibold text-foreground">
                {order.shippingAddress?.fullName || "Not available"}
              </p>

              <p className="text-sm text-muted-foreground">
                {order.shippingAddress?.phone || ""}
              </p>

              <p className="text-sm leading-6 text-muted-foreground">
                {[
                  order.shippingAddress?.street,
                  order.shippingAddress?.city,
                  order.shippingAddress?.postalCode,
                ]
                  .filter(Boolean)
                  .join(", ") || "No shipping address available."}
              </p>
            </div>
          </div>
        </div>

        {/* Order Actions */}
        {(order.status === "shipped" || order.status === "delivered") && (
          <div className="rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">

            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <ClipboardList className="h-5 w-5" />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Order Actions
                </h3>

                <p className="mt-1 text-xs text-muted-foreground">
                  Manage delivery confirmation and product review.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">

              {/* Mark Delivered */}
              {canMarkDelivered && (
                <Button onClick={handleMarkDelivered}>
                  <Package className="mr-2 h-4 w-4" />
                  Mark as Delivered
                </Button>
              )}

              {/* Review Button */}
              {canReview && !hasReviewed && (
                <Button
                  variant="outline"
                  className="border-border"
                  onClick={() => setReviewOpen(true)}
                >
                  <Star className="mr-2 h-4 w-4" />
                  Leave a Review
                </Button>
              )}

              {/* Already Reviewed */}
              {canReview && hasReviewed && (
                <Button variant="outline" disabled>
                  <Star className="mr-2 h-4 w-4" />
                  Review Submitted
                </Button>
              )}
            </div>

            {order.status === "delivered" && !hasReviewed && (
              <p className="mt-4 text-xs text-muted-foreground">
                Your order has been delivered. Share your experience with a review.
              </p>
            )}
          </div>
        )}

        {/* Review Dialog */}
        <ConfirmDialog
          open={reviewOpen}
          onClose={() => setReviewOpen(false)}
          onConfirm={handleSubmitReview}
          title="Leave a Review"
          confirmLabel="Submit Review"
          confirmVariant="default"
        >
          <div className="space-y-5">

            <div>
              <p className="text-sm font-medium text-foreground">
                How would you rate your experience?
              </p>

              <p className="mt-1 text-xs text-muted-foreground">
                Select a rating from 1 to 5 stars.
              </p>
            </div>

            {/* Star Rating */}
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  aria-label={`Rate ${star} out of 5 stars`}
                  onClick={() => setReviewRating(star)}
                  className="rounded-md p-1 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Star
                    className={`h-8 w-8 ${
                      star <= reviewRating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-muted-foreground/30 hover:text-yellow-400"
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Comment */}
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Comment (Optional)
              </label>

              <textarea
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Share your feedback..."
                rows={4}
                className="w-full resize-none rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>
          </div>
        </ConfirmDialog>
      </div>
    </div>
  );
}
