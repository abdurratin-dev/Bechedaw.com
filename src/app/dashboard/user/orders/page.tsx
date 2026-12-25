
import { getUserData } from "@/lib/actions/api/user/api";
import { StatusBadge } from "@/components/ui/status-badge";
import { EmptyState } from "@/components/ui/empty-state";
import Link from "next/link";
import { ShoppingBag, Search } from "lucide-react";
import OrderSearch from "./OrderSearch";

interface OrderRow {
  _id: string;
  listingId: {
    _id: string;
    title: string;
    images?: string[];
  };
  amount: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
}

interface OrdersResponse {
  success?: boolean;
  data?: OrderRow[];
  message?: string;
}

const MAX_SEARCH_LENGTH = 100;

function parseSearch(
  raw: string | string[] | undefined
): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  return (value ?? "").trim().slice(0, MAX_SEARCH_LENGTH);
}

export default async function OrdersPage({
  searchParams,
}: PageProps<"/dashboard/user/orders">) {
  const rawParams = await searchParams;
  const search = parseSearch(rawParams.search);

  let orders: OrderRow[] = [];
  let error: string | null = null;

  try {
    const query = search
      ? `?search=${encodeURIComponent(search)}`
      : "";

    const response: OrdersResponse | null = await getUserData(
      `/orders${query}`
    );

    if (Array.isArray(response?.data)) {
      orders = response.data;
    } else {
      error = response?.message || "Failed to load orders";
    }
  } catch (err) {
    error =
      err instanceof Error
        ? err.message
        : "Failed to load orders";
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Failed to load orders"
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
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ShoppingBag className="h-5 w-5" />
            </div>

            <h2 className="text-xl font-bold text-foreground">
              My Orders
            </h2>
          </div>

          <p className="mt-2 text-sm text-muted-foreground">
            Track and manage all your orders in one place.
          </p>
        </div>

        {/* Order Search */}
        <div className="w-full md:w-72">
          <OrderSearch value={search} />
        </div>
      </div>

      {/* Orders Table Card */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">

        {/* Card Header */}
        <div className="flex flex-col gap-3 border-b border-border px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <ShoppingBag className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Order History
              </h3>

              <p className="mt-1 text-xs text-muted-foreground">
                View your recent purchases and payment details.
              </p>
            </div>
          </div>

          <span className="w-fit rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground">
            {orders.length} {orders.length === 1 ? "Order" : "Orders"}
          </span>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-sm">

            {/* Table Header */}
            <thead className="border-b border-border bg-muted/50">
              <tr>
                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Order ID
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Product
                </th>

                <th className="px-5 py-4 text-right font-semibold text-muted-foreground">
                  Amount
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Order Status
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Payment
                </th>

                <th className="px-5 py-4 text-left font-semibold text-muted-foreground">
                  Date
                </th>

                <th className="px-5 py-4 text-right font-semibold text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-border">
              {orders.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-12 text-center"
                  >
                    <div className="flex flex-col items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                        <ShoppingBag className="h-6 w-6" />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          No orders found
                        </p>

                        <p className="mt-1 text-xs text-muted-foreground">
                          {search
                            ? "Try searching with a different order or product name."
                            : "Your orders will appear here after making a purchase."}
                        </p>
                      </div>
                    </div>
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr
                    key={order._id}
                    className="transition-colors hover:bg-muted/50"
                  >
                    {/* Order ID */}
                    <td className="px-5 py-4">
                      <span className="font-semibold text-foreground">
                        ORD-{order._id.slice(-8).toUpperCase()}
                      </span>
                    </td>

                    {/* Product */}
                    <td className="max-w-[240px] px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-muted">
                          {order.listingId?.images?.[0] ? (
                            <img
                              src={order.listingId.images[0]}
                              alt={order.listingId.title || "Product"}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                          )}
                        </div>

                        <p className="truncate font-medium text-foreground">
                          {order.listingId?.title || "Unknown Product"}
                        </p>
                      </div>
                    </td>

                    {/* Amount */}
                    <td className="px-5 py-4 text-right">
                      <span className="font-semibold text-foreground">
                        ${Number(order.amount || 0).toLocaleString()}
                      </span>
                    </td>

                    {/* Order Status */}
                    <td className="px-5 py-4">
                      <StatusBadge status={order.status} />
                    </td>

                    {/* Payment Status */}
                    <td className="px-5 py-4">
                      <StatusBadge status={order.paymentStatus} />
                    </td>

                    {/* Date */}
                    <td className="whitespace-nowrap px-5 py-4">
                      <span className="text-muted-foreground">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4 text-right">
                      <Link
                        href={`/dashboard/user/orders/${order._id}`}
                        className="inline-flex h-8 items-center justify-center rounded-md bg-primary px-4 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                      >
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Card Footer */}
        <div className="flex flex-col gap-2 border-t border-border bg-muted/30 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            Showing {orders.length} orders
          </p>

          {search && (
            <p className="text-xs text-muted-foreground">
              Search results for:{" "}
              <span className="font-medium text-foreground">
                {search}
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
