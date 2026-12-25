import Link from "next/link";
import { ArrowRight, Store } from "lucide-react";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

const SellerCTA = async () => {
  const session = await auth.api.getSession({
    headers: await headers(), // you need to pass the headers object.
  });
  const user = session?.user;
  return (
    user?.role !== "admin" && (
      <section
        aria-labelledby="seller-cta-heading"
        className="px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#1A7A6D] px-6 py-12 text-center text-white shadow-lg sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:text-left">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <span className="inline-flex items-center gap-2 rounded-full bg-black/20 px-4 py-1.5 text-sm font-semibold text-white">
              <Store className="h-4 w-4" aria-hidden="true" />
              For sellers
            </span>
            <h2
              id="seller-cta-heading"
              className="mt-4 text-2xl font-bold sm:text-3xl"
            >
              Have something to sell?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white sm:text-base">
              Create your seller profile, list the items you no longer use, and
              reach buyers in your community — your listings go live after a
              quick review by our team.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3 lg:mt-0 lg:shrink-0">
            {user?.role === "user" && (
              <Link
                href="/become-seller"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1A7A6D] shadow-sm transition-all hover:bg-gray-50 active:scale-[0.97]"
              >
                Become a Seller
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
            {user?.role === "seller" && (
              <Link
                href="/dashboard/seller"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1A7A6D] shadow-sm transition-all hover:bg-gray-50 active:scale-[0.97]"
              >
                Go To Dashboard
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
            {!user && (
              <Link
                href="/sign-up"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10 active:scale-[0.97]"
              >
                Create an account
              </Link>
            )}
          </div>
        </div>
      </section>
    )
  );
};

export default SellerCTA;
