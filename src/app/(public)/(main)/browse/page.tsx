import type { Metadata } from "next";
import { getPublicData } from "@/lib/actions/api/public";
import { EmptyState } from "@/components/ui/empty-state";
import { PackageSearch } from "lucide-react";
import type { Category, Listing } from "@/components/Home/types";
import BrowseFilters, { type ParsedFilters } from "./_components/browse-filters";
import { BrowseToolbar } from "./_components/browse-toolbar";
import { ListingGrid, type BrowseMeta } from "./_components/listing-grid";

export const metadata: Metadata = {
  title: "Browse Listings — Bechedaw.com",
  description:
    "Search and filter marketplace listings by keyword, category, condition, price and location. Find great deals from local sellers on Bechedaw.",
  openGraph: {
    title: "Browse Listings — Bechedaw.com",
    description:
      "Search and filter marketplace listings by keyword, category, condition, price and location. Find great deals from local sellers on Bechedaw.",
    type: "website",
    siteName: "Bechedaw.com",
  },
};

/** Condition values accepted by GET /api/v1/listings. */
const CONDITION_VALUES = new Set(["new", "like-new", "used", "refurbished"]);

/** Sort values accepted by GET /api/v1/listings (backend default: newest). */
const SORT_VALUES = new Set(["newest", "price_asc", "price_desc", "popular"]);

const DEFAULT_LIMIT = 12;
const MAX_LIMIT = 48;
const MAX_TEXT_LENGTH = 100;

/**
 * URL query parameters as provided by Next.js (a repeated parameter
 * arrives as an array — use the first value).
 */
type RawSearchParams = Record<string, string | string[] | undefined>;

function firstValue(value: string | string[] | undefined): string | undefined {
  return (Array.isArray(value) ? value[0] : value) ?? undefined;
}

function parseText(
  value: string | string[] | undefined,
  maxLength = MAX_TEXT_LENGTH
): string {
  return (firstValue(value)?.trim() ?? "").slice(0, maxLength);
}

/**
 * Validate a numeric query parameter. Returns "" (parameter omitted)
 * for anything that isn't a finite, non-negative number.
 */
function parsePrice(value: string | string[] | undefined): string {
  const raw = firstValue(value);
  if (!raw) return "";
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed >= 0 ? String(parsed) : "";
}

function parsePositiveInt(
  value: string | string[] | undefined,
  fallback: number,
  max?: number
): number {
  const raw = firstValue(value);
  if (!raw) return fallback;
  const parsed = Number(raw);
  if (!Number.isInteger(parsed) || parsed < 1) return fallback;
  if (max !== undefined && parsed > max) return fallback;
  return parsed;
}

/**
 * Parse and validate every filter parameter from the URL. Invalid or
 * missing values fall back to defaults instead of being forwarded to the
 * backend.
 */
function parseFilters(raw: RawSearchParams): ParsedFilters {
  const condition = parseText(raw.condition, 20);
  const sort = parseText(raw.sort, 20);

  return {
    q: parseText(raw.q),
    categoryId: parseText(raw.categoryId, 64),
    condition: CONDITION_VALUES.has(condition) ? condition : "",
    location: parseText(raw.location),
    minPrice: parsePrice(raw.minPrice),
    maxPrice: parsePrice(raw.maxPrice),
    sort: SORT_VALUES.has(sort) ? sort : "newest",
    page: parsePositiveInt(raw.page, 1),
    limit: parsePositiveInt(raw.limit, DEFAULT_LIMIT, MAX_LIMIT),
  };
}

/**
 * Build the backend query string. Parameter names mirror the existing
 * API contract exactly (q, categoryId, condition, location, minPrice,
 * maxPrice, sort, page, limit) — the backend performs all filtering,
 * sorting and pagination.
 */
function buildApiQuery(filters: ParsedFilters): string {
  const params = new URLSearchParams();

  if (filters.q) params.set("q", filters.q);
  if (filters.categoryId) params.set("categoryId", filters.categoryId);
  if (filters.condition) params.set("condition", filters.condition);
  if (filters.location) params.set("location", filters.location);
  if (filters.minPrice) params.set("minPrice", filters.minPrice);
  if (filters.maxPrice) params.set("maxPrice", filters.maxPrice);
  if (filters.sort !== "newest") params.set("sort", filters.sort);
  params.set("page", String(filters.page));
  params.set("limit", String(filters.limit));

  return params.toString();
}

interface ListingsPayload {
  success?: boolean;
  message?: string;
  data?: {
    listings?: unknown;
    meta?: Partial<BrowseMeta>;
  };
}

interface ListingsResult {
  listings: Listing[];
  meta: BrowseMeta;
  error: string | null;
}

function fallbackMeta(filters: ParsedFilters, total: number): BrowseMeta {
  return {
    page: filters.page,
    limit: filters.limit,
    total,
    totalPages: Math.max(1, Math.ceil(total / filters.limit)),
  };
}

