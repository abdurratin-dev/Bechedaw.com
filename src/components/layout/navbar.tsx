"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { MainNavbarPopover } from "../popover/mainNavber";

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const checkSession = async () => {
      const { data } = await authClient.getSession();
      setIsAuthenticated(!!data?.session);
      setUserRole(data != null && data.user ? (data.user as any).role : null);
    };
    checkSession();
  }, []);

  const handleLogout = async () => {
    await authClient.signOut();
    setIsAuthenticated(false);
    setUserRole(null);
    router.push("/");
    router.refresh();
  };

  const getDashboardPath = () => {
    if (userRole === "admin") return "/dashboard/admin";
    if (userRole === "seller") return "/dashboard/seller";
    return "/dashboard/user";
  };

  const handleDashboardClick = (e: React.MouseEvent) => {
    e.preventDefault();
    router.push(getDashboardPath());
  };

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Browse Listings", href: "/browse" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <nav className="w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* ── Logo ── */}
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#117A66] text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993
                   1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125
                   1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1
                   5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625
                   10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5
                   0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
              />
            </svg>
          </span>
          <span className="text-xl font-bold tracking-tight text-[#117A66]">
            bechedaw<span className="text-[#117A66]">.</span>com
          </span>
        </Link>

        {/* ── Desktop Nav Links ── */}
        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-sm font-medium text-gray-700 transition-colors hover:text-[#117A66]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* ── Right Section ── */}
        <div className="hidden items-center gap-4 md:flex">
          <MainNavbarPopover />
        </div>

        {/* ── Mobile Hamburger ── */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="inline-flex items-center justify-center rounded-md p-2 text-gray-600 md:hidden"
          aria-label="Toggle menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="h-6 w-6"
          >
            {mobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            )}
          </svg>
        </button>
      </div>

      {/* ── Mobile Menu ── */}
      {mobileMenuOpen && (
        <div className="border-t border-gray-100 bg-white px-4 pb-4 pt-2 md:hidden">
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="block text-sm font-medium text-gray-700 hover:text-[#117A66]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-3">
            <MainNavbarPopover />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
