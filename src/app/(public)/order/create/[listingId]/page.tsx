"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getUserData, createUserData } from "@/lib/actions/api/user/api";
import { authClient } from "@/lib/auth-client";
import { StatusBadge } from "@/components/ui/status-badge";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";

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

interface UserProfile {
  id: string;
  name: string;
  email: string;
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
  params: { listingId: string };
}) {
  const router = useRouter();
  const [listingId, setListingId] = useState("");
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

  const { data: session } = authClient.useSession();
  const user = session?.user;

  useEffect(() => {
    const getId = async () => {
      const { listingId } = await params;
      setListingId(listingId);
    };
    getId();
    fetchListing();
  }, [listingId]);

  async function fetchListing() {
    try {
      const response: any = await getUserData(`/listings/${listingId}`);
      setListing(response.data);
    } catch (err: any) {
      setError(err.message || "Failed to load listing");
    } finally {
      setLoading(false);
    }

    setFormData((prev) => ({
      ...prev,
      fullName: user?.name || "",
      phone: "",
      street: "",
      city: "",
      postalCode: "",
    }));
  }

  const handleInputChange = (field: keyof OrderFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields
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
    const deliveryCharge = 0; // No delivery charge for now
    const subtotal = listing?.price || 0;
    const total = Number(subtotal) + deliveryCharge;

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

      if (response.data.redirectUrl) {
        console.log(response);
        window.location.href=response.data.redirectUrl
      }
    } catch (err: any) {
      setError(err.message || "Failed to create order");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="h-8 w-3/4 animate-pulse bg-muted rounded" />
        <div className="h-96 animate-pulse bg-muted rounded-xl" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState title="Error" description={error} />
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
          title="Listing Not Found"
          description="The listing you are trying to order does not exist."
        />
        <Button variant="outline" onClick={() => router.push("/browse")}>
          Back to Browse
        </Button>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Authentication Required"
          description="Please sign in to place an order."
        />
        <Button onClick={() => router.push("/sign-in")}>Sign In</Button>
      </div>
    );
  }

  const deliveryCharge = 0; // No delivery charge for now
  const subtotal = listing.price;
  const total = subtotal + deliveryCharge;

  return (
    <div className="min-h-screen bg-muted font-sans text-foreground">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-6">
          <Button
            variant="outline"
            onClick={() => router.push(`/browse/${listingId}`)}
          >
            ← Back to Listing
          </Button>
          <div className="flex items-center gap-2">
            <Badge className="px-2 py-1 rounded text-xs font-medium">
              {listing.isFeatured ? "Featured" : "Standard"}
            </Badge>
            <StatusBadge status={listing.status} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Listing Preview */}
          <div className="lg:col-span-1 space-y-6">
            <div className="relative aspect-square w-full rounded-xl bg-muted overflow-hidden">
              <img
                src={listing.images?.[0] || "/placeholder.svg"}
                alt={listing.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6">
              <h1 className="text-xl font-bold text-foreground mb-2">
                {listing.title}
              </h1>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {listing.description}
              </p>

              <div className="mt-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-sm font-medium">
                  {listing.sellerId?.name?.charAt(0) || "U"}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {listing.sellerId?.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{listing.location}</p>
                </div>
              </div>

              <div className="mt-4 p-4 rounded-xl bg-card border border-border">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Price
                </p>
                <p className="text-2xl font-bold text-foreground">
                  ${listing.price}
                </p>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mt-2">
                  Condition
                </p>
                <p className="text-sm text-foreground">
                  {listing.condition?.charAt(0).toUpperCase() +
                    listing.condition?.slice(1)}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Order Form */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-xl shadow-sm p-8">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-lg font-bold text-foreground">
                    Order Information
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Fill in your delivery details below
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-medium text-muted-foreground">
                    Order Total
                  </span>
                  <p className="text-lg font-bold text-foreground">
                    ${total.toFixed(2)}
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-foreground/80">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) =>
                        handleInputChange("fullName", e.target.value)
                      }
                      className="w-full h-10 rounded-md border border-input px-3 py-2 text-sm focus:ring-2 focus:ring-[#117A66] outline-none"
                      required
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-foreground/80">
                      Email
                    </label>
                    <input
                      type="email"
                      value={user.email}
                      readOnly
                      className="w-full h-10 rounded-md border border-input px-3 py-2 text-sm bg-muted focus:ring-2 focus:ring-[#117A66] outline-none"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-foreground/80">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        handleInputChange("phone", e.target.value)
                      }
                      placeholder="+880 1xxx xxxxxx"
                      className="w-full h-10 rounded-md border border-input px-3 py-2 text-sm focus:ring-2 focus:ring-[#117A66] outline-none"
                      required
                    />
                  </div>
                  <div className="space-y-3 md:col-span-2">
                    <label className="block text-sm font-medium text-foreground/80">
                      Street Address
                    </label>
                    <input
                      type="text"
                      value={formData.street}
                      onChange={(e) =>
                        handleInputChange("street", e.target.value)
                      }
                      placeholder="House, Road, Area"
                      className="w-full h-10 rounded-md border border-input px-3 py-2 text-sm focus:ring-2 focus:ring-[#117A66] outline-none"
                      required
                    />
                  </div>
                  <div className="space-y-3 md:col-span-1 lg:col-span-1">
                    <label className="block text-sm font-medium text-foreground/80">
                      City
                    </label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) =>
                        handleInputChange("city", e.target.value)
                      }
                      placeholder="Dhaka"
                      className="w-full h-10 rounded-md border border-input px-3 py-2 text-sm focus:ring-2 focus:ring-[#117A66] outline-none"
                      required
                    />
                  </div>
                  <div className="space-y-3 md:col-span-1 lg:col-span-1">
                    <label className="block text-sm font-medium text-foreground/80">
                      Postal Code (optional)
                    </label>
                    <input
                      type="text"
                      value={formData.postalCode}
                      onChange={(e) =>
                        handleInputChange("postalCode", e.target.value)
                      }
                      placeholder="1212"
                      className="w-full h-10 rounded-md border border-input px-3 py-2 text-sm focus:ring-2 focus:ring-[#117A66] outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-3 md:col-span-2">
                  <label className="block text-sm font-medium text-foreground/80">
                    Additional Instructions (optional)
                  </label>
                  <textarea
                    value={formData.additionalInstructions}
                    onChange={(e) =>
                      handleInputChange(
                        "additionalInstructions",
                        e.target.value,
                      )
                    }
                    placeholder="Any special delivery instructions..."
                    rows={3}
                    className="w-full h-24 rounded-md border border-input px-3 py-2 text-sm focus:ring-2 focus:ring-[#117A66] outline-none"
                  />
                </div>

                <div className="bg-card border border-border rounded-xl shadow-sm p-6 mt-8">
                  <h3 className="text-sm font-semibold text-foreground mb-4">
                    Order Summary
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">
                        Listing Price
                      </span>
                      <span className="text-sm font-medium text-foreground">
                        ${subtotal?.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">
                        Delivery Charge
                      </span>
                      <span className="text-sm font-medium text-foreground">
                        ${deliveryCharge?.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-border/70">
                      <span className="text-sm font-bold text-foreground">
                        Total
                      </span>
                      <span className="text-lg font-bold text-[#117A66]">
                        ${total?.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full h-12 bg-[#117A66] text-white hover:bg-[#0E5B4C] disabled:opacity-50"
                  >
                    {submitting
                      ? "Placing Order..."
                      : "Confirm Order & Place Order"}
                  </Button>
                </div>
              </form>
            </div>
          </div>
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