/**
 * Extract listings + pagination metadata from the backend response,
 * validating the shape defensively instead of trusting it.
 */
function extractListings(
  payload: unknown,
  filters: ParsedFilters
): ListingsResult {
  if (!payload || typeof payload !== "object") {
    return {
      listings: [],
      meta: fallbackMeta(filters, 0),
      error: "Failed to load listings. Please try again.",
    };
  }

  const response = payload as ListingsPayload;

  if (response.success === false || !response.data) {
    return {
      listings: [],
      meta: fallbackMeta(filters, 0),
      error: response.message || "Failed to load listings. Please try again.",
    };
  }

  const { listings: rawListings, meta: rawMeta } = response.data;
  if (!Array.isArray(rawListings)) {
    return {
      listings: [],
      meta: fallbackMeta(filters, 0),
      error: "Failed to load listings. Please try again.",
    };
  }

  const listings = rawListings as Listing[];
  const total = typeof rawMeta?.total === "number" ? rawMeta.total : listings.length;

  const meta: BrowseMeta = {
    page: typeof rawMeta?.page === "number" ? rawMeta.page : filters.page,
    limit: typeof rawMeta?.limit === "number" ? rawMeta.limit : filters.limit,
    total,
    totalPages:
      typeof rawMeta?.totalPages === "number"
        ? rawMeta.totalPages
        : Math.max(1, Math.ceil(total / filters.limit)),
  };

  return { listings, meta, error: null };
}

/** Extract the category list; a failed category fetch is non-fatal. */
function extractCategories(payload: unknown): Category[] {
  if (!payload || typeof payload !== "object") return [];
  const response = payload as { success?: boolean; data?: unknown };
  if (response.success === false || !Array.isArray(response.data)) return [];
  return response.data as Category[];
}

/**
 * Browse Listings — Server Component.
 *
 * Reads the filter state from the URL, queries the existing public
 * backend API server-side (searching, filtering, sorting and
 * pagination all happen on the backend), and renders the results.
 * Interactive controls live in small Client Components that only
 * update the URL.
 *
 * Responsive layout:
 *  - ≥1024px: sticky filter sidebar + results column
 *  - <1024px: compact search row + "Filters" bottom sheet + chips
 */
export default async function BrowseListingsPage({
  searchParams,
}: PageProps<"/browse">) {
  const rawParams = await searchParams;
  const filters = parseFilters(rawParams);
  const apiQuery = buildApiQuery(filters);

  // Both endpoints are public (no auth required by the backend); fetch
  // them in parallel. Categories change rarely, so they get a short
  // data-cache lifetime; listings must always be fresh.
  const [listingsPayload, categoriesPayload]: [unknown, unknown] =
    await Promise.all([
      getPublicData(`/listings?${apiQuery}`).catch(() => null),
      getPublicData("/category", { revalidate: 300 }).catch(() => null),
    ]);

  const categories = extractCategories(categoriesPayload);
  const { listings, meta, error } = extractListings(listingsPayload, filters);

  return (
    <div className="min-h-screen bg-background">
      {/* Page header */}
      <header className="border-b border-border bg-card">
        <div className="container-page py-6 sm:py-8">
          <nav aria-label="Breadcrumb" className="mb-2 text-xs text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <a href="/" className="transition-colors hover:text-[#117A66]">
                  Home
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground" aria-current="page">
                Browse listings
              </li>
            </ol>
          </nav>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
            <div className="min-w-0">
              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Browse listings
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {error
                  ? "We couldn't load the latest listings."
                  : "Search, filter and sort pre-owned finds from verified local sellers."}
              </p>
            </div>
            {!error && (
              <p
                className="shrink-0 text-sm font-medium text-muted-foreground"
                aria-live="polite"
              >
                <span className="font-semibold text-foreground">
                  {meta.total.toLocaleString()}
                </span>{" "}
                {meta.total === 1 ? "result" : "results"}
              </p>
            )}
          </div>
        </div>
      </header>

      {/* Filters + results */}
      <div className="container-page py-6 lg:py-8">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[20rem_minmax(0,1fr)]">
          {/* Desktop filter rail */}
          <BrowseFilters categories={categories} filters={filters} />

          {/* Results column */}
          <div className="min-w-0">
            <BrowseToolbar filters={filters} categories={categories} />

            {error ? (
              <div className="rounded-xl border border-border bg-card p-6 shadow-e1">
                <EmptyState
                  icon={
                    <span className="inline-flex size-16 items-center justify-center rounded-full bg-muted text-muted-foreground/70">
                      <PackageSearch className="size-7" aria-hidden="true" />
                    </span>
                  }
                  title="Failed to load listings"
                  description={error}
                />
              </div>
            ) : (
              <ListingGrid listings={listings} meta={meta} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
