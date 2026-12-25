"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

import {
  User as UserIcon,
  ChevronDown,
  Settings,
  ShieldCheck,
  LogOutIcon,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { NotificationPopover } from "../popover/notification";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Separator } from "../ui/separator";
import { Button } from "../ui/button";

export function DashboardHeader() {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const router = useRouter();

  const { data: session } = authClient.useSession();
  const user = session?.user;

  const role = user?.role || "user";

  const dashboardTitle =
    role === "admin"
      ? "Admin Dashboard"
      : role === "seller"
        ? "Seller Dashboard"
        : "Buyer Dashboard";

  const [date, setDate] = useState("");

  useEffect(() => {
    const formattedDate = new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
    }).format(new Date());

    setDate(formattedDate);
  }, []);

  const handleLogout = async () => {
    try {
      await authClient.signOut();
      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const userName = user?.name || "User";

  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between gap-3 border-b border-border bg-card/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      {/* Left Section */}
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        <SidebarTrigger className="size-10 rounded-xl border border-border bg-background transition hover:bg-muted" />

        <div className="hidden h-8 w-px bg-border sm:block" />

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="truncate text-base font-bold tracking-tight text-foreground sm:text-lg">
              {dashboardTitle}
            </h1>

            {role === "admin" && (
              <span className="hidden rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary sm:inline-flex">
                ADMIN
              </span>
            )}
          </div>

          <p className="mt-0.5 hidden text-xs text-muted-foreground sm:block">
            {date
              ? `${date} · Welcome back, ${userName}`
              : `Welcome back, ${userName}`}
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <NotificationPopover />

        <div className="hidden h-8 w-px bg-border sm:block" />

        <Popover open={userMenuOpen} onOpenChange={setUserMenuOpen}>
          <PopoverTrigger>
            <div
              className="group flex items-center gap-2 rounded-full border border-border bg-card p-1.5 pr-3 transition-all duration-200 hover:border-primary/30 hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <Avatar className="size-9 border border-border">
                <AvatarImage
                  src={user?.image || ""}
                  alt={user?.name || "User"}
                />

                <AvatarFallback className="bg-primary/10 font-semibold text-primary">
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>

              <span className="hidden max-w-28 truncate text-sm font-semibold text-foreground sm:block">
                {user?.name || "My Account"}
              </span>

              <ChevronDown className="size-4 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180" />
            </div>
          </PopoverTrigger>

          <PopoverContent
            align="end"
            sideOffset={10}
            className="w-72 overflow-hidden rounded-2xl border border-border bg-card p-0 shadow-xl"
          >
            {/* User Information */}
            <div className="bg-muted/30 p-4">
              <div className="flex items-center gap-3">
                <Avatar className="size-12 border-2 border-background shadow-sm">
                  <AvatarImage
                    src={user?.image || ""}
                    alt={user?.name || "User"}
                  />

                  <AvatarFallback className="bg-primary/10 font-bold text-primary">
                    {user?.name?.charAt(0)?.toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0 flex-1">
                  <h4 className="truncate text-sm font-bold text-foreground">
                    {user?.name || "User"}
                  </h4>

                  <p className="truncate text-xs text-muted-foreground">
                    {user?.email || "No email available"}
                  </p>

                  <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold capitalize text-primary">
                    <ShieldCheck className="size-3" />
                    {user?.role || "User"}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-2">
              {/* Profile */}
              <Link
                href={`/dashboard/${user?.role || "user"}/profile`}
                onClick={() => setUserMenuOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <UserIcon className="size-4" />
                </div>

                <div className="flex-1">
                  <p>My Profile</p>
                  <p className="text-[11px] font-normal text-muted-foreground">
                    View and manage your profile
                  </p>
                </div>
              </Link>

              {/* Settings */}
              <Link
                href={`/dashboard/${user?.role || "user"}/profile`}
                onClick={() => setUserMenuOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                <div className="flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <Settings className="size-4" />
                </div>

                <div className="flex-1">
                  <p>Settings</p>
                  <p className="text-[11px] font-normal text-muted-foreground">
                    Manage account settings
                  </p>
                </div>
              </Link>
            </div>

            <Separator />

            {/* Logout */}
            <div className="p-2">
              <button
                type="button"
                onClick={() => {
                  setUserMenuOpen(false);
                  handleLogout();
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-destructive transition-colors hover:bg-destructive/10"
              >
                <div className="flex size-9 items-center justify-center rounded-lg bg-destructive/10">
                  <LogOutIcon className="size-4" />
                </div>

                <div className="text-left">
                  <p>Sign out</p>
                  <p className="text-[11px] font-normal opacity-70">
                    Sign out from your account
                  </p>
                </div>
              </button>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </header>
  );
}
