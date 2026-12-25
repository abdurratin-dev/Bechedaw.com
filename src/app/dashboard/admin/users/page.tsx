
"use client";

import { useEffect, useState } from "react";
import { StatusBadge } from "@/components/ui/status-badge";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import {
  getAdminData,
  patchAdminData,
} from "@/lib/actions/api/admin/api";
import UsersSkeleton from "@/components/skeleton/admin-dashboard/user";

interface UserRow {
  _id: string;
  name: string;
  email: string;
  role: string;
  sellerStatus?: string;
  isBanned: boolean;
  createdAt: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const [pendingUser, setPendingUser] = useState<{
    id: string;
    name: string;
  } | null>(null);

  const [action, setAction] = useState<
    "ban" | "unban" | "promote" | null
  >(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    try {
      const response = await getAdminData("/users");
      setUsers(response.data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load users"
      );
    } finally {
      setLoading(false);
    }
  }

  function handleBan(userId: string, userName: string) {
    setPendingUser({ id: userId, name: userName });
    setAction("ban");
    setConfirmOpen(true);
  }

  async function handleUnban(userId: string) {
    try {
      await patchAdminData(`/users/${userId}/unban`, {});

      setUsers((prev) =>
        prev.map((user) =>
          user._id === userId
            ? { ...user, isBanned: false }
            : user
        )
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to unban user"
      );
    }
  }

  function handlePromote(userId: string, userName: string) {
    setPendingUser({ id: userId, name: userName });
    setAction("promote");
    setConfirmOpen(true);
  }

  async function executeAction() {
    if (!pendingUser) return;

    try {
      if (action === "ban") {
        await patchAdminData(
          `/users/${pendingUser.id}/ban`,
          {}
        );

        setUsers((prev) =>
          prev.map((user) =>
            user._id === pendingUser.id
              ? { ...user, isBanned: true }
              : user
          )
        );
      } else if (action === "promote") {
        await patchAdminData(
          `/users/${pendingUser.id}/promote-seller`,
          {}
        );

        setUsers((prev) =>
          prev.map((user) =>
            user._id === pendingUser.id
              ? {
                  ...user,
                  role: "seller",
                  sellerStatus: "approved",
                }
              : user
          )
        );
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Action failed"
      );
    } finally {
      setConfirmOpen(false);
      setPendingUser(null);
      setAction(null);
    }
  }

  if (loading) {
    return (
      <UsersSkeleton />
    );
  }

  if (error && users.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Failed to load users"
          description={error}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground">
            Manage Users
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage user accounts, roles and account status.
          </p>
        </div>

        <div className="rounded-lg border border-border bg-card px-4 py-2">
          <p className="text-sm text-muted-foreground">
            Total Users:{" "}
            <span className="font-semibold text-foreground">
              {users.length}
            </span>
          </p>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400">
          {error}
        </div>
      )}

      {/* Users Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-sm">
            {/* Table Head */}
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Profile
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Name
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Email
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Role
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Account Status
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Registered
                </th>

                <th className="px-5 py-4 text-right font-semibold text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-border">
              {users.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-12 text-center text-muted-foreground"
                  >
                    No users found.
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr
                    key={user._id}
                    className="transition-colors hover:bg-muted/50"
                  >
                    {/* Profile */}
                    <td className="px-5 py-4">
                      <div className="flex items-center">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-muted text-sm font-semibold text-foreground">
                          {user.name?.charAt(0).toUpperCase() || "U"}
                        </div>
                      </div>
                    </td>

                    {/* Name */}
                    <td className="px-5 py-4">
                      <span className="font-medium text-foreground">
                        {user.name}
                      </span>
                    </td>

                    {/* Email */}
                    <td className="px-5 py-4">
                      <span className="text-muted-foreground">
                        {user.email}
                      </span>
                    </td>

                    {/* Role */}
                    <td className="px-5 py-4">
                      <StatusBadge status={user.role} />
                    </td>

                    {/* Account Status */}
                    <td className="px-5 py-4">
                      {user.isBanned ? (
                        <StatusBadge status="rejected" />
                      ) : user.sellerStatus === "pending" ? (
                        <StatusBadge status="pending" />
                      ) : (
                        <StatusBadge status="approved" />
                      )}
                    </td>

                    {/* Registered Date */}
                    <td className="px-5 py-4 whitespace-nowrap">
                      <span className="text-muted-foreground">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        {user.isBanned ? (
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-border"
                            onClick={() => handleUnban(user._id)}
                          >
                            Unban
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-border"
                            onClick={() =>
                              handleBan(user._id, user.name)
                            }
                          >
                            Ban
                          </Button>
                        )}

                        {user.role !== "admin" &&
                          user.sellerStatus !== "approved" && (
                            <Button
                              size="sm"
                              onClick={() =>
                                handlePromote(user._id, user.name)
                              }
                            >
                              Promote to Seller
                            </Button>
                          )}

                        {user.role !== "admin" &&
                          user.sellerStatus === "approved" && (
                            <Button
                              size="sm"
                              onClick={() =>
                                handlePromote(user._id, user.name)
                              }
                            >
                              Promote to Admin
                            </Button>
                          )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Confirmation Dialog */}
      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={executeAction}
      >
        <h3 className="font-semibold text-foreground">
          {action === "ban" ? "Ban User" : "Promote User"}
        </h3>

        <p className="mt-2 text-sm text-muted-foreground">
          {action === "ban"
            ? `Are you sure you want to ban ${pendingUser?.name}?`
            : `Are you sure you want to promote ${pendingUser?.name} to seller?`}
        </p>
      </ConfirmDialog>
    </div>
  );
}
