import { LoaderCircle, ShoppingBag } from "lucide-react";

export default function Loading() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4">

      {/* Subtle Background */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#117A66]/[0.06] blur-3xl" />

      <div className="relative flex w-full max-w-sm flex-col items-center text-center">

        {/* Logo */}
        <div className="relative mb-6">
          <div className="flex h-[68px] w-[68px] items-center justify-center rounded-2xl bg-[#117A66] text-white shadow-lg shadow-[#117A66]/20">
            <ShoppingBag size={30} strokeWidth={1.7} />
          </div>

          {/* Active Indicator */}
          <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-[3px] border-background bg-[#159A82]">
          </span>
        </div>

        {/* Brand */}
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          bechedaw<span className="text-[#117A66]">.</span>com
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Your trusted community marketplace
        </p>

        {/* Loading Indicator */}
        <div className="mt-9 flex items-center gap-3">
          <LoaderCircle
            className="h-5 w-5 animate-spin text-[#117A66]"
            strokeWidth={2}
          />

          <span className="text-sm font-medium text-muted-foreground">
            Preparing your listings...
          </span>
        </div>

      </div>
    </main>
  );
}