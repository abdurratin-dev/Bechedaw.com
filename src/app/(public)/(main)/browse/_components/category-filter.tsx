"use client";

import type { Category } from "@/components/Home/types";
import { useFilterNavigation } from "./url-filter-state";

interface CategoryFilterProps {
  categories: Category[];
  value: string;
}

/**
 * Category dropdown — options come from GET /api/v1/category; selecting
 * one pushes `categoryId` to the URL, choosing "All Categories" removes it.
 */
export function CategoryFilter({ categories, value }: CategoryFilterProps) {
  const { applyFilters, isPending } = useFilterNavigation();

  // The URL may reference a category that is no longer in the list —
  // surface it honestly instead of silently showing "All Categories".
  const unknownCategory =
    value !== "" && !categories.some((cat) => cat._id === value);

  return (
    <div className="flex flex-col">
      <label
        htmlFor="browse-category"
        className="text-xs font-medium text-muted-foreground mb-1"
      >
        Category
      </label>
      <select
        id="browse-category"
        value={value}
        onChange={(e) => applyFilters({ categoryId: e.target.value || null })}
        aria-busy={isPending}
        className={`h-10 rounded-md border border-input px-3 py-2 text-sm focus:ring-2 focus:ring-[#117A66] outline-none ${
          isPending ? "opacity-70" : ""
        }`}
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat._id} value={cat.name}>
            {cat.name}
          </option>
        ))}
        {unknownCategory && (
          <option value={value}>Selected category (unavailable)</option>
        )}
      </select>
    </div>
  );
}
