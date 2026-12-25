
"use client";

import { useState } from "react";
import { Bell, CheckCheck, Package, ShoppingBag, UserPlus, X } from "lucide-react";

const notifications = [
  {
    id: 1,
    title: "New order received",
    description: "You have received a new order from John Doe.",
    time: "2 minutes ago",
    icon: ShoppingBag,
    unread: true,
  },
  {
    id: 2,
    title: "New seller registered",
    description: "A new seller has joined your marketplace.",
    time: "1 hour ago",
    icon: UserPlus,
    unread: true,
  },
  {
    id: 3,
    title: "Product approved",
    description: "Your product has been approved successfully.",
    time: "3 hours ago",
    icon: Package,
    unread: false,
  },
  {
    id: 4,
    title: "Order completed",
    description: "Order #ORD-2026-104 has been completed.",
    time: "Yesterday",
    icon: CheckCheck,
    unread: false,
  },
];

export function NotificationPopover() {
  const [isOpen, setIsOpen] = useState(false);
  const [items, setItems] = useState(notifications);

  const unreadCount = items.filter((item) => item.unread).length;

  const markAllAsRead = () => {
    setItems((prev) =>
      prev.map((item) => ({ ...item, unread: false }))
    );
  };

  const markAsRead = (id: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, unread: false } : item
      )
    );
  };

  return (
    <div className="relative">
      {/* Notification Button */}
      <button
        type="button"
        aria-label="Notifications"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="relative flex size-10 items-center justify-center rounded-xl text-muted-foreground transition hover:bg-muted hover:text-foreground"
      >
        <Bell size={20} />

        {unreadCount > 0 && (
          <span className="absolute right-2 top-2 size-2 rounded-full border-2 border-card bg-destructive" />
        )}
      </button>

      {/* Popover */}
      {isOpen && (
        <>
          {/* Mobile overlay */}
          <div
            className="fixed inset-0 z-40 bg-black/10 sm:hidden"
            onClick={() => setIsOpen(false)}
          />

          <div className="absolute right-0 top-14 z-50 w-[calc(100vw-2rem)] max-w-[380px] overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-4 py-4">
              <div>
                <h3 className="font-semibold text-foreground">
                  Notifications
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  You have {unreadCount} unread notifications
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                aria-label="Close notifications"
              >
                <X size={17} />
              </button>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <span className="text-xs font-medium text-muted-foreground">
                Recent activity
              </span>

              <button
                type="button"
                onClick={markAllAsRead}
                disabled={unreadCount === 0}
                className="text-xs font-semibold text-primary transition hover:opacity-75 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Mark all as read
              </button>
            </div>

            {/* Notification List */}
            <div className="max-h-[360px] overflow-y-auto">
              {items.length > 0 ? (
                items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => markAsRead(item.id)}
                      className={`flex w-full gap-3 border-b border-border px-4 py-4 text-left transition hover:bg-muted/50 ${
                        item.unread ? "bg-primary/[0.04]" : ""
                      }`}
                    >
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon size={19} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-semibold text-foreground">
                            {item.title}
                          </p>

                          {item.unread && (
                            <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" />
                          )}
                        </div>

                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                          {item.description}
                        </p>

                        <p className="mt-2 text-[11px] text-muted-foreground">
                          {item.time}
                        </p>
                      </div>
                    </button>
                  );
                })
              ) : (
                <div className="px-4 py-12 text-center">
                  <Bell
                    size={28}
                    className="mx-auto text-muted-foreground/50"
                  />
                  <p className="mt-3 text-sm font-medium text-foreground">
                    No notifications
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    You are all caught up!
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-border p-3">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-full rounded-xl py-2.5 text-center text-sm font-semibold text-primary transition hover:bg-primary/10"
              >
                Close notifications
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
