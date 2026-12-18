"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Menu, Search, Bell, User as UserIcon, LogOut as LogOutIcon } from "lucide-react";

export function AdminHeader() {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between px-6 border-b border-gray-200 bg-white">
      <div className="flex items-center gap-4">
        <button
          className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-md"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-bold text-gray-900">
          Admin Dashboard
        </h1>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden lg:flex items-center gap-4">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full h-9 pl-10 pr-4 rounded-full border border-gray-200 bg-gray-50 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
            />
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full">
            <span className="text-xs font-medium text-gray-600">Admin</span>
            <div className="h-2 w-2 rounded-full bg-green-500" />
          </div>
        </div>

        <div className="relative">
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="flex items-center gap-2 px-3 py-2 rounded-full bg-gray-50 text-gray-700 hover:bg-gray-200"
          >
            <UserIcon className="h-5 w-5" />
            <span className="text-sm font-medium hidden lg:inline">Admin</span>
          </button>

          {userMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-50">
              <button
                onClick={() => setUserMenuOpen(false)}
                className="flex w-full items-center gap-3 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100"
              >
                <UserIcon className="h-4 w-4" />
                <span>Profile</span>
              </button>
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                <LogOutIcon className="h-4 w-4" />
                <span>Sign out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
