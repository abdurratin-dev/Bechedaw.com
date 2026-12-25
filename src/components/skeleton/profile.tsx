
function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-muted-foreground/15 ${className}`}
    />
  );
}

export default function ProfileSkeleton() {
  return (
    <div
      className="mx-auto flex w-full max-w-6xl flex-col gap-6"
      aria-busy="true"
      aria-label="Loading profile"
    >
      {/* Page Header */}
      <div className="flex items-center gap-3">
        <Skeleton className="h-11 w-11 shrink-0 rounded-xl" />

        <div className="space-y-2">
          <Skeleton className="h-6 w-36" />
          <Skeleton className="h-3.5 w-64 max-w-full" />
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_320px]">

        {/* Profile Settings Card */}
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">

          {/* Card Header */}
          <div className="space-y-2 border-b border-border px-6 py-5">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-3.5 w-64 max-w-full" />
          </div>

          <div className="space-y-6 p-6">

            {/* Profile Picture */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-3 w-64 max-w-full" />
              </div>

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

                {/* Image Preview */}
                <div className="relative h-28 w-28 shrink-0">
                  <Skeleton className="h-full w-full rounded-2xl" />
                  <Skeleton className="absolute -bottom-2 -right-2 h-9 w-9 rounded-full" />
                </div>

                {/* Upload Actions */}
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Skeleton className="h-9 w-32 rounded-md" />
                    <Skeleton className="h-9 w-24 rounded-md" />
                  </div>

                  <Skeleton className="h-3 w-48" />
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-border" />

            {/* Full Name + Email */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              {/* Full Name */}
              <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-11 w-full rounded-lg" />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-11 w-full rounded-lg" />
                <Skeleton className="h-3 w-48 max-w-full" />
              </div>

              {/* Phone */}
              <div className="space-y-2 sm:col-span-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-11 w-full rounded-lg" />
              </div>
            </div>

            {/* Address */}
            <div className="space-y-2">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-28 w-full rounded-lg" />
            </div>

            {/* Submit Button */}
            <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
              <Skeleton className="h-10 w-full rounded-md sm:w-36" />
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="flex flex-col gap-6">

          {/* Account Information Card */}
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">

            {/* Card Header */}
            <div className="border-b border-border px-5 py-5">
              <div className="flex items-center gap-3">
                <Skeleton className="h-10 w-10 rounded-lg" />

                <div className="space-y-2">
                  <Skeleton className="h-4 w-36" />
                  <Skeleton className="h-3 w-28" />
                </div>
              </div>
            </div>

            {/* Account Details */}
            <div className="space-y-3 p-5">

              {/* Role */}
              <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/40 p-3">
                <Skeleton className="h-4 w-12" />
                <Skeleton className="h-6 w-20 rounded-full" />
              </div>

              {/* Seller Status */}
              <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/40 p-3">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-6 w-20 rounded-full" />
              </div>

              {/* Email Verification */}
              <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/40 p-3">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-4 w-20" />
              </div>

              {/* Account Status */}
              <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/40 p-3">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-6 w-16 rounded-full" />
              </div>
            </div>
          </div>

          {/* Membership Card */}
          <div className="rounded-xl border border-border bg-card p-5 shadow-sm">

            {/* Membership Header */}
            <div className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-lg" />

              <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-40" />
              </div>
            </div>

            {/* Member Since */}
            <div className="mt-5 space-y-3 rounded-lg border border-border bg-muted/40 p-4">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-5 w-40" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
