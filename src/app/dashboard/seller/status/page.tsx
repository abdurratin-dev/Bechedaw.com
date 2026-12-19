"use client";

import { useEffect, useState } from "react";
import { getSellerData, createSellerData, updateSellerData, deleteSellerData } from "@/lib/actions/api/seller/api";
import { StatusBadge } from "@/components/ui/status-badge";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";

interface Application {
  id: string;
  businessName: string;
  businessDescription: string;
  status: string;
  createdAt: string;
}

export default function SellerStatusPage() {
  const [application, setApplication] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchApplication();
  }, []);

  async function fetchApplication() {
    try {
      const response: any = await getSellerData("/seller/profile");
      setApplication(response.data);
    } catch (err: any) {
      setError(err.message || "Failed to load application status");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="h-8 w-3/4 animate-pulse bg-gray-200 rounded" />
        <div className="h-96 animate-pulse bg-gray-200 rounded" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState title="Failed to load application status" description={error || "An error occurred."} />
      </div>
    );
  }

  if (!application) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState title="No Application Found" description="No seller application found." />
      </div>
    );
  }

  const statusColor =
    application.status === "approved" ? "bg-green-100 text-green-700" :
    application.status === "rejected" ? "bg-red-100 text-red-700" :
    "bg-yellow-100 text-yellow-700";

  return (
    <div className="flex flex-col gap-6 max-w-md mx-auto">
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-8 text-center">
        <div className="flex justify-center mb-6">
          <div className={`flex h-8 w-8 rounded-full flex items-center justify-center ${statusColor}`}>
            <span className="text-sm font-medium">
              {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
            </span>
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-bold text-gray-900">Seller Application</h2>
          <p className="text-sm text-gray-600">{application.businessName}</p>
          <p className="text-xs text-gray-500">{new Date(application.createdAt).toLocaleDateString()}</p>
        </div>

        <div className="mt-6">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Business Description</h4>
          <p className="text-sm text-gray-600">{application.businessDescription}</p>
        </div>
      </div>

      {application.status === "pending" ? (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="text-sm font-medium text-blue-800 mb-2">Application Under Review</h3>
          <p className="text-sm text-blue-700">
            Your seller application has been submitted and is awaiting admin approval.
            You'll be notified once your application has been reviewed.
          </p>
        </div>
      ) : application.status === "rejected" ? (
        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <h3 className="text-sm font-medium text-red-800 mb-2">Application Rejected</h3>
          <p className="text-sm text-red-700">
            Your seller application has been rejected. You can submit a new application.
          </p>
          <Button size="sm" onClick={() => (window.location.href = "/dashboard/seller/listings/create")}>
            Apply Again
          </Button>
        </div>
      ) : (
        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <h3 className="text-sm font-medium text-green-800 mb-2">Application Approved</h3>
          <p className="text-sm text-green-700">
            Congratulations! Your seller application has been approved. You can now create listings.
          </p>
          <Button size="sm" onClick={() => (window.location.href = "/dashboard/seller/listings/create")}>
            Create Listing
          </Button>
        </div>
      )}

      <div className="mt-8 flex justify-center">
        <a href="/dashboard/seller/listings">
          <Button size="sm">Go to My Listings</Button>
        </a>
      </div>
    </div>
  );
}