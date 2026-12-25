"use client";

import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverDescription,
  PopoverTrigger,
} from "@/components/ui/popover";

import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";

import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { ElementType } from "react";

import {
  LayoutDashboard,
  ShoppingBag,
  Heart,
  User,
  Package,
  PlusCircle,
  ClipboardList,
  Users,
  Store,
  Tags,
  Settings,
  LogOut,
  ShieldCheck,
  StoreIcon,
  Loader2,
  Search,
  ChevronRight,
} from "lucide-react";

// Navigation Item Type
type MenuItem = {
  label: string;
  href: string;
  icon: ElementType;
};

// Role Based Navigation
const roleMenus: Record<string, MenuItem[]> = {
  user: [
    {
      label: "Browse Listings",
      href: "/browse",
      icon: Search,
    },
    {
      label: "My Orders",
      href: "/dashboard/user/orders",
      icon: ShoppingBag,
    },
    {
      label: "My Wishlist",
      href: "/dashboard/user/wishlist",
      icon: Heart,
    },
    {
      label: "My Profile",
      href: "/dashboard/user/profile",
      icon: User,
    },
  ],

  seller: [
    {
      label: "My Listings",
      href: "/dashboard/seller/listings",
      icon: Package,
    },
    {
      label: "Add New Listing",
      href: "/dashboard/seller/listings/create",
      icon: PlusCircle,
    },
    {
      label: "Manage Orders",
      href: "/dashboard/seller/orders",
      icon: ClipboardList,
    },
    {
      label: "Store Profile",
      href: "/dashboard/seller/profile",
      icon: StoreIcon,
    },
  ],

  admin: [
    {
      label: "Manage Users",
      href: "/dashboard/admin/users",
      icon: Users,
    },
    {
      label: "Manage Sellers",
      href: "/dashboard/admin/sellers",
      icon: Store,
    },
    {
      label: "Manage Listings",
      href: "/dashboard/admin/listings",
      icon: Package,
    },
    {
      label: "Manage Orders",
      href: "/dashboard/admin/orders",
      icon: ShoppingBag,
    },
    {
      label: "Manage Categories",
      href: "/dashboard/admin/categories",
      icon: Tags,
    },
    {
      label: "Settings",
      href: "/dashboard/admin/settings",
      icon: Settings,
    },
  ],
};

export function MainNavbarPopover() {
  const router = useRouter();

  const [isSigningOut, setIsSigningOut] = useState(false);

  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;

  // Resolve Role
  const role =
    user?.role === "admin"
      ? "admin"
      : user?.sellerStatus === "approved"
        ? "seller"
        : "user";

  const roleLabels: Record<string, string> = {
    user: "User Account",
    seller: "Verified Seller",
    admin: "Administrator",
  };

  const DashboardIcon =
    role === "admin"
      ? ShieldCheck
      : role === "seller"
        ? Store
        : LayoutDashboard;

  const dashboardHref = `/dashboard/${role}`;

  const menuItems = roleMenus[role] ?? roleMenus.user;

  // Logout
  const handleSignOut = async () => {
    try {
      setIsSigningOut(true);

      await authClient.signOut();

      router.push("/sign-in");
      router.refresh();
    } catch (error) {
      console.error("Sign out failed:", error);
    } finally {
      setIsSigningOut(false);
    }
  };

  // Loading State
  if (isPending) {
    return (
      <Button
        variant="outline"
        size="icon"
        disabled
        className="h-10 w-10 rounded-xl border-border bg-card"
      >
        <Loader2 className="h-4 w-4 animate-spin text-[#117A66]" />
      </Button>
    );
  }

  // Guest Actions
  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Link
          href="/sign-in"
          className="inline-flex h-10 items-center justify-center rounded-xl border border-border px-4 text-sm font-medium text-foreground transition-colors hover:border-[#117A66]/40 hover:bg-[#117A66]/5 hover:text-[#117A66]"
        >
          Sign in
        </Link>

        <Link
          href="/sign-up"
          className="inline-flex h-10 items-center justify-center rounded-xl bg-[#117A66] px-4 text-sm font-medium text-white transition-colors hover:bg-[#0E5B4C]"
        >
          Sign up
        </Link>
      </div>
    );
  }

  return (
    <Popover>
      {/* Profile Trigger */}
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            aria-label="Open account menu"
            className="h-11 gap-2 rounded-xl border-border bg-card px-2.5 shadow-none transition-colors hover:border-[#117A66]/40 hover:bg-[#117A66]/5"
          >
            <Avatar className="h-8 w-8">
              <AvatarImage src={user.image || ""} alt={user.name || "User"} />

              <AvatarFallback className="bg-[#117A66]/10 text-sm font-semibold text-[#117A66]">
                {user.name?.[0]?.toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>

            <div className="hidden min-w-0 flex-col items-start sm:flex">
              <span className="max-w-28 truncate text-sm font-semibold text-foreground">
                {user.name || "User"}
              </span>

              <span className="text-xs text-muted-foreground">
                {roleLabels[role]}
              </span>
            </div>
          </Button>
        }
      />

      {/* Popover Content */}
      <PopoverContent
        align="end"
        sideOffset={8}
        className="w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-border bg-card p-0 shadow-lg"
      >
        {/* User Information */}
        <PopoverHeader className="border-b border-border p-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-11 w-11">
              <AvatarImage src={user.image || ""} alt={user.name || "User"} />

              <AvatarFallback className="bg-[#117A66]/10 font-semibold text-[#117A66]">
                {user.name?.[0]?.toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>
            <div>
              <PopoverTitle className="truncate text-sm font-semibold text-foreground">
                {user.name || "User"}
              </PopoverTitle>

              <PopoverDescription className="truncate text-xs text-muted-foreground">
                {user.email}
              </PopoverDescription>

              <span className="mt-1.5 inline-flex items-center rounded-md bg-[#117A66]/10 px-2 py-0.5 text-[11px] font-medium text-[#117A66]">
                {roleLabels[role]}
              </span>
            </div>
          </div>
        </PopoverHeader>

        {/* Dashboard Button */}
        <div className="p-3">
          <Link
            href={dashboardHref}
            className="flex h-10 items-center justify-center gap-2 rounded-lg bg-[#117A66] px-4 text-sm font-medium text-white transition-colors hover:bg-[#0E5B4C]"
          >
            <DashboardIcon className="h-4 w-4" />
            Go to Dashboard
          </Link>
        </div>

        {/* Quick Navigation */}
        <div className="px-3 pb-3">
          <p className="mb-2 px-2 text-xs font-semibold text-muted-foreground">
            QUICK NAVIGATION
          </p>

          <div className="space-y-0.5">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm text-muted-foreground transition-colors hover:bg-[#117A66]/5 hover:text-[#117A66]"
                >
                  <Icon className="h-4 w-4 shrink-0" />

                  <span className="flex-1">{item.label}</span>

                  <ChevronRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Sign Out */}
        <div className="border-t border-border p-3">
          <button
            type="button"
            disabled={isSigningOut}
            onClick={handleSignOut}
            className="flex h-10 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium text-destructive transition-colors hover:bg-destructive/5 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSigningOut ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <LogOut className="h-4 w-4" />
            )}

            {isSigningOut ? "Signing out..." : "Sign Out"}
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
