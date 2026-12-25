
function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-muted-foreground/15 ${className}`}
    />
  );
}

export default function EditListingSkeleton() {
  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Skeleton className="h-12 w-12 rounded-xl" />

          <div className="space-y-2">
            <Skeleton className="h-7 w-40" />
            <Skeleton className="h-4 w-64 max-w-full" />
          </div>
        </div>

        <Skeleton className="h-10 w-40 rounded-lg" />
      </div>

      {/* Product Information */}
      <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="flex items-center gap-3 border-b border-border px-5 py-5 sm:px-7">
          <Skeleton className="h-10 w-10 rounded-lg" />

          <div className="space-y-2">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-3 w-52 max-w-full" />
          </div>
        </div>

        <div className="space-y-5 p-5 sm:p-7">
          {/* Title */}
          <div className="space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-11 w-full rounded-lg" />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-36 w-full rounded-lg" />
            <div className="flex justify-end">
              <Skeleton className="h-3 w-16" />
            </div>
          </div>

          {/* Category & Condition */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-11 w-full rounded-lg" />
            </div>

            <div className="space-y-2">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-11 w-full rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing & Location */}
      <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="flex items-center gap-3 border-b border-border px-5 py-5 sm:px-7">
          <Skeleton className="h-10 w-10 rounded-lg" />

          <div className="space-y-2">
            <Skeleton className="h-5 w-44" />
            <Skeleton className="h-3 w-52 max-w-full" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-7">
          <div className="space-y-2">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-11 w-full rounded-lg" />
          </div>

          <div className="space-y-2">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-11 w-full rounded-lg" />
          </div>
        </div>
      </section>

      {/* Product Images */}
      <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="flex items-center gap-3 border-b border-border px-5 py-5 sm:px-7">
          <Skeleton className="h-10 w-10 rounded-lg" />

          <div className="space-y-2">
            <Skeleton className="h-5 w-36" />
            <Skeleton className="h-3 w-48 max-w-full" />
          </div>
        </div>

        <div className="space-y-4 p-5 sm:p-7">
          {/* Image uploader area */}
          <div className="rounded-xl border border-dashed border-border bg-muted/20 p-4 sm:p-5">
            <div className="flex flex-col items-center justify-center gap-4 py-8">
              <Skeleton className="h-14 w-14 rounded-xl" />
              <div className="space-y-2 text-center">
                <Skeleton className="mx-auto h-4 w-40" />
                <Skeleton className="mx-auto h-3 w-52 max-w-full" />
              </div>
              <Skeleton className="h-9 w-32 rounded-lg" />
            </div>

            {/* Image previews */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton
                  key={i}
                  className="aspect-square w-full rounded-xl"
                />
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <Skeleton className="h-6 w-24 rounded-full" />
          </div>
        </div>
      </section>

      {/* Form Actions */}
      <div className="flex flex-col-reverse gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <Skeleton className="h-3 w-52 max-w-full" />

        <div className="flex flex-col gap-3 sm:flex-row">
          <Skeleton className="h-11 w-full rounded-lg sm:w-24" />
          <Skeleton className="h-11 w-full rounded-lg sm:w-40" />
        </div>
      </div>
    </div>
  );
}
