"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  getSellerData,
  updateSellerData,
  deleteSellerData,
} from "@/lib/actions/api/seller/api";
import { ImageUploader } from "@/components/ui/image-uploader";
import { Button } from "@/components/ui/button";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { getUserData } from "@/lib/actions/api/user/api";
import { CategoryRow } from "@/app/dashboard/admin/categories/page";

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

export default function EditListingPage({ params }:{params : Promise<{
  id : string
}>}) {
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [listingId, setListingId] = useState("");
  const [category,setCategory] = useState<CategoryRow[]>([]);
  const router = useRouter();

  useEffect(() => {
    const getId = async () => {
      const { id } = await params;
      setListingId(id);
    };
    getId();
  }, [params]);

  useEffect(() => {
    fetchListing();
  }, [listingId]);

  async function fetchListing() {
    let data 
    try {
      const response: any = await getSellerData(
        `/seller/listings/${listingId}`,
      );
      if (!Array.isArray(response.data)) {
        setListing(response.data);
        setImages(response.data.images || []);
      }
      const category = await getUserData("/category")
      setCategory(category.data)
      data = response.data
    } catch (err: any) {
      setError(err.message || "Failed to load listing");
    } finally {
      if (!Array.isArray(data)) {
        setLoading(false);
      }
    }
  }

  async function updateField(field: keyof Listing, value: string | number) {
    if (!listing) return;
    setListing({ ...listing, [field]: value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!listing) return;
    try {
      const response = await updateSellerData(`/seller/listings/${listing._id}`, {
        title: listing.title,
        description: listing.description,
        categoryId: listing.categoryId,
        condition: listing.condition,
        price: listing.price,
        location: listing.location,
        images,
      });
      console.log(response);
      // router.push("/dashboard/seller/listings");
    } catch (err: any) {
      setError(err.message || "Failed to update listing");
    }
  }

  // async function handleDelete() {
  //   if (!listing) return;
  //   try {
  //     await deleteSellerData(`/seller/listings/${listing.id}`);
  //     router.push("/dashboard/seller/listings");
  //   } catch (err: any) {
  //     setError(err.message || "Failed to delete listing");
  //   } finally {
  //     setConfirmOpen(false);
  //   }
  // }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <LoadingSkeleton className="h-8 w-3/4" />
        <div className="h-96 animate-pulse bg-gray-200 rounded-xl" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Failed to load listing"
          description={error || "An error occurred."}
        />
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Listing Not Found"
          description="The listing could not be found."
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 max-w-3xl mx-auto">
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Edit Listing</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-900">Title</label>
            <input
              type="text"
              value={listing.title}
              onChange={(e) => updateField("title", e.target.value)}
              className="w-full h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
              required
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-900">
              Description
            </label>
            <textarea
              value={listing.description}
              onChange={(e) => updateField("description", e.target.value)}
              className="w-full h-32 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
              required
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-900">
              Category
            </label>
            <select
              value={listing.categoryId}
              onChange={(e) => updateField("categoryId", e.target.value)}
              className="w-full h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
              required
            >
              {
                category.map((cat)=>
                  <option key={cat._id} value={cat.name}>{cat.name}</option>
                )
              }
            </select>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-900">
              Condition
            </label>
            <select
              value={listing.condition}
              onChange={(e) => updateField("condition", e.target.value)}
              className="w-full h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
              required
            >
              <option value="new">New</option>
              <option value="like-new">Like New</option>
              <option value="used">Used</option>
              <option value="refurbished">Refurbished</option>
            </select>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-900">Price</label>
            <input
              type="number"
              value={String(listing.price)}
              onChange={(e) =>
                updateField("price", parseFloat(e.target.value) || 0)
              }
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
              value={listing.location}
              onChange={(e) => updateField("location", e.target.value)}
              className="w-full h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
              required
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-900">
              Product Images
            </label>
            <ImageUploader value={images} maxFiles={8} onChange={setImages} />
          </div>

          <div className="mt-8 flex justify-end gap-2">
            <Button
              variant="outline"
              type="button"
              onClick={() => router.back()}
            >
              Cancel
            </Button>
            <Button type="submit">Update Listing</Button>
          </div>
        </form>

        {/* <ConfirmDialog
          open={confirmOpen}
          onClose={() => setConfirmOpen(false)}
          onConfirm={handleDelete}
          title="Delete Listing"
          description={`Are you sure you want to delete "${listing.title}"? This cannot be undone.`}
          confirmLabel="Delete"
          confirmVariant="danger"
        /> */}
      </div>
    </div>
  );
}
