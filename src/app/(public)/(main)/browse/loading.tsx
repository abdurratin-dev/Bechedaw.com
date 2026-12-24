/**
 * Shown while the Browse server component streams its first response
 * (initial page load or direct navigation to a filtered URL). Filter
 * and pagination changes use transitions instead, so the previous
 * results stay visible during those navigations.
 */
export default function BrowseLoading() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Header skeleton */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 py-6">
            <div>
              <div className="h-7 w-56 animate-pulse bg-gray-200 rounded" />
              <div className="h-4 w-72 mt-2 animate-pulse bg-gray-200 rounded" />
            </div>
          </div>
        </div>
      </header>

      <div className="flex justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Filter panel skeleton */}
        <aside className="w-full md:w-72 lg:w-80 shrink-0">
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 sticky top-4">
            <div className="h-4 w-32 animate-pulse bg-gray-200 rounded mb-6" />
            <div className="flex flex-col gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="flex flex-col gap-1.5">
                  <div className="h-3 w-16 animate-pulse bg-gray-200 rounded" />
                  <div className="h-10 w-full animate-pulse bg-gray-200 rounded-md" />
                </div>
              ))}
              <div className="h-8 w-full animate-pulse bg-gray-200 rounded-md mt-2" />
            </div>
          </div>
        </aside>

        {/* Results skeleton */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-64 animate-pulse bg-gray-200 rounded-xl"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
