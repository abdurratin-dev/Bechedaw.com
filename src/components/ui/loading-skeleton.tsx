import { cn } from "@/lib/utils";

export function LoadingSkeleton({
  className = "",
  width = "100%",
  height = "16px",
  borderRadius = "4px",
}: {
  className?: string;
  width?: string | number;
  height?: string | number;
  borderRadius?: string | number;
}) {
  return (
    <div
      className={cn("animate-pulse bg-gray-200 rounded", className)}
      style={{ width, height, borderRadius }}
    />
  );
}
