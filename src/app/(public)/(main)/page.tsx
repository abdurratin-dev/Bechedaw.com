import type { Metadata } from "next";
import { getPublicData } from "@/lib/actions/api/public";
import HeroSection, { type HeroItem } from "@/components/Home/hero";
import { MarketplaceSearch } from "@/components/Home/MarketplaceSearch";
import PopularCategories from "@/components/Home/PopularCategories";
import FeaturedListings from "@/components/Home/FeaturedListings";
import TrustBadges from "@/components/Home/TrustBadges";
import HowItWorks from "@/components/Home/HowItWorks";
import SellerCTA from "@/components/Home/SellerCTA";
import Footer from "@/components/layout/footer";
import type { Category, Listing } from "@/components/Home/types";

export const metadata: Metadata = {
  title: "Bechedaw.com — Community Buy & Sell Marketplace",
  description:
    "Discover great deals from local sellers or list your own items for sale. Bechedaw connects buyers and sellers in one trusted community marketplace.",
  openGraph: {
    title: "Bechedaw.com — Community Buy & Sell Marketplace",
    description:
      "Discover great deals from local sellers or list your own items for sale. Bechedaw connects buyers and sellers in one trusted community marketplace.",
    type: "website",
    siteName: "Bechedaw.com",
  },
};

export const revalidate = 300;

interface ListPayload {
  success?: boolean;
  data?: { listings?: unknown; meta?: { total?: number } } | Listing[];
}

interface CatPayload {
  success?: boolean;
  data?: unknown;
}

function extractListings(payload: ListPayload | null): Listing[] {
  if (!payload || payload.success === false) return [];
  const data = payload.data;
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.listings)) return data.listings as Listing[];
  return [];
}

function extractCategories(payload: CatPayload | null): Category[] {
  if (!payload || payload.success === false || !Array.isArray(payload.data)) return [];
  return (payload.data as Category[]).filter((cat) => cat.isActive !== false);
}

async function fetchPublic(path: string) {
  try {
    return await getPublicData(path);
  } catch {
    return null;
  }
}

export default async function HomePage() {
  const [catRes, lstRes] = await Promise.all([
    fetchPublic("/category"),
    fetchPublic("/listings?sort=newest&limit=8"),
  ]);

  const catPayload = catRes as CatPayload | null;
  const lstPayload = lstRes as ListPayload | null;

  const categories = extractCategories(catPayload);
  const listings = extractListings(lstPayload);

  const categoriesError = catPayload == null || catPayload.success === false;
  const listingsError = lstPayload == null || lstPayload.success === false;

  const heroItems: HeroItem[] = listings.slice(0, 3).map((listing) => ({
    image: listing.images?.[0] ?? null,
    title: listing.title,
    price: listing.price,
  }));

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <HeroSection items={heroItems} />
      <MarketplaceSearch />
      <PopularCategories categories={categories} error={categoriesError} />
      <FeaturedListings listings={listings} error={listingsError} />
      <HowItWorks />
      <TrustBadges />
      <SellerCTA />
      <Footer />
    </div>
  );
}
