"use client";

import { useState, useEffect } from "react";
import { StatusBadge } from "@/components/ui/status-badge";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import {
  getAdminData,
  postAdminData,
  patchAdminData,
  deleteAdminData,
} from "@/lib/actions/api/admin/api";
import Link from "next/link";

export interface CategoryRow {
  _id: string;
  name: string;
  description?: string;
  image?: string;
  isActive: boolean;
  createdAt: string;
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingCategory, setPendingCategory] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const [action, setAction] = useState<
    "activate" | "deactivate" | "delete" | null
  >(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  async function fetchCategories() {
    try {
      const response = await getAdminData("/category/v1/admin");
      setCategories(response.data);
    } catch (err: any) {
      setError(err.message || "Failed to load categories");
    } finally {
      setLoading(false);
    }
  }

  async function handleAction(
    categoryId: string,
    categoryName: string,
    act: "activate" | "deactivate" | "delete",
  ) {
    setPendingCategory({ id: categoryId, name: categoryName });
    setAction(act);
    setConfirmOpen(true);
  }

  async function executeAction() {
    if (!pendingCategory) return;
    try {
      if (action === "activate") {
        await patchAdminData(`/category/${pendingCategory.id}`, {
          isActive: true,
        });
        setCategories((cats) =>
          cats.map((c) =>
            c._id === pendingCategory.id ? { ...c, isActive: true } : c,
          ),
        );
      } else if (action === "deactivate") {
        const f = await patchAdminData(`/category/${pendingCategory.id}`, {
          isActive: false,
        });
        console.log(f);
        setCategories((cats) =>
          cats.map((c) =>
            c._id === pendingCategory.id ? { ...c, isActive: false } : c,
          ),
        );
      } else if (action === "delete") {
        await deleteAdminData(`/category/${pendingCategory.id}`);
        setCategories((cats) =>
          cats.filter((c) => c._id !== pendingCategory.id),
        );
      }
    } catch (err: any) {
      setError(err.message || "Action failed");
    } finally {
      setConfirmOpen(false);
      setPendingCategory(null);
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
        <EmptyState
          title="Failed to load categories"
          description={error || "An error occurred."}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-xl font-bold text-gray-900">Manage Categories</h2>
        <div className="relative w-full md:w-64">
          <Link href={"/dashboard/admin/categories/create"}>
            Create category
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">
                Name
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">
                Description
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">
                Status
              </th>
              <th className="px-4 py-3 text-right text-sm font-medium text-gray-500">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {categories.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                  No categories found.
                </td>
              </tr>
            ) : (
              categories.map((cat) => (
                <tr key={cat._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">
                    {cat.name}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {cat.description || "-"}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <StatusBadge
                      status={cat.isActive ? "approved" : "rejected"}
                    />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center gap-2">
                      {cat.isActive ? (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            handleAction(cat._id, cat.name, "deactivate")
                          }
                        >
                          Deactivate
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          onClick={() =>
                            handleAction(cat._id, cat.name, "activate")
                          }
                        >
                          Activate
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          handleAction(cat._id, cat.name, "delete")
                        }
                      >
                        Delete
                      </Button>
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
        <h3>
          {action === "activate"
            ? "Activate Category"
            : action === "deactivate"
              ? "Deactivate Category"
              : "Delete Category"}
        </h3>
        <p className="text-sm text-gray-600">
          {action === "activate"
            ? `Are you sure you want to activate "${pendingCategory?.name}"?`
            : action === "deactivate"
              ? `Are you sure you want to deactivate "${pendingCategory?.name}"?`
              : `Are you sure you want to delete "${pendingCategory?.name}"?`}
        </p>
      </ConfirmDialog>
    </div>
  );
}
