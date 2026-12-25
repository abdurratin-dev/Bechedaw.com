import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import type { Category } from "./types";

interface PopularCategoriesProps {
  categories: Category[];
  error?: boolean;
}

const PopularCategories = ({ categories, error = false }: PopularCategoriesProps) => {
  return (
    <section aria-labelledby="categories-heading" className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 id="categories-heading" className="text-2xl font-bold text-foreground">
              Browse by category
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Jump straight to the section that interests you.
            </p>
          </div>
          <Link
            href="/browse"
            className="flex shrink-0 items-center gap-1 text-sm font-semibold text-[#117A66] hover:underline"
          >
            See All <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        {error ? (
          <div role="alert" className="rounded-xl border border-red-100 bg-red-50 p-6 text-center">
            <p className="text-sm font-medium text-red-700">Couldn&apos;t load categories right now.</p>
            <Link href="/browse" className="mt-2 inline-block text-sm font-semibold text-[#117A66] hover:underline">
              Browse all listings instead
            </Link>
          </div>
        ) : categories.length === 0 ? (
          <EmptyState
            title="No categories yet"
            description="Categories will appear here as soon as they're added."
          />
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {categories.slice(0,12).map((cat) => (
              <Link
                key={cat._id}
                href={`/browse?categoryId=${cat.name}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:border-border hover:shadow-md"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                  {cat.image ? (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-gray-300">
                      <ShoppingBag className="h-8 w-8" aria-hidden="true" />
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between gap-1 px-3 py-3">
                  <span className="truncate text-sm font-semibold text-foreground transition-colors group-hover:text-[#117A66]">
                    {cat.name}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-gray-300 transition-all group-hover:translate-x-0.5 group-hover:text-[#117A66]"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PopularCategories;
