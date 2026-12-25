
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getSellerData,
  updateSellerData,
} from "@/lib/actions/api/seller/api";
import { getUserData } from "@/lib/actions/api/user/api";
import { ImageUploader } from "@/components/ui/image-uploader";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  AlertCircle,
  FileText,
  ImageIcon,
  MapPin,
  Tag,
  Loader2,
  Coins,
  Package,
  CheckCircle2,
} from "lucide-react";
import { CategoryRow } from "@/app/dashboard/admin/categories/page";
import EditListingSkeleton from "@/components/skeleton/seller-dashboard/editListing";

interface Listing {
  _id: string;
  title: string;
  description: string;
  categoryId: string;
  condition: string;
  price: number;
  location: string;
  images: string[];
  status: string;
}

const conditions = [
  { value: "new", label: "New" },
  { value: "like-new", label: "Like New" },
  { value: "used", label: "Used" },
  { value: "refurbished", label: "Refurbished" },
];

const inputClass =
  "w-full h-11 rounded-lg border border-input bg-background px-3.5 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/15";

const labelClass = "text-sm font-semibold text-foreground";

export default function EditListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();

  const [listing, setListing] = useState<Listing | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [category, setCategory] = useState<CategoryRow[]>([]);

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    let active = true;

    const loadData = async () => {
      try {
        const { id } = await params;

        const [listingResponse, categoryResponse] = await Promise.all([
          getSellerData(`/seller/listings/${id}`),
          getUserData("/category"),
        ]);

        if (!active) return;

        const listingData = listingResponse?.data;

        if (!listingData || Array.isArray(listingData)) {
          throw new Error("Listing not found.");
        }

        setListing(listingData);
        setImages(listingData.images || []);

        setCategory(
          Array.isArray(categoryResponse?.data)
            ? categoryResponse.data
            : []
        );
      } catch (err: unknown) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load listing."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      active = false;
    };
  }, [params]);

  const updateField = (
    field: keyof Listing,
    value: string | number
  ) => {
    if (!listing) return;

    setListing((prev) =>
      prev ? { ...prev, [field]: value } : prev
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!listing) return;

    setError(null);
    setSuccess(false);

    if (!Number.isFinite(listing.price) || listing.price <= 0) {
      setError("Please enter a valid price.");
      return;
    }

    setUpdating(true);

    try {
      await updateSellerData(`/seller/listings/${listing._id}`, {
        title: listing.title,
        description: listing.description,
        categoryId: listing.categoryId,
        condition: listing.condition,
        price: listing.price,
        location: listing.location,
        images,
      });

      setSuccess(true);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to update listing."
      );
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <EditListingSkeleton />
    );
  }

  if (error && !listing) {
    return (
      <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-border bg-card p-8 text-center">
        <AlertCircle size={36} className="mb-3 text-destructive" />
        <h2 className="text-lg font-semibold text-foreground">
          Failed to load listing
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">{error}</p>
        <Button
          className="mt-5"
          onClick={() => router.push("/dashboard/seller/listings")}
        >
          Back to Listings
        </Button>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-border bg-card p-8 text-center">
        <Package size={36} className="mb-3 text-muted-foreground" />
        <h2 className="text-lg font-semibold text-foreground">
          Listing Not Found
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The listing could not be found.
        </p>
        <Button
          className="mt-5"
          onClick={() => router.push("/dashboard/seller/listings")}
        >
          Back to Listings
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Package size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Edit Listing
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Update your product information and listing details.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => router.push("/dashboard/seller/listings")}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted"
        >
          <ArrowLeft size={16} />
          Back to Listings
        </button>
      </div>

      {/* Alerts */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-destructive/20 bg-destructive/10 p-4"
        >
          <AlertCircle size={19} className="mt-0.5 text-destructive" />
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {success && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/10 p-4"
        >
          <CheckCircle2 size={19} className="text-primary" />
          <p className="text-sm font-medium text-primary">
            Listing updated successfully!
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Product Information */}
        <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div className="flex items-center gap-3 border-b border-border px-5 py-5 sm:px-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <FileText size={20} />
            </div>
            <div>
              <h2 className="font-semibold text-foreground">
                Product Information
              </h2>
              <p className="text-xs text-muted-foreground">
                Update your product details.
              </p>
            </div>
          </div>

          <div className="space-y-5 p-5 sm:p-7">
            {/* Title */}
            <div className="space-y-2">
              <label htmlFor="title" className={labelClass}>
                Product Title <span className="text-destructive">*</span>
              </label>
              <input
                id="title"
                type="text"
                value={listing.title}
                onChange={(e) => updateField("title", e.target.value)}
                className={inputClass}
                required
                maxLength={120}
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label htmlFor="description" className={labelClass}>
                Description <span className="text-destructive">*</span>
              </label>
              <textarea
                id="description"
                value={listing.description}
                onChange={(e) =>
                  updateField("description", e.target.value)
                }
                className="min-h-36 w-full resize-y rounded-lg border border-input bg-background px-3.5 py-3 text-sm text-foreground outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/15"
                required
                maxLength={2000}
              />
              <div className="flex justify-end">
                <span className="text-xs text-muted-foreground">
                  {listing.description.length}/2000
                </span>
              </div>
            </div>

            {/* Category & Condition */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="category" className={labelClass}>
                  Category <span className="text-destructive">*</span>
                </label>

                <div className="relative">
                  <Tag
                    size={17}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <select
                    id="category"
                    value={listing.categoryId}
                    onChange={(e) =>
                      updateField("categoryId", e.target.value)
                    }
                    className={`${inputClass} appearance-none pl-10`}
                    required
                  >
                    <option value="">Select category</option>
                    {category.map((cat) => (
                      <option key={cat._id} value={cat._id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="condition" className={labelClass}>
                  Product Condition <span className="text-destructive">*</span>
                </label>
                <select
                  id="condition"
                  value={listing.condition}
                  onChange={(e) =>
                    updateField("condition", e.target.value)
                  }
                  className={inputClass}
                  required
                >
                  {conditions.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing & Location */}
        <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div className="flex items-center gap-3 border-b border-border px-5 py-5 sm:px-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Coins size={20} />
            </div>
            <div>
              <h2 className="font-semibold text-foreground">
                Pricing & Location
              </h2>
              <p className="text-xs text-muted-foreground">
                Manage your asking price and location.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-7">
            {/* Price */}
            <div className="space-y-2">
              <label htmlFor="price" className={labelClass}>
                Price <span className="text-destructive">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted-foreground">
                  ৳
                </span>
                <input
                  id="price"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={String(listing.price)}
                  onChange={(e) =>
                    updateField("price", Number(e.target.value))
                  }
                  className={`${inputClass} pl-9`}
                  required
                />
              </div>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <label htmlFor="location" className={labelClass}>
                Location <span className="text-destructive">*</span>
              </label>
              <div className="relative">
                <MapPin
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  id="location"
                  type="text"
                  value={listing.location}
                  onChange={(e) =>
                    updateField("location", e.target.value)
                  }
                  className={`${inputClass} pl-10`}
                  required
                />
              </div>
            </div>
          </div>
        </section>

        {/* Images */}
        <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div className="flex items-center gap-3 border-b border-border px-5 py-5 sm:px-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <ImageIcon size={20} />
            </div>
            <div>
              <h2 className="font-semibold text-foreground">
                Product Images
              </h2>
              <p className="text-xs text-muted-foreground">
                Manage your product photos.
              </p>
            </div>
          </div>

          <div className="space-y-3 p-5 sm:p-7">
            <div className="rounded-xl border border-dashed border-border bg-muted/20 p-4 sm:p-5">
              <ImageUploader
                value={images}
                maxFiles={8}
                onChange={setImages}
                accept="image/*"
              />
            </div>

            <div className="flex justify-end">
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                {images.length}/8 Images
              </span>
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <p className="text-xs text-muted-foreground">
            Fields marked with <span className="text-destructive">*</span> are
            required.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => router.push("/dashboard/seller/listings")}
              disabled={updating}
              className="h-11 rounded-lg border border-border px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted disabled:opacity-50"
            >
              Cancel
            </button>

            <Button
              type="submit"
              disabled={updating}
              className="h-11 min-w-40 gap-2 rounded-lg"
            >
              {updating ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <CheckCircle2 size={17} />
                  Update Listing
                </>
              )}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
