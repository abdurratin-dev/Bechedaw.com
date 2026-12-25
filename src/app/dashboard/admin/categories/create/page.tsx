"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { postAdminData } from "@/lib/actions/api/admin/api";
import { ImageUploader } from "@/components/ui/image-uploader";
import { Button } from "@/components/ui/button";

const NAME_MAX = 100;
const DESCRIPTION_MAX = 500;

export default function CreateCategoryPage() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  // ImageUploader works with string[]; a category stores a single image URL.
  const [images, setImages] = useState<string[]>([]);
  const [isActive, setIsActive] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Mirror the backend rules (category.model.ts) so bad input never leaves the client.
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError("Category name is required");
      return;
    }
    if (trimmedName.length > NAME_MAX) {
      setError(`Category name cannot exceed ${NAME_MAX} characters`);
      return;
    }
    if (description.trim().length > DESCRIPTION_MAX) {
      setError(`Description cannot exceed ${DESCRIPTION_MAX} characters`);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await postAdminData("/category", {
        name: trimmedName,
        description: description.trim(),
        ...(images[0] ? { image: images[0] } : {}),
        isActive,
      });

      // postAdminData returns the parsed body regardless of HTTP status.
      if (!response?.success) {
        // 409 → "Category name already exists"; 400 → mongoose detail in `error`.
        setError(response?.error || response?.message || "Failed to create category");
        return;
      }

      router.push("/dashboard/admin/categories");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create category");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-3xl mx-auto">
      <div className="bg-card border border-border rounded-xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <Link
            href="/dashboard/admin/categories"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted-foreground hover:bg-muted"
            aria-label="Back to categories"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <h2 className="text-xl font-bold text-foreground">Create Category</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label htmlFor="category-name" className="text-sm font-medium text-foreground">
                Name <span className="text-red-500">*</span>
              </label>
              <span className="text-xs text-muted-foreground/70">
                {name.length}/{NAME_MAX}
              </span>
            </div>
            <input
              id="category-name"
              type="text"
              placeholder="e.g. Electronics"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={NAME_MAX}
              className="w-full h-10 rounded-md border border-input px-3 py-2 text-sm focus:ring-2 focus:ring-[#117A66] outline-none"
              required
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label htmlFor="category-description" className="text-sm font-medium text-foreground">
                Description
              </label>
              <span className="text-xs text-muted-foreground/70">
                {description.length}/{DESCRIPTION_MAX}
              </span>
            </div>
            <textarea
              id="category-description"
              placeholder="What does this category include? (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={DESCRIPTION_MAX}
              className="w-full h-32 rounded-md border border-input px-3 py-2 text-sm focus:ring-2 focus:ring-[#117A66] outline-none"
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-foreground">Image</label>
            <p className="text-xs text-muted-foreground">Optional cover image for the category (one image).</p>
            <ImageUploader
              value={images}
              maxFiles={1}
              onChange={setImages}
              accept="image/*"
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-foreground">Status</label>
            <label className="flex items-center gap-2 text-sm text-foreground/80">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="h-4 w-4 rounded border-input text-[#117A66] focus:ring-[#117A66]"
              />
              Active — visible to sellers and buyers
            </label>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
              {error}
            </div>
          )}

          <div className="mt-8 flex items-center justify-end gap-3">
            <Link href="/dashboard/admin/categories">
              <Button type="button" variant="outline" disabled={loading}>
                Cancel
              </Button>
            </Link>
            <Button type="submit" disabled={loading}>
              {loading ? "Creating..." : "Create Category"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
