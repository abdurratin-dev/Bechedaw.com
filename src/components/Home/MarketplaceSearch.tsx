"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { getPublicData } from "@/lib/actions/api/public";
import { EmptyState } from "@/components/ui/empty-state";
import { ListingCard } from "./ListingCard";
import type { Listing } from "./types";

type Status = "idle" | "loading" | "done" | "error";

interface SearchResponse {
  success?: boolean;
  message?: string;
  data?: { listings?: Listing[]; meta?: { total?: number } } | Listing[];
}

function extractListings(payload: SearchResponse | null): Listing[] {
  if (!payload) return [];
  const data = payload.data;
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.listings)) return data.listings;
  return [];
}

/**
 * Marketplace search for the home page — queries the existing
 * GET /api/v1/listings?q= endpoint and renders results inline.
 */
export function MarketplaceSearch() {
  const [query, setQuery] = useState("");
  const [term, setTerm] = useState("");
  const [results, setResults] = useState<Listing[]>([]);
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();

    if (!q) {
      setStatus("error");
      setError("Type a product name or description to search for.");
      return;
    }

    setStatus("loading");
    setError("");
    setTerm(q);

    try {
      const res: SearchResponse = await getPublicData(
        `/listings?q=${q}&limit=12&sort=newest`
      );
      if (!res || res.success === false) {
        throw new Error(res?.message || "Search failed. Please try again.");
      }
      const list = extractListings(res);
      setResults(list);
      setTotal(res.data && !Array.isArray(res.data) ? (res.data.meta?.total ?? list.length) : list.length);
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong while searching.");
      setStatus("error");
    }
  };

  const clearSearch = () => {
    setQuery("");
    setTerm("");
    setResults([]);
    setTotal(0);
    setError("");
    setStatus("idle");
  };

  return (
    <section aria-labelledby="search-heading" className="border-b border-border/70 bg-muted/60 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <h2 id="search-heading" className="text-2xl font-bold text-foreground">
          Search the marketplace
        </h2>
        <p className="mt-2 text-muted-foreground">
          Find exactly what you&apos;re looking for — search by product name or description.
        </p>

        <form onSubmit={handleSearch} role="search" className="mt-6">
          <label htmlFor="marketplace-search" className="sr-only">
            Search listings
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/70"
                aria-hidden="true"
              />
              <input
                id="marketplace-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. laptop, sofa, bicycle"
                className="h-12 w-full rounded-full border border-border bg-card pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-all focus:border-[#117A66] focus:ring-2 focus:ring-[#117A66]/20"
              />
            </div>
            <button
              type="submit"
              disabled={status === "loading"}
              className="h-12 rounded-full bg-[#117A66] px-8 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0E5B4C] hover:shadow-md active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "loading" ? "Searching…" : "Search"}
            </button>
          </div>
        </form>

        {status === "error" && (
          <p role="alert" className="mx-auto mt-4 max-w-xl rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-left text-sm text-red-700">
            {error}
          </p>
        )}
      </div>

      {/* Results */}
      <div className="mx-auto mt-10 max-w-7xl">
        {status === "loading" && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-72 animate-pulse rounded-xl bg-muted" />
            ))}
          </div>
        )}

        {status === "done" && (
          <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h3 role="status" className="text-lg font-bold text-foreground">
                {total} result{total === 1 ? "" : "s"} for “{term}”
              </h3>
              <button
                type="button"
                onClick={clearSearch}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:border-[#117A66] hover:text-[#117A66]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                Clear search
              </button>
            </div>

            {results.length === 0 ? (
              <EmptyState
                title="No listings match your search"
                description="Try different keywords, or browse everything that's available."
              />
            ) : (
              <>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {results.map((listing) => (
                    <ListingCard key={listing._id} listing={listing} />
                  ))}
                </div>
                <div className="mt-8 text-center">
                  <Link
                    href="/browse"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground/80 transition-all hover:border-[#117A66] hover:text-[#117A66]"
                  >
                    Browse all listings
                    <Search className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </section>
  );
}
