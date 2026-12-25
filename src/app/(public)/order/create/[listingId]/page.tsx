
"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

import { getUserData, createUserData } from "@/lib/actions/api/user/api";
import { authClient } from "@/lib/auth-client";

import { StatusBadge } from "@/components/ui/status-badge";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";

import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Package,
  ShieldCheck,
  Truck,
  CreditCard,
  User,
  Mail,
  Phone,
  Home,
  Map,
  MessageSquare,
  ShoppingBag,
  Loader2,
  CheckCircle2,
  LockKeyhole,
} from "lucide-react";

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
  categoryId: {
    _id: string;
    name: string;
  };
  sellerId: {
    _id: string;
    name: string;
    email?: string;
    businessName?: string;
  };
  createdAt: string;
}

interface OrderFormData {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  postalCode: string;
  additionalInstructions: string;
}

export default function OrderCreationPage({
  params,
}: {
  params: Promise<{ listingId: string }>;
}) {
  const router = useRouter();

  const { listingId } = use(params);

  const { data: session, isPending: sessionLoading } =
    authClient.useSession();

  const user = session?.user;

  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState<OrderFormData>({
    fullName: "",
    phone: "",
    street: "",
    city: "",
    postalCode: "",
    additionalInstructions: "",
  });

  // Fetch Listing
  useEffect(() => {
    let cancelled = false;

    async function fetchListing() {
      try {
        setLoading(true);
        setError(null);

        const response: any = await getUserData(
          `/listings/${listingId}`
        );

        if (!cancelled) {
          setListing(response.data);
        }
      } catch (err: any) {
        if (!cancelled) {
          setError(err.message || "Failed to load listing");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchListing();

    return () => {
      cancelled = true;
    };
  }, [listingId]);

  // Set User Information
  useEffect(() => {
    if (user?.name) {
      setFormData((prev) => ({
        ...prev,
        fullName: prev.fullName || user.name || "",
      }));
    }
  }, [user?.name]);

  const handleInputChange = (
    field: keyof OrderFormData,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Submit Order
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      setError("Full name is required");
      return;
    }

    if (!formData.phone.trim()) {
      setError("Phone number is required");
      return;
    }

    if (!formData.street.trim()) {
      setError("Street address is required");
      return;
    }

    if (!formData.city.trim()) {
      setError("City is required");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const response: any = await createUserData("/orders", {
        listingId,
        shippingAddress: {
          fullName: formData.fullName.trim(),
          phone: formData.phone.trim(),
          street: formData.street.trim(),
          city: formData.city.trim(),
          postalCode: formData.postalCode.trim(),
        },
      });
      console.log(response);
      if (response?.data?.redirectUrl) {
        window.location.href = response.data.redirectUrl;
      } else {
        setError("Payment redirect URL was not provided.");
      }
    } catch (err: any) {
      setError(err.message || "Failed to create order");
    } finally {
      setSubmitting(false);
    }
  };

  const deliveryCharge = 0;
  const subtotal = Number(listing?.price || 0);
  const total = subtotal + deliveryCharge;

  const formatPrice = (price: number) =>
    `৳${price.toLocaleString("en-BD", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  // Loading
  if (loading || sessionLoading) {
    return (
      <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
        <div className="h-8 w-48 animate-pulse rounded-lg bg-muted" />

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-4">
            <div className="aspect-square animate-pulse rounded-2xl bg-muted" />
            <div className="h-24 animate-pulse rounded-2xl bg-muted" />
          </div>

          <div className="space-y-5 lg:col-span-2">
            <div className="h-24 animate-pulse rounded-2xl bg-muted" />
            <div className="h-72 animate-pulse rounded-2xl bg-muted" />
            <div className="h-40 animate-pulse rounded-2xl bg-muted" />
          </div>
        </div>
      </div>
    );
  }

  // Authentication
  if (!user) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center gap-5 px-4 text-center">
        <EmptyState
          title="Authentication Required"
          description="Please sign in to continue with your order."
        />

        <Button
          onClick={() => router.push("/sign-in")}
          className="bg-[#117A66] text-white hover:bg-[#0E5B4C]"
        >
          Sign In
          <ArrowRight className="ml-2 size-4" />
        </Button>
      </div>
    );
  }

  // Error
  if (error && !listing) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center gap-5 px-4 text-center">
        <EmptyState
          title="Unable to Load Listing"
          description={error}
        />

        <Button
          variant="outline"
          onClick={() => router.push("/browse")}
        >
          <ArrowLeft className="mr-2 size-4" />
          Back to Browse
        </Button>
      </div>
    );
  }

  // Listing Not Found
  if (!listing) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center gap-5 px-4 text-center">
        <EmptyState
          title="Listing Not Found"
          description="The listing you are trying to order does not exist."
        />

        <Button
          variant="outline"
          onClick={() => router.push("/browse")}
        >
          Back to Browse
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-12">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">

        {/* Breadcrumb / Header */}
        <div className="mb-8">
          <button
            onClick={() => router.push(`/browse/${listingId}`)}
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-primary"
          >
            <ArrowLeft className="size-4" />
            Back to Listing
          </button>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#117A66]">
                <ShoppingBag className="size-4" />
                Checkout
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Complete Your Order
              </h1>

              <p className="mt-2 text-sm text-muted-foreground">
                Provide your delivery information to place your order.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-full border border-[#117A66]/20 bg-[#117A66]/5 px-4 py-2 text-xs font-semibold text-[#117A66]">
              <ShieldCheck className="size-4" />
              Secure Checkout
            </div>
          </div>
        </div>

        {/* Checkout Steps */}
        <div className="mb-8 flex items-center gap-3 rounded-2xl border border-border bg-card p-4 sm:p-5">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#117A66] text-white">
            <CheckCircle2 className="size-5" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-foreground">
              Delivery Information
            </p>
            <p className="text-xs text-muted-foreground">
              Enter your shipping details below
            </p>
          </div>

          <div className="hidden items-center gap-2 text-xs font-medium text-muted-foreground sm:flex">
            <LockKeyhole className="size-4 text-[#117A66]" />
            Secure payment
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

            {/* LEFT: Listing Details */}
            <div className="space-y-5 lg:sticky lg:top-24">

              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                {/* Product Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <Image
                    src={listing.images?.[0] || "/placeholder.svg"}
                    alt={listing.title}
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />

                  {listing.isFeatured && (
                    <span className="absolute left-4 top-4 rounded-full bg-[#117A66] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg">
                      Featured Listing
                    </span>
                  )}
                </div>

                {/* Product Details */}
                <div className="space-y-4 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="mb-1 text-xs font-medium text-muted-foreground">
                        {listing.categoryId?.name || "Marketplace"}
                      </p>

                      <h2 className="text-lg font-bold leading-snug text-foreground">
                        {listing.title}
                      </h2>
                    </div>

                    <StatusBadge status={listing.status} />
                  </div>

                  <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {listing.description}
                  </p>

                  {/* Seller */}
                  <div className="flex items-center gap-3 rounded-xl bg-muted/40 p-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#117A66]/10 text-sm font-bold text-[#117A66]">
                      {listing.sellerId?.name?.charAt(0)?.toUpperCase() || "S"}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Sold by
                      </p>

                      <p className="truncate text-sm font-semibold text-foreground">
                        {listing.sellerId?.businessName ||
                          listing.sellerId?.name ||
                          "Seller"}
                      </p>
                    </div>

                    <ShieldCheck className="size-4 shrink-0 text-[#117A66]" />
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="size-4 text-[#117A66]" />
                    <span>{listing.location}</span>
                  </div>

                  {/* Price */}
                  <div className="border-t border-border pt-4">
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Listing Price
                    </p>

                    <p className="mt-1 text-3xl font-extrabold tracking-tight text-[#117A66]">
                      {formatPrice(listing.price)}
                    </p>

                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        Condition
                      </span>

                      <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold capitalize text-foreground">
                        {listing.condition}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trust Card */}
              <div className="rounded-2xl border border-[#117A66]/15 bg-[#117A66]/5 p-4">
                <div className="flex items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#117A66]/10 text-[#117A66]">
                    <ShieldCheck className="size-5" />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      Safe & Secure Checkout
                    </h3>

                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      Your order information is submitted securely through our checkout process.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Order Form */}
            <div className="space-y-6 lg:col-span-2">

              {/* Delivery Information */}
              <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7">

                <div className="mb-7 flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-[#117A66]/10 text-[#117A66]">
                    <Truck className="size-5" />
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-foreground">
                      Delivery Information
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      Where should we deliver your order?
                    </p>
                  </div>
                </div>

                <div className="space-y-5">

                  {/* Full Name */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <User className="size-4 text-[#117A66]" />
                      Full Name
                    </label>

                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) =>
                        handleInputChange("fullName", e.target.value)
                      }
                      placeholder="Enter your full name"
                      className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-[#117A66] focus:ring-4 focus:ring-[#117A66]/10"
                      required
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
                        <Mail className="size-4 text-[#117A66]" />
                        Email Address
                      </label>

                      <input
                        type="email"
                        value={user.email || ""}
                        readOnly
                        className="h-12 w-full cursor-not-allowed rounded-xl border border-input bg-muted/50 px-4 text-sm text-muted-foreground outline-none"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
                        <Phone className="size-4 text-[#117A66]" />
                        Phone Number
                      </label>

                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          handleInputChange("phone", e.target.value)
                        }
                        placeholder="+880 1XXX XXXXXX"
                        className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-[#117A66] focus:ring-4 focus:ring-[#117A66]/10"
                        required
                      />
                    </div>
                  </div>

                  {/* Street Address */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <Home className="size-4 text-[#117A66]" />
                      Street Address
                    </label>

                    <input
                      type="text"
                      value={formData.street}
                      onChange={(e) =>
                        handleInputChange("street", e.target.value)
                      }
                      placeholder="House, Road, Area"
                      className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-[#117A66] focus:ring-4 focus:ring-[#117A66]/10"
                      required
                    />
                  </div>

                  {/* City & Postal Code */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
                        <Map className="size-4 text-[#117A66]" />
                        City
                      </label>

                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) =>
                          handleInputChange("city", e.target.value)
                        }
                        placeholder="Enter your city"
                        className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-[#117A66] focus:ring-4 focus:ring-[#117A66]/10"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
                        <MapPin className="size-4 text-[#117A66]" />
                        Postal Code
                        <span className="text-xs font-normal text-muted-foreground">
                          (Optional)
                        </span>
                      </label>

                      <input
                        type="text"
                        value={formData.postalCode}
                        onChange={(e) =>
                          handleInputChange("postalCode", e.target.value)
                        }
                        placeholder="Postal code"
                        className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-[#117A66] focus:ring-4 focus:ring-[#117A66]/10"
                      />
                    </div>
                  </div>

                  {/* Additional Instructions */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <MessageSquare className="size-4 text-[#117A66]" />
                      Additional Instructions
                      <span className="text-xs font-normal text-muted-foreground">
                        (Optional)
                      </span>
                    </label>

                    <textarea
                      value={formData.additionalInstructions}
                      onChange={(e) =>
                        handleInputChange(
                          "additionalInstructions",
                          e.target.value
                        )
                      }
                      placeholder="Any special delivery instructions..."
                      rows={4}
                      className="w-full resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-[#117A66] focus:ring-4 focus:ring-[#117A66]/10"
                    />
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">

                <div className="flex items-center gap-3 border-b border-border p-5 sm:px-7">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-[#117A66]/10 text-[#117A66]">
                    <Package className="size-5" />
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-foreground">
                      Order Summary
                    </h2>

                    <p className="text-xs text-muted-foreground">
                      Review your order before proceeding
                    </p>
                  </div>
                </div>

                <div className="space-y-4 p-5 sm:p-7">

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-muted-foreground">
                      Product Price
                    </span>

                    <span className="text-sm font-semibold text-foreground">
                      {formatPrice(subtotal)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Truck className="size-4" />
                      Delivery Charge
                    </span>

                    <span className="text-sm font-semibold text-[#117A66]">
                      {deliveryCharge === 0
                        ? "Free"
                        : formatPrice(deliveryCharge)}
                    </span>
                  </div>

                  <div className="border-t border-dashed border-border pt-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-base font-bold text-foreground">
                        Total Amount
                      </span>

                      <span className="text-2xl font-extrabold tracking-tight text-[#117A66]">
                        {formatPrice(total)}
                      </span>
                    </div>
                  </div>

                  {/* Payment Notice */}
                  <div className="flex items-start gap-3 rounded-xl bg-muted/50 p-4">
                    <CreditCard className="mt-0.5 size-5 shrink-0 text-[#117A66]" />

                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        Secure Online Payment
                      </p>

                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        You will be redirected to the payment gateway after confirming your order.
                      </p>
                    </div>
                  </div>

                  {/* Error Message */}
                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-destructive/20 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                    >
                      {error}
                    </div>
                  )}

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="h-12 w-full rounded-xl bg-[#117A66] text-sm font-bold text-white shadow-lg shadow-[#117A66]/15 transition-all hover:bg-[#0E5B4C] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="mr-2 size-4 animate-spin" />
                        Processing Order...
                      </>
                    ) : (
                      <>
                        Confirm Order & Continue
                        <ArrowRight className="ml-2 size-4" />
                      </>
                    )}
                  </Button>

                  <p className="flex items-center justify-center gap-2 text-center text-[11px] text-muted-foreground">
                    <LockKeyhole className="size-3.5" />
                    Your information is protected during checkout.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
