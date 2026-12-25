import OrdersSkeleton from "@/components/skeleton/user-Dashboard/order";

/**
 * Shown while the My Orders server component streams its response
 * (initial page load or direct navigation to a searched URL). Search
 * updates use a transition instead, so the previous results stay
 * visible during those navigations. Markup matches the loading state
 * the client page previously rendered itself.
 */
export default function OrdersLoading() {
  return (
    <OrdersSkeleton />
  );
}
