"use client";

import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";

/**
 * Error boundary for the Browse route. API failures are handled
 * inside the page itself (so filters stay usable); this boundary is
 * the safety net for unexpected rendering errors.
 */
export default function BrowseError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-muted font-sans text-foreground">
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Failed to load listings"
          description={
            error.message || "An unexpected error occurred while loading listings."
          }
        />
        <Button type="button" variant="outline" onClick={reset}>
          Try again
        </Button>
      </div>
    </div>
  );
}
