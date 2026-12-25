"use client";

import { useState } from "react";
import Link from "next/link";
import { MainNavbarPopover } from "../popover/mainNavber";
import ThemeToggle from "../ui/themeToggle";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Browse Listings", href: "/browse" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <nav className="fixed z-100 w-full border-b border-border bg-card">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">

        {/* Logo */}
        <Link
          href="/"
          onClick={closeMobileMenu}
          className="flex shrink-0 items-center gap-2"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#117A66] text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993
                1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125
                1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0
                1 5.513 7.5h12.974c.576 0 1.059.435
                1.119 1.007ZM8.625 10.5a.375.375 0 1
                1-.75 0 .375.375 0 0 1 .75 0Zm7.5
                0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
              />
            </svg>
          </span>

          <span className="text-lg font-bold tracking-tight text-[#117A66] sm:text-xl">
            bechedaw.com
          </span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-foreground/75 transition-colors duration-200 hover:bg-[#117A66]/5 hover:text-[#117A66]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <MainNavbarPopover />
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:border-[#117A66]/40 hover:bg-[#117A66]/5 hover:text-[#117A66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#117A66]"
          >
            {mobileMenuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16M4 12h16M4 17h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-card px-4 py-4 shadow-sm lg:hidden sm:px-6"
        >
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={closeMobileMenu}
                  className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-foreground/80 transition-colors hover:bg-[#117A66]/5 hover:text-[#117A66]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Profile / Auth */}
          <div className="mt-4 border-t border-border pt-4">
            <MainNavbarPopover />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;