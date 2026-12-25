"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { authClient } from "@/lib/auth-client";

export default function PaymentSuccessPage() {
  const router = useRouter();
  const [orderData, setOrderData] = useState<{
    orderId?: string;
    transactionId?: string;
    amount?: number;
    method?: string;
  } | null>(null);
  const {data : session} = authClient.useSession()
  const user = session?.user

  useEffect(() => {
    // Check session for any payment-related data passed via query or state
    const params = new URLSearchParams(window.location.search);
    const orderId = params.get("orderId");
    const transactionId = params.get("transactionId");
    const amount = params.get("amount");
    const method = params.get("method");

    if (orderId || transactionId) {
      setOrderData({
        orderId: orderId || undefined,
        transactionId: transactionId || undefined,
        amount: amount ? parseFloat(amount) : undefined,
        method: method || undefined,
      });
    }
  }, []);

  const handleBackToHome = () => {
    router.push("/");
  };

  const handleViewOrders = () => {
    router.push(`/dashboard/${user?.role}/orders`);
  };

  const isAuthenticated = typeof window !== "undefined" && localStorage.getItem("better-auth.session_token");

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <div className="flex flex-col items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
        {/* Success Icon */}
        <div className="flex items-center justify-center w-20 h-20 rounded-full bg-green-100 text-green-600 mb-6">
          <CheckCircle2 size={40} />
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">Payment Successful</h1>
        <p className="text-lg text-gray-600 mb-8">
          Your payment has been processed successfully. Thank you for shopping with Bechedaw.com!
        </p>

        {/* Order Summary Card */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 max-w-md w-full mb-8">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-4">Order Summary</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center border-b border-gray-100 pb-2">
              <span className="text-sm text-gray-500">Order ID</span>
              <span className="text-sm font-medium text-gray-900 truncate">
                {orderData?.orderId || "N/A"}
              </span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-100 pb-2">
              <span className="text-sm text-gray-500">Transaction ID</span>
              <span className="text-sm font-medium text-gray-900 truncate">
                {orderData?.transactionId || "N/A"}
              </span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-100 pb-2">
              <span className="text-sm text-gray-500">Payment Method</span>
              <span className="text-sm font-medium text-gray-900 capitalize">
                {orderData?.method || "N/A"}
              </span>
            </div>
            <div className="flex justify-between items-center pt-2">
              <span className="text-sm font-medium text-gray-500">Amount</span>
              <span className="text-lg font-bold text-[#1A7A6D]">
                ${orderData?.amount?.toFixed(2) || "0.00"}
              </span>
            </div>
          </div>
          <p className="text-xs font-medium text-green-600 mt-3 flex items-center gap-1">
            <CheckCircle2 size={12} />
            Payment confirmed and order placed successfully.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
          <Button
            onClick={handleViewOrders}
            className="flex-1 bg-[#1A7A6D] text-white hover:bg-[#146B5F]"
          >
            View My Orders
          </Button>
          <Button
            onClick={handleBackToHome}
            variant="outline"
            className="flex-1"
          >
            Continue Shopping
          </Button>
        </div>
      </div>
    </div>
  );
}