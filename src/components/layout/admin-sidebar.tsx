"use client";

import { useState } from "react";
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
  ShieldAlert,
  LogOut,
  Menu,
  ChevronLeft,
} from "lucide-react";

const navItems = [
  { name: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
  { name: "Users", href: "/dashboard/admin/users", icon: Users },
  { name: "Sellers", href: "/dashboard/admin/sellers", icon: UserPlus },
  { name: "Listings", href: "/dashboard/admin/listings", icon: ShoppingBag },
  { name: "Categories", href: "/dashboard/admin/categories", icon: Layout },
  { name: "Orders", href: "/dashboard/admin/orders", icon: List },
  { name: "Transactions", href: "/dashboard/admin/transactions", icon: CreditCard },
  { name: "Reviews", href: "/dashboard/admin/reviews", icon: MessageCircle },
];

export function AdminSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <>
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transition-all duration-300 ${collapsed ? "-translate-x-full" : "translate-x-0"} lg:static lg:translate-x-0`}>
        <div className="flex h-16 items-center justify-between px-4 bg-white border-b border-gray-200">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1A7A6D] text-white">
              <span className="text-sm font-bold">B</span>
            </div>
            <span className="font-bold text-gray-900 hidden lg:inline">bechedaw</span>
          </div>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-md"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 py-4 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <button
                key={item.name}
                onClick={() => router.push(item.href)}
                className={`flex w-full items-center gap-3 px-4 py-3 text-sm font-medium transition-colors ${isActive ? "bg-[#1A7A6D]/10 text-[#1A7A6D] border-r-2 border-[#1A7A6D]" : "text-gray-600 hover:bg-gray-100 hover:text-[#1A7A6D]"}`}
              >
                <item.icon className="h-5 w-5" />
                <span className="hidden lg:inline">{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-200 bg-white">
          <div className="flex items-center gap-3 px-3 py-2 bg-gray-50 rounded-lg">
            <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium text-gray-600">
              A
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">Admin</p>
              <p className="text-xs text-gray-500 truncate">Administrator</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="mt-3 w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg"
          >
            <LogOut className="h-4 w-4" />
            <span>Log out</span>
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {collapsed && (
        <div className="fixed inset-0 z-40 bg-black/50" onClick={() => setCollapsed(false)} />
      )}
    </>
  );
}
