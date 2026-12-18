import FeaturedListings from "@/components/Home/FeaturedListings";
import HeroSection from "@/components/Home/hero";
import PopularCategories from "@/components/Home/PopularCategories";
import TrustBadges from "@/components/Home/TrustBadges";


export default function HomePage() {
  return (
    <main className="min-h-screen bg-white font-sans text-gray-900">
      <HeroSection />
      <TrustBadges />
      <PopularCategories />
      <FeaturedListings />
    </main>
  );
}