import Link from "next/link";
import { ArrowRight, BadgeCheck, MapPin, Store } from "lucide-react";

export interface HeroItem {
  image: string | null;
  title: string;
  price: number;
}

const trustPoints = [
  { icon: BadgeCheck, label: "Every listing is reviewed" },
  { icon: Store, label: "Approved sellers only" },
  { icon: MapPin, label: "Location on every item" },
];

const cardPositions = [
  "left-0 top-[10%] w-[54%] -rotate-3",
  "right-0 top-0 w-[48%] rotate-3",
  "bottom-[4%] left-[24%] w-[50%] -rotate-1",
];

const HeroSection = ({ items }: { items: HeroItem[] }) => {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden border-b border-gray-100 bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        {/* Left content */}
        <div className="space-y-6">
          <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-[#1A7A6D]">
            Buy • Sell • Save
          </span>

          <h1 id="hero-heading" className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Buy &amp; sell on Bechedaw
            <span className="mt-2 block text-2xl font-medium text-gray-500 sm:text-3xl">
              Your community marketplace
            </span>
          </h1>

          <p className="max-w-lg text-lg text-gray-500">
            Discover great deals from real sellers, or turn the things you no longer use into
            income — search, order, and manage it all in one place.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/browse"
              className="inline-flex items-center gap-2 rounded-full bg-[#1A7A6D] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#146B5F] hover:shadow-md active:scale-[0.97]"
            >
              Explore Listings
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/become-seller"
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition-all hover:border-[#1A7A6D] hover:text-[#1A7A6D] active:scale-[0.97]"
            >
              Start Selling
              <Store className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-sm text-gray-500">
            {trustPoints.map((point) => (
              <li key={point.label} className="flex items-center gap-1.5">
                <point.icon className="h-4 w-4 text-[#1A7A6D]" aria-hidden="true" />
                {point.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Right visual — collage of real listing photos */}
        <div className="relative mx-auto aspect-[4/3] w-full max-w-md lg:max-w-none" aria-hidden="true">
          <div className="absolute -right-6 -top-6 h-36 w-36 rounded-full bg-[#1A7A6D]/10" />
          <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-[#1A7A6D]/5" />

          {items.length > 0 ? (
            items.slice(0, 3).map((item, i) => (
              <div
                key={`${item.title}-${i}`}
                className={`absolute overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl ${cardPositions[i]}`}
              >
                <div className="aspect-square w-full overflow-hidden bg-gray-100">
                  {item.image ? (
                    <img src={item.image} alt="" loading="eager" decoding="async" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-gray-300">
                      <Store className="h-10 w-10" />
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                  <span className="truncate text-xs font-medium text-gray-600">{item.title}</span>
                  <span className="shrink-0 rounded-full bg-[#1A7A6D]/10 px-2 py-0.5 text-xs font-bold text-[#1A7A6D]">
                    ${item.price}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-2xl border border-gray-100 bg-white p-10 text-[#1A7A6D] shadow-xl">
                <Store className="h-12 w-12" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
