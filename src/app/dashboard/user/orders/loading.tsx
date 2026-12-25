/**
 * Shown while the My Orders server component streams its response
 * (initial page load or direct navigation to a searched URL). Search
 * updates use a transition instead, so the previous results stay
 * visible during those navigations. Markup matches the loading state
 * the client page previously rendered itself.
 */
export default function OrdersLoading() {
  return (
    <div className="flex flex-col gap-4">
      <div className="h-8 w-3/4 animate-pulse bg-gray-200 rounded" />
      <div className="h-96 animate-pulse bg-gray-200 rounded" />
    </div>
  );
}
