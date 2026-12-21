"use client";

import { useState, Dispatch, SetStateAction } from "react";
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
import Link from "next/link";

const navItems = [
  { name: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
  { name: "Users", href: "/dashboard/admin/users", icon: Users },
  { name: "Sellers", href: "/dashboard/admin/sellers", icon: UserPlus },
  { name: "Listings", href: "/dashboard/admin/listings", icon: ShoppingBag },
  { name: "Categories", href: "/dashboard/admin/categories", icon: Layout },
  { name: "Orders", href: "/dashboard/admin/orders", icon: List },
  { name: "Transactions", href: "/dashboard/admin/transactions", icon: CreditCard },
  { name: "Reviews", href: "/dashboard/admin/reviews", icon: MessageCircle },
  { name: "AI Chatbot", href: "/dashboard/admin/chat", icon: MessageCircle },
];

export function AdminSidebar({
  isChatbotOpen,
  setIsChatbotOpen,
}: {
  isChatbotOpen: boolean;
  setIsChatbotOpen: Dispatch<SetStateAction<boolean>>;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  };

  const handleChatbotClick = () => {
    setIsChatbotOpen((prev) => !prev);
  };

  return (
    <>
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transition-all duration-300 ${collapsed ? "-translate-x-full" : "translate-x-0"} lg:static lg:translate-x-0`}
      >
        <div className="flex h-16 items-center justify-between px-4 bg-white border-b border-gray-200">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1A7A6D] text-white">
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
                  d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                />
              </svg>
            </span>
            <span className="text-xl font-bold tracking-tight text-[#1A7A6D]">
              bechedaw<span className="text-[#1A7A6D]">.</span>com
            </span>
          </Link>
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
                onClick={() => {
                  if (item.name === "AI Chatbot") {
                    handleChatbotClick();
                  } else {
                    router.push(item.href);
                  }
                }}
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

      {collapsed && (
        <div className="fixed inset-0 z-40 bg-black/50" onClick={() => setCollapsed(false)} />
      )}
    </>
  );
}
