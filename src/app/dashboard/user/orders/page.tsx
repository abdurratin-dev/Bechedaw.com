import { getUserData } from "@/lib/actions/api/user/api";
import { StatusBadge } from "@/components/ui/status-badge";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import OrderSearch from "./OrderSearch";

interface OrderRow {
  _id: string;
  listingId: { _id: string; title: string; images?: string[] };
  amount: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
}

/** Shape returned by GET /api/v1/orders. */
interface OrdersResponse {
  success?: boolean;
  data?: OrderRow[];
  message?: string;
}

const MAX_SEARCH_LENGTH = 100;

/**
 * Read and validate the search query from the URL. A repeated parameter
 * arrives as an array — use the first value.
 */
function parseSearch(
  raw: string | string[] | undefined,
): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  return (value ?? "").trim().slice(0, MAX_SEARCH_LENGTH);
}

/**
 * My Orders — Server Component.
 *
 * Reads the search query from the URL and fetches the authenticated
 * user's orders from the existing backend API on the server. The
 * backend receives `?search=` and returns the orders to render; no
 * orders are fetched or filtered in the browser. Authentication is
 * forwarded server-side by `getUserData` → `getApi` (session cookie →
 * Bearer token), so users only ever see their own orders.
 */
export default async function OrdersPage({
  searchParams,
}: PageProps<"/dashboard/user/orders">) {
  const rawParams = await searchParams;
  const search = parseSearch(rawParams.search);

  let orders: OrderRow[] = [];
  let error: string | null = null;

  try {
    const query = search ? `?search=${encodeURIComponent(search)}` : "";
    const response: OrdersResponse | null = await getUserData(
      `/orders${query}`,
    );
    if (Array.isArray(response?.data)) {
      orders = response.data;
    } else {
      error = response?.message || "Failed to load orders";
    }
  } catch (err) {
    error = err instanceof Error ? err.message : "Failed to load orders";
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Failed to load orders"
          description={error || "An error occurred."}
        />
      </div>
    );
  }

  const mapOrder = orders.map((o) => {
    return {
      _id: `ord-${o._id}`,
      listingId: o.listingId,
      amount: o.amount,
      status: o.status,
      paymentStatus: o.paymentStatus,
      createdAt: o.createdAt,
    };
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-xl font-bold text-foreground">My Orders</h2>
        <OrderSearch value={search} />
      </div>

      <div className="flex flex-col sm:flex-row gap-4"></div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-border">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Order ID
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Product
              </th>
              <th className="px-4 py-3 text-right text-sm font-medium text-foreground">
                Amount
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Order Status
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Payment
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Date
              </th>
              <th className="px-4 py-3 text-right text-sm font-medium text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {mapOrder.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">
                  No orders found.
                </td>
              </tr>
            ) : (
              mapOrder.map((order) => (
                <tr key={order._id} className="hover:bg-muted">
                  <td className="px-4 py-3 text-sm font-medium text-foreground truncate">
                    {order._id.toUpperCase()}
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground truncate max-w-[200px]">
                    {order.listingId?.title}
                  </td>
                  <td className="px-4 py-3 text-sm text-right font-medium text-foreground">
                    ${order.amount}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <StatusBadge status={order.paymentStatus} />
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button size="sm" className="flex items-center justify-center">
                        <Link href={`/dashboard/user/orders/${order._id}`} className="items-center text-center h-full w-full">
                        View
                        </Link>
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
  );
}
