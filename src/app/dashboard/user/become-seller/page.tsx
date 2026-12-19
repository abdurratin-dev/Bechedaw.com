"use client";

import { useState, useEffect } from "react";
import { getUserData, createUserData } from "@/lib/actions/api/user/api";
import { Button } from "@/components/ui/button";
import { ImageUploader } from "@/components/ui/image-uploader";
import { EmptyState } from "@/components/ui/empty-state";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

export default function BecomeSellerPage() {
  const [application, setApplication] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const [businessName, setBusinessName] = useState("");
  const [businessDescription, setBusinessDescription] = useState("");
  const [documentUrl, setDocumentUrl] = useState("");

  useEffect(() => {
    fetchApplication();
  }, []);

  async function fetchApplication() {
    try {
      const response: any = await getUserData("/seller-applications/me");
      setApplication(response.data);
    } catch (err: any) {
      // 404 means no application yet - that's normal
      if (err.message?.includes("404")) {
        setApplication(null);
      } else {
        setError(err.message || "Failed to load application status");
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit() {
    if (!businessName || !businessDescription || !documentUrl) {
      setError("All fields are required");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      await createUserData("/seller-applications", {
        businessName,
        businessDescription,
        nidOrDocument: documentUrl,
      });
      setFormOpen(false);
      setBusinessName("");
      setBusinessDescription("");
      setDocumentUrl("");
      setApplication({ status: "pending" });
    } catch (err: any) {
      setError(err.message || "Failed to submit application");
    } finally {
      setSubmitting(false);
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

  // No application yet - show form
  if (!application) {
    return (
      <div className="flex flex-col gap-6 max-w-md mx-auto">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-[#1A7A6D]/10 flex items-center justify-center text-[#1A7A6D] mx-auto mb-4">
            <span className="text-xl">✍️</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Become a Seller</h2>
          <p className="text-sm text-gray-600 mb-6">
            Apply to sell on Bechedaw.com. Once approved, you'll be able to create listings and manage your own store.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }} className="space-y-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-900">Business Name</label>
              <input
                type="text"
                placeholder="Your business name"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-900">Business Description</label>
              <textarea
                placeholder="Describe your business..."
                value={businessDescription}
                onChange={(e) => setBusinessDescription(e.target.value)}
                className="w-full h-32 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-900">NID or Document Upload</label>
              <ImageUploader
                value={documentUrl ? [documentUrl] : []}
                maxFiles={1}
                onChange={(files) => setDocumentUrl(files[0] || "")}
                accept="image/*,application/pdf"
              />
            </div>
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
                {error}
              </div>
            )}
            <Button type="submit" disabled={submitting} className="w-full">
              {submitting ? "Submitting..." : "Submit Application"}
            </Button>
          </form>
        </div>
      </div>
    );
  }

  // Application exists - show status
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
          <p className="text-sm text-gray-600">{application.businessName || "-"}</p>
          <p className="text-xs text-gray-500">{new Date(application.createdAt).toLocaleDateString()}</p>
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
            <Button size="sm" onClick={() => setConfirmOpen(true)}>
              Apply Again
            </Button>
          </div>
        ) : (
          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <h3 className="text-sm font-medium text-green-800 mb-2">Application Approved</h3>
            <p className="text-sm text-green-700">
              Congratulations! Your seller application has been approved. You can now create listings.
            </p>
            <Button size="sm" onClick={() => (window.location.href = "/dashboard/seller")}>
              Go to Seller Dashboard
            </Button>
          </div>
        )}

        <ConfirmDialog
          open={confirmOpen}
          onClose={() => setConfirmOpen(false)}
          onConfirm={() => setFormOpen(true)}
          title="Apply Again"
          description="Are you sure you want to submit a new seller application?"
          confirmLabel="Apply Again"
        />
      </div>
    </div>
  );
}