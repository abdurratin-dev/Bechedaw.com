
function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-muted-foreground/15 ${className}`}
    />
  );
}

export default function UsersSkeleton() {
  return (
    <div
      className="flex flex-col gap-6"
      aria-busy="true"
      aria-label="Loading users"
    >
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <Skeleton className="h-7 w-36" />
          <Skeleton className="h-4 w-64 max-w-full" />
        </div>

        <Skeleton className="h-10 w-32 rounded-lg" />
      </div>

      {/* Users Table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-sm">

            {/* Table Header */}
            <thead className="border-b border-border bg-muted/50">
              <tr>
                {[
                  "Profile",
                  "Name",
                  "Email",
                  "Role",
                  "Account Status",
                  "Registered",
                  "Actions",
                ].map((header) => (
                  <th key={header} className="px-5 py-4 text-left">
                    <Skeleton className="h-4 w-20" />
                  </th>
                ))}
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-border">
              {Array.from({ length: 6 }).map((_, index) => (
                <tr key={index}>

                  {/* Profile */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-10 w-10 rounded-full" />
                  </td>

                  {/* Name */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-4 w-28" />
                  </td>

                  {/* Email */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-4 w-40" />
                  </td>

                  {/* Role */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-6 w-16 rounded-full" />
                  </td>

                  {/* Account Status */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-6 w-20 rounded-full" />
                  </td>

                  {/* Registered Date */}
                  <td className="px-5 py-4">
                    <Skeleton className="h-4 w-24" />
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Skeleton className="h-8 w-16 rounded-md" />
                      <Skeleton className="h-8 w-28 rounded-md" />
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
