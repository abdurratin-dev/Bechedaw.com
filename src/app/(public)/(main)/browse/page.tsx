"use client";

import { useState, useEffect } from "react";
import { getUserData } from "@/lib/actions/api/user/api";
import { StatusBadge } from "@/components/ui/status-badge";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import Link from "next/link";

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
  sellerId: { _id: string; name: string };
  createdAt: string;
}

interface Category {
  _id: string;
  name: string;
  isActive: boolean;
}

interface BrowseData {
  listings: Listing[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export default function BrowseListingsPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [meta, setMeta] = useState<{ page: number; limit: number; total: number; totalPages: number } | null>(null);

  // Filter state
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [conditionFilter, setConditionFilter] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [sortFilter, setSortFilter] = useState("newest");
  const [page, setPage] = useState(1);

  const conditions = [
    { value: "new", label: "New" },
    { value: "like-new", label: "Like New" },
    { value: "used", label: "Used" },
    { value: "refurbished", label: "Refurbished" },
  ];

  const sortOptions = [
    { value: "newest", label: "Newest First" },
    { value: "createdAt_asc", label: "Oldest First" },
    { value: "price_asc", label: "Price: Low to High" },
    { value: "price_desc", label: "Price: High to Low" },
    { value: "popular", label: "Most Popular" },
  ];

  useEffect(() => {
    fetchCategories();
    fetchListings();
  }, [search, categoryFilter, conditionFilter, minPrice, maxPrice, locationFilter, sortFilter, page]);

  async function fetchCategories() {
    try {
      const response: any = await getUserData("/category");
      setCategories(response.data || []);
    } catch (err: any) {
      console.warn("Failed to fetch categories:", err.message);
    }
  }

  async function fetchListings() {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (search) params.set("q", search);
      if (categoryFilter) params.set("categoryId", categoryFilter);
      if (conditionFilter) params.set("condition", conditionFilter);
      if (minPrice) params.set("minPrice", minPrice);
      if (maxPrice) params.set("maxPrice", maxPrice);
      if (locationFilter) params.set("location", locationFilter);
      params.set("sort", sortFilter);
      params.set("page", String(page));
      params.set("limit", "12");

      const response: any = await getUserData(`/listings?${params.toString()}`);
      setListings(response.data.listings);
      setMeta(response.data.meta);
    } catch (err: any) {
      setError(err.message || "Failed to load listings");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-64 animate-pulse bg-gray-200 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState title="Failed to load listings" description={error || "An error occurred while loading listings."} />
      </div>
    );
  }

  const listingList: Listing[] = listings || [];
  const totalPages = meta?.totalPages || 1;
  const currentPage = meta?.page || 1;

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Browse Listings</h1>
              <p className="text-sm text-gray-600 mt-1">
                Find great deals on {listingList.length} items from local sellers.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={sortFilter}
                onChange={(e) => {
                  setSortFilter(e.target.value);
                  setPage(1);
                }}
                className="h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="flex flex-col">
              <label className="text-xs font-medium text-gray-600 mb-1">Search</label>
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-xs font-medium text-gray-600 mb-1">Category</label>
              <select
                value={categoryFilter}
                onChange={(e) => {
                  setCategoryFilter(e.target.value);
                  setPage(1);
                }}
                className="h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col">
              <label className="text-xs font-medium text-gray-600 mb-1">Condition</label>
              <select
                value={conditionFilter}
                onChange={(e) => {
                  setConditionFilter(e.target.value);
                  setPage(1);
                }}
                className="h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
              >
                <option value="">All Conditions</option>
                {conditions.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col">
              <label className="text-xs font-medium text-gray-600 mb-1">Location</label>
              <input
                type="text"
                placeholder="City, area..."
                value={locationFilter}
                onChange={(e) => {
                  setLocationFilter(e.target.value);
                  setPage(1);
                }}
                className="h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="text-xs font-medium text-gray-600 mb-1">Min Price</label>
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => {
                  setMinPrice(e.target.value);
                  setPage(1);
                }}
                className="h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-xs font-medium text-gray-600 mb-1">Max Price</label>
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(e.target.value);
                  setPage(1);
                }}
                className="h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
              />
            </div>
          </div>

          <div className="flex items-end gap-3">
            <Button
              onClick={() => {
                setSearch("");
                setCategoryFilter("");
                setConditionFilter("");
                setMinPrice("");
                setMaxPrice("");
                setLocationFilter("");
                setPage(1);
              }}
              variant="outline"
            >
              Clear Filters
            </Button>
          </div>
        </div>
      </div>

      {/* Listings Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {listingList.length === 0 ? (
          <EmptyState
            title="No listings found"
            description="Try adjusting your search or filter criteria."
            icon={<div className="h-16 w-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">🔍</div>}
          />
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">
                {listingList.length} listing{listingList.length !== 1 ? "s" : ""} found
              </h2>
              <p className="text-sm text-gray-600">
                Page {currentPage} of {totalPages}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {listingList.map((listing) => (
                <div key={listing._id} className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow group">
                  <div className="aspect-square w-full rounded-t-xl bg-gray-100 overflow-hidden relative">
                    <img
                      src={listing.images?.[0] || "/placeholder.svg"}
                      alt={listing.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                    <div className="absolute top-2 right-2">
                      <StatusBadge status={listing.status} />
                    </div>
                    {listing.isFeatured && (
                      <div className="absolute top-2 left-2 bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded">
                        Featured
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-base font-bold text-gray-900 group-hover:text-[#1A7A6D] truncate">
                        {listing.title}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                      {listing.description}
                    </p>
                    <div className="flex items-center gap-4 mb-3">
                      <span className="text-lg font-bold text-gray-900">${listing.price}</span>
                      <span className="text-xs font-medium text-gray-500">
                        {listing.condition.charAt(0).toUpperCase() + listing.condition.slice(1)}
                      </span>
                      <span className="text-xs font-medium text-gray-500">{listing.location}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">{listing.views} views</span>
                      <Link
                        href={`/browse/${listing._id}`}
                        className="text-sm font-medium text-[#1A7A6D] hover:text-[#1A7A6D]/80 hover:underline"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex items-center justify-between">
                <div className="flex -space-x-px">
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={currentPage === 1}
                    onClick={() => setPage(currentPage - 1)}
                  >
                    Previous
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={currentPage >= totalPages}
                    onClick={() => setPage(currentPage + 1)}
                  >
                    Next
                  </Button>
                </div>
                <div className="text-sm text-gray-600">
                  Page {currentPage} of {totalPages} &nbsp;|&nbsp; {meta?.total || 0} total listings
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}