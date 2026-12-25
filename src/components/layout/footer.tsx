"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Send, ShoppingBag } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Browse Listings", href: "/browse" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const marketplaceLinks = [
  { label: "Become a Seller", href: "/become-seller" },
  { label: "Sign in", href: "/sign-in" },
  { label: "Sign up", href: "/sign-up" },
];

const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "done">("idle");
  const [message, setMessage] = useState("");

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus("error");
      setMessage("Enter a valid email address.");
      return;
    }
    // Newsletter is UI-only by design (FR-027) — no backend exists.
    setStatus("done");
    setMessage("Thanks! This is a preview — your email wasn't subscribed to any list.");
    setEmail("");
  };

  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#117A66] text-white">
                <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-lg font-bold tracking-tight text-[#117A66]">
                bechedaw<span className="text-[#117A66]">.</span>com
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-500">
              A community marketplace where people discover, buy, and sell pre-owned goods —
              replacing fragmented social-media buy-and-sell groups.
            </p>
          </div>

          {/* Quick links */}
          <nav aria-labelledby="footer-quick">
            <h2 id="footer-quick" className="text-sm font-semibold uppercase tracking-wider text-gray-900">
              Quick links
            </h2>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-500 transition-colors hover:text-[#117A66]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Marketplace */}
          <nav aria-labelledby="footer-marketplace">
            <h2 id="footer-marketplace" className="text-sm font-semibold uppercase tracking-wider text-gray-900">
              Marketplace
            </h2>
            <ul className="mt-4 space-y-2.5">
              {marketplaceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-500 transition-colors hover:text-[#117A66]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Newsletter (UI only) */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-900">Stay in the loop</h2>
            <p className="mt-4 text-sm text-gray-500">
              Get notified when new features land. No spam, unsubscribe anytime.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4" noValidate>
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <div className="flex gap-2">
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") {
                      setStatus("idle");
                      setMessage("");
                    }
                  }}
                  placeholder="you@example.com"
                  className="h-10 w-full min-w-0 flex-1 rounded-full border border-gray-200 bg-gray-50 px-4 text-sm text-gray-900 placeholder-gray-400 outline-none transition-all focus:border-[#117A66] focus:bg-white focus:ring-2 focus:ring-[#117A66]/20"
                />
                <button
                  type="submit"
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-[#117A66] px-4 text-sm font-semibold text-white transition-all hover:bg-[#0E5B4C] active:scale-[0.97]"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  Join
                </button>
              </div>
              <p
                role="status"
                aria-live="polite"
                className={`mt-2 text-xs ${status === "error" ? "text-red-600" : status === "done" ? "text-[#117A66]" : "sr-only"}`}
              >
                {message || (status === "idle" ? "" : "\u00A0")}
              </p>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-gray-100 pt-6 text-sm text-gray-500 sm:flex-row">
          <p>© {year} Bechedaw.com. All rights reserved.</p>
          <p className="text-gray-500">Buy • Sell • Save</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
