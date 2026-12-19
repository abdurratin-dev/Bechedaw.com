"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSellerData } from "@/lib/actions/api/seller/api";
import { ImageUploader } from "@/components/ui/image-uploader";
import { Button } from "@/components/ui/button";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { ListingRow } from "../page";

export default function CreateListingPage({
  listings,
}: {
  listings: ListingRow;
}) {
  const [title, setTitle] = useState("gdd");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [condition, setCondition] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const conditions = [
    { value: "new", label: "New" },
    { value: "like-new", label: "Like New" },
    { value: "used", label: "Used" },
    { value: "refurbished", label: "Refurbished" },
  ];

  const categories = [
    { id: "electronics", name: "Electronics" },
    { id: "furniture", name: "Furniture" },
    { id: "vehicles", name: "Vehicles" },
    { id: "books", name: "Books" },
    { id: "fashion", name: "Fashion" },
    { id: "home-appliances", name: "Home Appliances" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    const router = useRouter();
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await createSellerData("/seller/listings", {
        title,
        description,
        categoryId,
        condition,
        price: parseFloat(price),
        location,
        images,
      });
    } catch (err: any) {
      setError(err.message || "Failed to create listing");
    } finally {
      setLoading(false);
      router.push("/dashboard/seller/listings");
    }
  };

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
        <EmptyState
          title="Failed to load listing form"
          description={error || "An error occurred."}
        />
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-6 max-w-3xl mx-auto">
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">
          {listings ? "Edit Listing" : "Create Listing"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-900">Title</label>
            <input
              type="text"
              placeholder="Product title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
              }}
              className="w-full h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
              required
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-900">
              Description
            </label>
            <textarea
              placeholder="Describe your product..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full h-32 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
              required
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-900">
              Category
            </label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
              required
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-900">
              Condition
            </label>
            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              className="w-full h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
              required
            >
              <option value="">Select condition</option>
              {conditions.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-900">Price</label>
            <input
              type="number"
              placeholder="0.00"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
              required
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-900">
              Location
            </label>
            <input
              type="text"
              placeholder="City, area"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
              required
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-900">
              Product Images
            </label>
            <ImageUploader
              value={images}
              maxFiles={8}
              onChange={setImages}
              accept="image/*"
            />
          </div>

          <div className="mt-8 flex justify-end">
            <Button type="submit" disabled={loading}>
              {loading ? "Creating..." : "Create Listing"}
            </Button>
          </div>
        </form>

        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
            {error}
          </div>
        )}
      </div>
    </div>
  );
}
