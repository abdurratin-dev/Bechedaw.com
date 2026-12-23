"use client";

import { useState, useEffect } from "react";
import { StatusBadge } from "@/components/ui/status-badge";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { getAdminData, postAdminData, patchAdminData, deleteAdminData } from "@/lib/actions/api/admin/api";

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
  const [pendingUser, setPendingUser] = useState<{ id: string; name: string } | null>(null);
  const [action, setAction] = useState<"ban" | "unban" | "promote" | null>(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    try {
      const response = await getAdminData("/users");
      setUsers(response.data);
    } catch (err: any) {
      setError(err.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  }


  async function handleBan(userId: string, userName: string) {
    setPendingUser({ id: userId, name: userName });
    setAction("ban");
    setConfirmOpen(true);
  }

  async function handleUnban(userId: string) {
    try {
      const unban = await patchAdminData(`/users/${userId}/unban`, {});
      setUsers(users.map(u => u._id === userId ? { ...u, isBanned: false } : u));
    } catch (err: any) {
      setError(err.message || "Failed to unban user");
    }
  }

  async function handlePromote(userId: string, userName: string) {
    setPendingUser({ id: userId, name: userName });
    setAction("promote");
    setConfirmOpen(true);
  }

  async function executeAction() {
    if (!pendingUser) return;
    try {
      if (action === "ban") {
        const ban = await patchAdminData(`/users/${pendingUser.id}/ban`, {});
        setUsers(users.map(u => u._id === pendingUser.id ? { ...u, isBanned: true } : u));
      } else if (action === "promote") {
        const promot = await patchAdminData(`/users/${pendingUser.id}/promote-seller`, {});
        console.log(promot);
        setUsers(users.map(u => u._id === pendingUser.id ? { ...u, role: "seller", sellerStatus: "approved" } : u));
      }
    } catch (err: any) {
      setError(err.message || "Action failed");
    } finally {
      setConfirmOpen(false);
      setPendingUser(null);
      setAction(null);
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        <div className="h-8 w-3/4 animate-pulse bg-gray-200 rounded" />
        <div className="h-96 animate-pulse bg-gray-200 rounded" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState title="Failed to load users" description={error || "An error occurred."} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-xl font-bold text-gray-900">Manage Users</h2>
        <div className="relative w-full md:w-64">
          <input
            type="text"
            placeholder="Search name or email..."
            className="w-full h-9 pl-10 pr-4 rounded-full border border-gray-200 bg-gray-50 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Profile</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Name</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Email</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Role</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Account Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Registered</th>
              <th className="px-4 py-3 text-right text-sm font-medium text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {users.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-gray-500">
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{user.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{user.email}</td>
                  <td className="px-4 py-3 text-sm">
                    <StatusBadge status={user.role} />
                  </td>
                  <td className="px-4 py-3 text-sm">
                    {user.isBanned ? (
                      <StatusBadge status="rejected" />
                    ) : user.sellerStatus === "pending" ? (
                      <StatusBadge status="pending" />
                    ) : (
                      <StatusBadge status="approved" />
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center gap-2">
                      {user.isBanned ? (
                        <Button size="sm" variant="outline" onClick={() => handleUnban(user._id)}>
                          Unban
                        </Button>
                      ) : (
                        <Button size="sm" variant="outline" onClick={() => handleBan(user._id, user.name)}>
                          Ban
                        </Button>
                      )}
                      {user.role !== "admin" && user.sellerStatus !== "approved" ? (
                        <Button size="sm" onClick={() => handlePromote(user._id, user.name)}>
                          Promote to Seller
                        </Button>
                      ) : user.role !== "admin" && (
                        <Button size="sm" onClick={() => handlePromote(user._id, user.name)}>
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

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={executeAction}
      >
        {action === "ban" ? "Ban User" : "Promote to Seller"}
        <p className="text-sm text-gray-600">
          {action === "ban"
            ? `Are you sure you want to ban ${pendingUser?.name}?`
            : `Are you sure you want to promote ${pendingUser?.name} to seller?`}
        </p>
      </ConfirmDialog>
    </div>
  );
}
