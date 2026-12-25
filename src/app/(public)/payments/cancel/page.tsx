"use client";

import { useRouter } from "next/navigation";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export default function PaymentCancelPage() {
  const router = useRouter();

  const handleRetry = () => {
    router.push("/browse");
  };

  const handleBackToHome = () => {
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-muted font-sans text-foreground">
      <div className="flex flex-col items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
        {/* Cancel Icon */}
        <div className="flex items-center justify-center w-20 h-20 rounded-full bg-red-100 text-red-600 mb-6">
          <AlertCircle size={40} />
        </div>

        <h1 className="text-3xl font-bold text-foreground mb-4">Payment Cancelled</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Your payment was cancelled. No charges have been made to your account.
        </p>

        <div className="bg-card border border-border rounded-2xl shadow-sm p-8 max-w-md w-full">
          <h2 className="text-sm font-semibold text-foreground/80 uppercase tracking-wider mb-4">What happened?</h2>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-red-600 mt-0.5">•</span>
              You chose to cancel the payment during checkout.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 mt-0.5">•</span>
              The payment session timed out.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 mt-0.5">•</span>
              There was an issue connecting to the payment provider.
            </li>
          </ul>
          <p className="text-xs font-medium text-muted-foreground mt-3">
            Your order was not placed. No amount has been charged.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md mt-8">
          <Button
            onClick={handleRetry}
            className="flex-1 bg-[#117A66] text-white hover:bg-[#0E5B4C]"
          >
            Browse Listings
          </Button>
          <Button
            onClick={handleBackToHome}
            variant="outline"
            className="flex-1"
          >
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}