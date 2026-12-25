import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Eye,
  Handshake,
  Lightbulb,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Bechedaw — Our Mission & Values",
  description:
    "Learn why Bechedaw exists: a community marketplace built to make buying and selling simple, transparent, and convenient for everyone.",
  openGraph: {
    title: "About Bechedaw — Our Mission & Values",
    description:
      "Learn why Bechedaw exists: a community marketplace built to make buying and selling simple, transparent, and convenient for everyone.",
    type: "website",
    siteName: "Bechedaw.com",
  },
};

const values = [
  {
    icon: ShieldCheck,
    title: "Trust",
    desc: "Seller applications and listings are reviewed by our team before they go live, so the marketplace stays dependable.",
  },
  {
    icon: Eye,
    title: "Transparency",
    desc: "Every listing shows a clear price, condition, and location — no hidden details, no surprises.",
  },
  {
    icon: Lightbulb,
    title: "Simplicity",
    desc: "A straightforward path from browsing to ordering, with no complicated steps in between.",
  },
  {
    icon: Users,
    title: "Community",
    desc: "Bechedaw is built around real people and local communities buying and selling to one another.",
  },
  {
    icon: Sparkles,
    title: "Convenience",
    desc: "Search, order, and manage everything from one dashboard — on any device, wherever you are.",
  },
];

const buyerJourney = [
  "Browse listings or search for exactly what you need.",
  "Open a listing to see photos, price, condition, and location.",
  "Place an order and track it from your dashboard.",
  "Leave a review after your purchase to help other buyers.",
];

const sellerJourney = [
  "Sign up and apply to become a seller.",
  "Get approved by our team and set up your seller profile.",
  "Create listings — each one is reviewed before it goes live.",
  "Receive orders and manage them from your seller dashboard.",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-card font-sans text-foreground">
      {/* A. About hero */}
      <section aria-labelledby="about-heading" className="relative overflow-hidden border-b border-border/70 bg-muted/60 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div className="max-w-xl">
            <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-[#117A66]">
              About us
            </span>
            <h1 id="about-heading" className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              About Bechedaw
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Bechedaw is a community marketplace where people discover, buy, and sell pre-owned
              goods — bringing listings, orders, and reviews together in one organized place.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/browse"
                className="inline-flex items-center gap-2 rounded-full bg-[#117A66] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0E5B4C] active:scale-[0.97]"
              >
                Explore Listings
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/become-seller"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground/80 transition-all hover:border-[#117A66] hover:text-[#117A66] active:scale-[0.97]"
              >
                Start Selling
              </Link>
            </div>
          </div>

          {/* Decorative visual */}
          <div className="relative mx-auto aspect-[4/3] w-full max-w-md lg:max-w-none" aria-hidden="true">
            <div className="absolute -right-6 -top-6 h-36 w-36 rounded-full bg-[#117A66]/10" />
            <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-[#117A66]/5" />
            <div className="absolute left-[8%] top-[12%] rounded-2xl border border-border/70 bg-card p-6 text-[#117A66] shadow-xl -rotate-3">
              <ShoppingBag className="h-10 w-10" />
            </div>
            <div className="absolute right-[10%] top-[4%] rounded-2xl border border-border/70 bg-card p-6 text-[#117A66] shadow-xl rotate-3">
              <Handshake className="h-10 w-10" />
            </div>
            <div className="absolute bottom-[10%] left-[28%] rounded-2xl border border-border/70 bg-card p-6 text-[#117A66] shadow-xl -rotate-1">
              <ShieldCheck className="h-10 w-10" />
            </div>
          </div>
        </div>
      </section>

      {/* B. Our story */}
      <section aria-labelledby="story-heading" className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <h2 id="story-heading" className="text-2xl font-bold text-foreground">
              Our story
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>
                Buying and selling online is often scattered across social-media groups, word of
                mouth, and classified boards — where good deals are hard to find and trust is even
                harder.
              </p>
              <p>
                Bechedaw exists to solve that. It brings listings, orders, and reviews into a single
                organized marketplace, so finding something you need — or selling something you
                don&apos;t — takes minutes instead of hours.
              </p>
            </div>
          </div>

          {/* C. Our mission */}
          <div className="rounded-2xl border border-border/70 bg-muted/60 p-6 sm:p-8">
            <div className="inline-flex rounded-full bg-[#117A66]/10 p-3 text-[#117A66]">
              <Target className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 id="mission-heading" className="mt-4 text-2xl font-bold text-foreground">
              Our mission
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              To make buying and selling simple, accessible, and trustworthy for everyone — from
              first-time buyers looking for a good deal to sellers turning unused items into income.
            </p>
          </div>
        </div>
      </section>

      {/* D. Our vision */}
      <section aria-labelledby="vision-heading" className="border-y border-border/70 bg-muted/60 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex rounded-full bg-[#117A66]/10 p-3 text-[#117A66]">
            <Eye className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 id="vision-heading" className="mt-4 text-2xl font-bold text-foreground">
            Our vision
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            A marketplace where anyone can discover great deals and sell with confidence — making
            online buying and selling easier and more convenient for everyday people, one community
            at a time.
          </p>
        </div>
      </section>

      {/* E. Core values */}
      <section aria-labelledby="values-heading" className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 max-w-2xl">
            <h2 id="values-heading" className="text-2xl font-bold text-foreground">
              Our core values
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              The principles behind every listing, order, and interaction on Bechedaw.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-xl border border-border/70 bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="inline-flex rounded-full bg-[#117A66]/10 p-3 text-[#117A66]">
                  <value.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-foreground">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. How Bechedaw works */}
      <section aria-labelledby="journey-heading" className="border-t border-border/70 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center">
            <h2 id="journey-heading" className="text-2xl font-bold text-foreground">
              How Bechedaw works
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Two sides of the same simple marketplace.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#117A66]/10 px-4 py-1.5 text-sm font-semibold text-[#117A66]">
                <Search className="h-4 w-4" aria-hidden="true" />
                For buyers
              </span>
              <ol className="mt-5 space-y-4">
                {buyerJourney.map((step, i) => (
                  <li key={step} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-bold text-foreground/80">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#117A66]/10 px-4 py-1.5 text-sm font-semibold text-[#117A66]">
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                For sellers
              </span>
              <ol className="mt-5 space-y-4">
                {sellerJourney.map((step, i) => (
                  <li key={step} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-bold text-foreground/80">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* G. Final CTA */}
      <section aria-labelledby="about-cta-heading" className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#117A66] px-6 py-12 text-center text-white shadow-lg sm:px-12">
          <h2 id="about-cta-heading" className="text-2xl font-bold sm:text-3xl">
            Ready to join the marketplace?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white sm:text-base">
            Explore what&apos;s available right now, or start selling your unused items to buyers in
            your community.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/browse"
              className="inline-flex items-center gap-2 rounded-full bg-card px-6 py-3 text-sm font-semibold text-[#117A66] shadow-sm transition-all hover:bg-muted active:scale-[0.97]"
            >
              Explore Listings
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/become-seller"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-card/10 active:scale-[0.97]"
            >
              Become a Seller
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
