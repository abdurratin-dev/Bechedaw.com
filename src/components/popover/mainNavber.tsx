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
} from "lucide-react";
import ThemeToggle from "../ui/themeToggle";

// Navigation item type
type MenuItem = {
  label: string;
  href: string;
  icon: React.ElementType;
};

// Role-based menu configuration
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

  // Resolve actual dashboard role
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

  if (isPending) {
    return (
      <Button variant="outline" size="icon" disabled>
        <Loader2 className="h-4 w-4 animate-spin" />
      </Button>
    );
  }

  if (!user && !isPending) {
    return (
      <>
        <Link
          href="/sign-in"
          className="flex-1 rounded-full border border-gray-500 py-2.5 text-center text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Sign in
        </Link>
        <Link
          href="/sign-up"
          className="flex-1 rounded-full bg-[#1A7A6D] py-2.5 text-center text-sm font-semibold text-white hover:bg-[#146B5F]"
        >
          Sign up
        </Link>
      </>
    );
  }

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            className="rounded-full border-border py-6"
            aria-label="Open account menu"
          >
            <Avatar className="h-9 w-9">
              <AvatarImage src={user?.image || ""} alt={user?.name || "User"} />
              <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                {user?.name[0]?.toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col items-start justify-center">
              <h4>{user?.name}</h4>
              <p>{user?.role}</p>
            </div>
          </Button>
        }
      />

      <PopoverContent
        align="end"
        sideOffset={10}
        className="w-80 overflow-hidden rounded-xl border border-border bg-background p-0 shadow-xl"
      >
        {/* User Information */}
        <PopoverHeader className="border-b border-border bg-muted/40 p-4 flex">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src={user?.image || ""} alt={user?.name || "User"} />
              <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                {user?.name[0].toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0">
              <PopoverTitle className="truncate text-sm font-semibold text-foreground">
                {user?.name || "User"}
              </PopoverTitle>

              <PopoverDescription className="truncate text-xs text-muted-foreground">
                {user?.email}
              </PopoverDescription>

              <span className="mt-1 inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                {roleLabels[role]}
              </span>
            </div>
          </div>
          <ThemeToggle />
        </PopoverHeader>

        {/* Dashboard Button */}
        <div className="p-3">
          <Link href={dashboardHref}>
            <Button className="w-full justify-center gap-2">
              <DashboardIcon className="h-4 w-4" />
              Go to Dashboard
            </Button>
          </Link>
        </div>

        {/* Role Based Navigation */}
        <div className="px-3 pb-3">
          <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Quick Navigation
          </p>

          <div className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Sign Out */}
        <div className="border-t border-border p-3">
          <Button
            variant="ghost"
            disabled={isSigningOut}
            onClick={handleSignOut}
            className="w-full justify-start gap-3 text-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            {isSigningOut ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <LogOut className="h-4 w-4" />
            )}

            {isSigningOut ? "Signing out..." : "Sign Out"}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
