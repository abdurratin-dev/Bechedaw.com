"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import {
  Menu,
  Search,
  Bell,
  User as UserIcon,
  LogOut as LogOutIcon,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import Link from "next/link";

export function DashboardHeader() {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between px-6 border-b border-gray-200 bg-white">
      <div className="flex items-center gap-4">
        <button className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-md">
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-bold text-gray-900">{user?.role === "admin" ? "Admin Dashboard" : user?.role === "seller"? "Seller Dashboard" : "Buyer Dashboard"}</h1>
      </div>

      <div className="flex items-center gap-6">

        <div className="relative">
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="flex items-center gap-2 px-3 py-2 rounded-full bg-gray-50 text-gray-700 hover:bg-gray-200"
          >
            <Avatar>
              <AvatarImage
                src={user?.role || ""}
                alt={user?.name}
                className="grayscale"
              />
              <AvatarFallback>{user?.name[0]}</AvatarFallback>
            </Avatar>
          </button>

          {userMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-50">
              <button
                onClick={() => setUserMenuOpen(false)}
                className="flex w-full items-center gap-3 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100"
              >
                <Link href={`/dashboard/${user?.role}/profile`} className="flex w-full items-center gap-3 text-sm text-gray-600 hover:bg-gray-100">
                  <UserIcon className="h-4 w-4" />
                  <span>Profile</span>
                </Link>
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
