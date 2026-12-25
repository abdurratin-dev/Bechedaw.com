
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  AlertCircle,
  FileText,
  ImageIcon,
  MapPin,
  PackagePlus,
  Tag,
  Loader2,
  Coins,
} from "lucide-react";

import {
  createSellerData,
  getSellerData,
} from "@/lib/actions/api/seller/api";

import { ImageUploader } from "@/components/ui/image-uploader";
import { Button } from "@/components/ui/button";
import { ListingRow } from "../page";

export interface ICategory {
  createdAt: string;
  description: string;
  image: string;
  isActive: boolean;
  name: string;
  updatedAt: string;
  __v: number;
  _id: string;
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

export default function CreateListingPage({
  listings,
}: {
  listings: ListingRow;
}) {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [condition, setCondition] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [images, setImages] = useState<string[]>([]);

  const [loading, setLoading] = useState(false);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [categoryError, setCategoryError] = useState<string | null>(null);
  const [categories, setCategories] = useState<ICategory[]>([]);

  // Fetch categories
  useEffect(() => {
    let isMounted = true;

    const fetchCategories = async () => {
      try {
        const response = await getSellerData("/category");

        if (isMounted) {
          setCategories(
            Array.isArray(response?.data) ? response.data : []
          );
        }
      } catch {
        if (isMounted) {
          setCategoryError("Unable to load categories. Please try again.");
        }
      } finally {
        if (isMounted) {
          setCategoriesLoading(false);
        }
      }
    };

    fetchCategories();

    return () => {
      isMounted = false;
    };
  }, []);

  // Submit listing
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError(null);

    if (Number(price) <= 0 || !Number.isFinite(Number(price))) {
      setError("Please enter a valid price.");
      return;
    }

    setLoading(true);

    try {
      await createSellerData("/seller/listings", {
        title,
        description,
        categoryId,
        condition,
        price: Number(price),
        location,
        images,
      });

      router.push("/dashboard/seller/listings");
      router.refresh();
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to create listing. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-10">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <PackagePlus size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              {listings ? "Edit Listing" : "Create Listing"}
            </h1>

            <p className="mt-1 text-sm text-muted-foreground">
              Add your product details and make it available to buyers.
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

      {/* Error Message */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-destructive/20 bg-destructive/10 p-4"
        >
          <AlertCircle
            size={19}
            className="mt-0.5 shrink-0 text-destructive"
          />
          <div>
            <p className="text-sm font-semibold text-destructive">
              Something went wrong
            </p>
            <p className="mt-1 text-sm text-destructive/90">{error}</p>
          </div>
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
                Provide basic information about your product.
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
                placeholder="e.g. Apple MacBook Pro M2"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={inputClass}
                required
                maxLength={120}
              />

              <p className="text-xs text-muted-foreground">
                Use a clear and descriptive product title.
              </p>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label htmlFor="description" className={labelClass}>
                Description <span className="text-destructive">*</span>
              </label>

              <textarea
                id="description"
                placeholder="Describe your product, its features, condition and other important details..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="min-h-36 w-full resize-y rounded-lg border border-input bg-background px-3.5 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/15"
                required
                maxLength={2000}
              />

              <div className="flex justify-end">
                <span className="text-xs text-muted-foreground">
                  {description.length}/2000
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
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className={`${inputClass} appearance-none pl-10`}
                    required
                    disabled={categoriesLoading || categories.length === 0}
                  >
                    <option value="">
                      {categoriesLoading
                        ? "Loading categories..."
                        : "Select category"}
                    </option>

                    {categories.map((cat) => (
                      <option key={cat._id} value={cat._id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                {categoryError && (
                  <p className="text-xs text-destructive">
                    {categoryError}
                  </p>
                )}

                {!categoriesLoading &&
                  !categoryError &&
                  categories.length === 0 && (
                    <p className="text-xs text-muted-foreground">
                      No categories are currently available.
                    </p>
                  )}
              </div>

              <div className="space-y-2">
                <label htmlFor="condition" className={labelClass}>
                  Product Condition <span className="text-destructive">*</span>
                </label>

                <select
                  id="condition"
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  className={inputClass}
                  required
                >
                  <option value="">Select condition</option>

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
                Set your asking price and product location.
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
                  placeholder="Enter price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className={`${inputClass} pl-9`}
                  required
                />
              </div>

              <p className="text-xs text-muted-foreground">
                Enter the price in Bangladeshi Taka (৳).
              </p>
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
                  placeholder="City, area"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className={`${inputClass} pl-10`}
                  required
                />
              </div>

              <p className="text-xs text-muted-foreground">
                Mention where buyers can find the product.
              </p>
            </div>
          </div>
        </section>

        {/* Product Images */}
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
                Upload clear images of your product.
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

            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-muted-foreground">
                You can upload up to 8 product images.
              </p>

              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                {images.length}/8 Images
              </span>
            </div>
          </div>
        </section>

        {/* Form Actions */}
        <div className="flex flex-col-reverse gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <p className="text-xs text-muted-foreground">
            Fields marked with <span className="text-destructive">*</span> are
            required.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => router.push("/dashboard/seller/listings")}
              disabled={loading}
              className="h-11 rounded-lg border border-border px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>

            <Button
              type="submit"
              disabled={loading || categoriesLoading || !!categoryError}
              className="h-11 min-w-40 gap-2 rounded-lg"
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <PackagePlus size={17} />
                  Create Listing
                </>
              )}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
