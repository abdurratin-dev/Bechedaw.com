"use client";

import { useRouter } from "next/navigation";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export default function PaymentFailPage() {
  const router = useRouter();

  const handleRetry = () => {
    router.push("/browse");
  };

  const handleBackToHome = () => {
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <div className="flex flex-col items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
        {/* Fail Icon */}
        <div className="flex items-center justify-center w-20 h-20 rounded-full bg-red-100 text-red-600 mb-6">
          <AlertCircle size={40} />
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">Payment Failed</h1>
        <p className="text-lg text-gray-600 mb-8">
          Your payment could not be processed. Please try again or contact support.
        </p>

        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 max-w-md w-full">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-4">Possible Reasons</h2>
          <ul className="space-y-3 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-red-600 mt-0.5">•</span>
              Insufficient funds in your account.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 mt-0.5">•</span>
              Card declined by your bank.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 mt-0.5">•</span>
              Expired card or incorrect card details.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 mt-0.5">•</span>
              Network connectivity issue during payment.
            </li>
          </ul>
          <p className="text-xs font-medium text-gray-500 mt-3">
            Your order was not placed. No amount has been charged to your account.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md mt-8">
          <Button
            onClick={handleRetry}
            className="flex-1 bg-[#1A7A6D] text-white hover:bg-[#146B5F]"
          >
            Try Again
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