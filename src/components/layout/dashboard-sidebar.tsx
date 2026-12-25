
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

import {
  LayoutDashboard,
  Users,
  UserPlus,
  ShoppingBag,
  List,
  Layout,
  CreditCard,
  MessageCircle,
  LogOut,
  Plus,
  ShoppingCart,
  User,
  Heart,
  Store,
  ChevronsUpDown,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

const AdminNavItems = [
  { name: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
  { name: "Users", href: "/dashboard/admin/users", icon: Users },
  { name: "Sellers", href: "/dashboard/admin/sellers", icon: UserPlus },
  { name: "Listings", href: "/dashboard/admin/listings", icon: ShoppingBag },
  { name: "Categories", href: "/dashboard/admin/categories", icon: Layout },
  { name: "Orders", href: "/dashboard/admin/orders", icon: List },
  { name: "Transactions", href: "/dashboard/admin/transactions", icon: CreditCard },
  { name: "Reviews", href: "/dashboard/admin/reviews", icon: MessageCircle },
  { name: "Chat", href: "/dashboard/admin/chat", icon: MessageCircle },
];

const SellerNavItems = [
  { name: "Overview", href: "/dashboard/seller", icon: LayoutDashboard },
  { name: "My Listings", href: "/dashboard/seller/listings", icon: ShoppingBag },
  { name: "Create Listing", href: "/dashboard/seller/listings/create", icon: Plus },
  { name: "My Sales", href: "/dashboard/seller/sales", icon: CreditCard },
  { name: "My Purchases", href: "/dashboard/seller/orders", icon: ShoppingCart },
  { name: "Profile Settings", href: "/dashboard/seller/profile", icon: User },
  { name: "Chat", href: "/dashboard/seller/chat", icon: MessageCircle },
];

const UserNavItems = [
  { name: "Overview", href: "/dashboard/user", icon: LayoutDashboard },
  { name: "My Orders", href: "/dashboard/user/orders", icon: ShoppingCart },
  { name: "Wishlist", href: "/dashboard/user/wishlist", icon: Heart },
  { name: "My Reviews", href: "/dashboard/user/reviews", icon: MessageCircle },
  { name: "Become Seller", href: "/dashboard/user/become-seller", icon: Store },
  { name: "Profile Settings", href: "/dashboard/user/profile", icon: User },
  { name: "Chat", href: "/dashboard/user/chat", icon: MessageCircle },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const { data: session } = authClient.useSession();
  const user = session?.user;

  const isAdmin = user?.role === "admin";
  const isSeller =
    user?.role === "seller" && user.sellerStatus === "approved";

  const navItems = isAdmin
    ? AdminNavItems
    : isSeller
      ? SellerNavItems
      : UserNavItems;

  const isActiveRoute = (href: string) => {
    if (pathname === href) return true;

    const overviewRoutes = [
      "/dashboard/admin",
      "/dashboard/seller",
      "/dashboard/user",
    ];

    if (overviewRoutes.includes(href)) return false;

    return pathname.startsWith(`${href}/`);
  };

  const handleLogout = async () => {
    try {
      await authClient.signOut();
      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const userName = user?.name || "Loading...";
  const userRole = user?.role || "user";

  return (
    <Sidebar variant="sidebar">

      {/* Brand Header */}
      <SidebarHeader className="px-3 py-5">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3 rounded-xl p-2 transition-colors hover:bg-muted/60"
        >
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#117A66] text-white shadow-lg shadow-[#117A66]/20">
            <ShoppingBag size={22} />
          </div>

          <div className="grid min-w-0 flex-1 leading-tight group-data-[collapsible=icon]:hidden">
            <span className="truncate text-lg font-extrabold tracking-tight text-[#117A66]">
              bechedaw.com
            </span>
            <span className="mt-1 truncate text-[9px] font-bold tracking-[0.16em] text-muted-foreground">
              MARKETPLACE DASHBOARD
            </span>
          </div>
        </Link>
      </SidebarHeader>

      {/* Navigation */}
      <SidebarContent className="overflow-x-hidden px-3 py-5">
        <SidebarGroup className="p-0">

          <SidebarGroupLabel className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground/70 group-data-[collapsible=icon]:hidden">
            Main Menu
          </SidebarGroupLabel>

          <SidebarMenu className="gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActiveRoute(item.href);

              return (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    isActive={active}
                    tooltip={item.name}
                    className={`
                      relative h-11 w-full rounded-xl px-3 transition-all duration-200
                      group-data-[collapsible=icon]:!size-10
                      group-data-[collapsible=icon]:!justify-center
                      group-data-[collapsible=icon]:!p-0
                      ${
                        active
                          ? "bg-[#117A66] font-semibold text-white shadow-md shadow-[#117A66]/20 hover:bg-[#117A66] hover:text-white"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }
                    `}
                  >
                    <Link
                      href={item.href}
                      className="flex h-full w-full min-w-0 items-center gap-3 group-data-[collapsible=icon]:justify-center"
                    >
                      <Icon
                        className={`size-[19px] shrink-0 transition-transform duration-200 ${
                          active
                            ? "dark:text-white"
                            : "group-hover:scale-110"
                        }`}
                      />

                      <span className="min-w-0 flex-1 truncate text-[13px] font-medium group-data-[collapsible=icon]:hidden">
                        {item.name}
                      </span>

                      {active && (
                        <ChevronRight className="ml-auto size-4 shrink-0 text-white group-data-[collapsible=icon]:hidden" />
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarSeparator />

      {/* User Footer */}
      <SidebarFooter className="gap-3 p-3">
        <SidebarMenu className="gap-2">

          {/* User Profile */}
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              tooltip={userName}
              className="
                h-14 w-full rounded-xl border border-border bg-muted/30 px-2
                hover:border-[#117A66]/30 hover:bg-muted/70
                group-data-[collapsible=icon]:!size-10
                group-data-[collapsible=icon]:!justify-center
                group-data-[collapsible=icon]:!p-0
              "
            >
              <Avatar className="size-9 shrink-0 border border-border">
                <AvatarImage
                  src={user?.image || ""}
                  alt={userName}
                />
                <AvatarFallback className="bg-[#117A66]/10 font-bold text-[#117A66]">
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>

              <div className="grid min-w-0 flex-1 text-left leading-tight group-data-[collapsible=icon]:hidden">
                <span className="truncate text-[13px] font-bold text-foreground">
                  {userName}
                </span>

                <span className="mt-1 flex items-center gap-1 text-[11px] capitalize text-muted-foreground">
                  {userRole === "admin" && (
                    <ShieldCheck size={12} className="text-[#117A66]" />
                  )}
                  {userRole}
                </span>
              </div>

              <ChevronsUpDown className="ml-auto size-4 shrink-0 text-muted-foreground group-data-[collapsible=icon]:hidden" />
            </SidebarMenuButton>
          </SidebarMenuItem>

          {/* Logout */}
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={handleLogout}
              tooltip="Sign out"
              className="
                h-10 w-full rounded-xl px-3 font-medium text-destructive
                transition-colors hover:bg-destructive/10 hover:text-destructive
                group-data-[collapsible=icon]:!size-10
                group-data-[collapsible=icon]:!justify-center
                group-data-[collapsible=icon]:!p-0
              "
            >
              <LogOut className="size-[18px] shrink-0" />

              <span className="text-[13px] group-data-[collapsible=icon]:hidden">
                Sign out
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        <p className="px-2 text-center text-[10px] text-muted-foreground/60 group-data-[collapsible=icon]:hidden">
          © {new Date().getFullYear()} bechedaw.com
        </p>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
