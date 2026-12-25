
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { getAdminData, patchAdminData, deleteAdminData } from "@/lib/actions/api/admin/api";
import { StatusBadge } from "@/components/ui/status-badge";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import CategoriesSkeleton from "@/components/skeleton/admin-dashboard/category";

export interface CategoryRow {
  _id: string;
  name: string;
  description?: string;
  image?: string;
  isActive: boolean;
  createdAt: string;
}

type CategoryAction = "activate" | "deactivate" | "delete";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const [pendingCategory, setPendingCategory] = useState<{
    id: string;
    name: string;
  } | null>(null);

  const [action, setAction] = useState<CategoryAction | null>(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  async function fetchCategories() {
    try {
      const response = await getAdminData("/category/v1/admin");
      setCategories(response.data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load categories"
      );
    } finally {
      setLoading(false);
    }
  }

  function handleAction(
    categoryId: string,
    categoryName: string,
    act: CategoryAction
  ) {
    setPendingCategory({ id: categoryId, name: categoryName });
    setAction(act);
    setConfirmOpen(true);
  }

  async function executeAction() {
    if (!pendingCategory || !action) return;

    try {
      setError(null);

      if (action === "activate") {
        await patchAdminData(`/category/${pendingCategory.id}`, {
          isActive: true,
        });

        setCategories((prev) =>
          prev.map((category) =>
            category._id === pendingCategory.id
              ? { ...category, isActive: true }
              : category
          )
        );
      } else if (action === "deactivate") {
        await patchAdminData(`/category/${pendingCategory.id}`, {
          isActive: false,
        });

        setCategories((prev) =>
          prev.map((category) =>
            category._id === pendingCategory.id
              ? { ...category, isActive: false }
              : category
          )
        );
      } else if (action === "delete") {
        await deleteAdminData(`/category/${pendingCategory.id}`);

        setCategories((prev) =>
          prev.filter((category) => category._id !== pendingCategory.id)
        );
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Action failed"
      );
    } finally {
      setConfirmOpen(false);
      setPendingCategory(null);
      setAction(null);
    }
  }

  if (loading) {
    return (
      <CategoriesSkeleton />
    );
  }

  if (error && categories.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Failed to load categories"
          description={error}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">

      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground">
            Manage Categories
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Create, manage and organize product categories.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Total Categories */}
          <div className="rounded-lg border border-border bg-card px-4 py-2.5">
            <p className="text-sm text-muted-foreground">
              Total Categories:{" "}
              <span className="font-semibold text-foreground">
                {categories.length}
              </span>
            </p>
          </div>

          {/* Create Category */}
          <Link
            href="/dashboard/admin/categories/create"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" />
            Create Category
          </Link>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400">
          {error}
        </div>
      )}

      {/* Categories Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-sm">

            {/* Table Header */}
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Category
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Description
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Status
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Created
                </th>

                <th className="px-5 py-4 text-right font-semibold text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-border">
              {categories.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-12 text-center text-muted-foreground"
                  >
                    No categories found.
                  </td>
                </tr>
              ) : (
                categories.map((category) => (
                  <tr
                    key={category._id}
                    className="transition-colors hover:bg-muted/50"
                  >
                    {/* Category Name */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-muted">
                          {category.image ? (
                            <img
                              src={category.image}
                              alt={category.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <span className="text-sm font-semibold text-muted-foreground">
                              {category.name?.charAt(0).toUpperCase() || "C"}
                            </span>
                          )}
                        </div>

                        <span className="font-medium text-foreground">
                          {category.name}
                        </span>
                      </div>
                    </td>

                    {/* Description */}
                    <td className="max-w-[280px] px-5 py-4">
                      <p className="line-clamp-2 text-sm text-muted-foreground">
                        {category.description || "-"}
                      </p>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <StatusBadge
                        status={category.isActive ? "approved" : "rejected"}
                      />
                    </td>

                    {/* Created Date */}
                    <td className="whitespace-nowrap px-5 py-4">
                      <span className="text-sm text-muted-foreground">
                        {new Date(category.createdAt).toLocaleDateString()}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        {category.isActive ? (
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-border"
                            onClick={() =>
                              handleAction(
                                category._id,
                                category.name,
                                "deactivate"
                              )
                            }
                          >
                            Deactivate
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            onClick={() =>
                              handleAction(
                                category._id,
                                category.name,
                                "activate"
                              )
                            }
                          >
                            Activate
                          </Button>
                        )}

                        <Button
                          size="sm"
                          variant="outline"
                          className="border-border text-destructive hover:bg-destructive/10 hover:text-destructive"
                          onClick={() =>
                            handleAction(
                              category._id,
                              category.name,
                              "delete"
                            )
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
      </div>

      {/* Confirmation Dialog */}
      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={executeAction}
        title={getDialogTitle(action)}
        description={getDialogDescription(
          action,
          pendingCategory?.name || null
        )}
        confirmLabel={getConfirmLabel(action)}
        confirmVariant={action === "delete" ? "danger" : "default"}
      />
    </div>
  );
}

function getDialogTitle(action: CategoryAction | null): string {
  if (action === "activate") return "Activate Category";
  if (action === "deactivate") return "Deactivate Category";
  return "Delete Category";
}

function getDialogDescription(
  action: CategoryAction | null,
  categoryName: string | null
): string {
  if (action === "activate") {
    return `Are you sure you want to activate "${categoryName}"?`;
  }

  if (action === "deactivate") {
    return `Are you sure you want to deactivate "${categoryName}"?`;
  }

  return `Are you sure you want to delete "${categoryName}"? This action cannot be undone.`;
}

function getConfirmLabel(action: CategoryAction | null): string {
  if (action === "activate") return "Activate";
  if (action === "deactivate") return "Deactivate";
  return "Delete";
}
