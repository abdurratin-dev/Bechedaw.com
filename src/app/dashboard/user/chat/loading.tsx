
function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-muted-foreground/15 ${className}`}
    />
  );
}

export default function ChatbotSkeleton() {
  return (
    <div
      className="relative flex h-full min-h-[500px] flex-col overflow-hidden rounded-2xl border border-input bg-card"
      aria-busy="true"
      aria-label="Loading chatbot"
    >
      {/* Chatbot Header */}
      <div className="flex items-center justify-between border-b border-border p-4">
        <div className="flex items-center gap-3">
          <Skeleton className="h-10 w-10 shrink-0 rounded-full" />

          <div className="space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Skeleton className="h-8 w-8 rounded-lg" />
          <Skeleton className="h-8 w-8 rounded-lg" />
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex flex-1 flex-col gap-6 overflow-hidden p-4">

        {/* Assistant Message */}
        <div className="flex items-start gap-2">
          <Skeleton className="h-8 w-8 shrink-0 rounded-full" />

          <div className="max-w-[75%] space-y-2 rounded-2xl rounded-tl-sm bg-muted p-4">
            <Skeleton className="h-3.5 w-48 max-w-full" />
            <Skeleton className="h-3.5 w-40 max-w-full" />
            <Skeleton className="h-3.5 w-24 max-w-full" />
          </div>
        </div>

        {/* User Message */}
        <div className="flex justify-end">
          <div className="max-w-[75%] space-y-2 rounded-2xl rounded-tr-sm bg-muted p-4">
            <Skeleton className="h-3.5 w-44 max-w-full" />
            <Skeleton className="h-3.5 w-28 max-w-full" />
          </div>
        </div>

        {/* Assistant Message */}
        <div className="flex items-start gap-2">
          <Skeleton className="h-8 w-8 shrink-0 rounded-full" />

          <div className="max-w-[75%] space-y-2 rounded-2xl rounded-tl-sm bg-muted p-4">
            <Skeleton className="h-3.5 w-52 max-w-full" />
            <Skeleton className="h-3.5 w-44 max-w-full" />
            <Skeleton className="h-3.5 w-32 max-w-full" />
          </div>
        </div>

        {/* User Message */}
        <div className="flex justify-end">
          <div className="max-w-[75%] space-y-2 rounded-2xl rounded-tr-sm bg-muted p-4">
            <Skeleton className="h-3.5 w-36 max-w-full" />
          </div>
        </div>

        {/* Assistant Typing Indicator */}
        <div className="flex items-center gap-2">
          <Skeleton className="h-8 w-8 shrink-0 rounded-full" />

          <div className="flex items-center gap-1 rounded-full bg-muted px-4 py-3">
            <Skeleton className="h-2 w-2 rounded-full" />
            <Skeleton className="h-2 w-2 rounded-full" />
            <Skeleton className="h-2 w-2 rounded-full" />
          </div>
        </div>
      </div>

      {/* Chat Input */}
      <div className="border-t border-border bg-card p-4">
        <div className="flex items-center gap-3 rounded-xl border border-input bg-muted/50 p-2">
          <Skeleton className="h-5 flex-1" />
          <Skeleton className="h-9 w-9 shrink-0 rounded-lg" />
        </div>

        <div className="mt-3 flex justify-center">
          <Skeleton className="h-3 w-40" />
        </div>
      </div>
    </div>
  );
}
