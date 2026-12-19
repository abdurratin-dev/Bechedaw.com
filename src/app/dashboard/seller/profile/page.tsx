"use client";

import { useState, useEffect } from "react";
import { getSellerData, createSellerData, updateSellerData, deleteSellerData } from "@/lib/actions/api/seller/api";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { ImageUploader } from "@/components/ui/image-uploader";

interface SellerProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  businessName?: string;
  businessDescription?: string;
  image?: string;
  createdAt: string;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<SellerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  async function fetchProfile() {
    try {
      const response: any = await getSellerData("/seller/profile");
      setProfile(response.data);
    } catch (err: any) {
      setError(err.message || "Failed to load profile");
    } finally {
      setLoading(false);
    }
  }

  async function updateField(field: keyof SellerProfile, value: string) {
    if (!profile) return;
    setProfile({ ...profile, [field]: value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!profile) return;
    setSaving(true);
    try {
      await updateSellerData("/seller/profile", {
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
        address: profile.address,
        businessName: profile.businessName,
        businessDescription: profile.businessDescription,
      });
    } catch (err: any) {
      setError(err.message || "Failed to update profile");
    } finally {
      setSaving(false);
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
        <EmptyState title="Failed to load profile" description={error || "An error occurred."} />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState title="Profile Not Found" description="No profile data available." />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 max-w-3xl mx-auto">
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Business Profile</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-900">Full Name</label>
            <input
              type="text"
              placeholder="Full name"
              value={profile.name}
              onChange={(e) => updateField("name", e.target.value)}
              className="w-full h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-900">Email</label>
            <input
              type="email"
              placeholder="Email"
              value={profile.email}
              onChange={(e) => updateField("email", e.target.value)}
              className="w-full h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-900">Phone Number</label>
            <input
              type="tel"
              placeholder="Phone number"
              value={profile.phone || ""}
              onChange={(e) => updateField("phone", e.target.value)}
              className="w-full h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-900">Address</label>
            <textarea
              placeholder="Address"
              value={profile.address || ""}
              onChange={(e) => updateField("address", e.target.value)}
              className="w-full h-24 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-900">Business Name</label>
            <input
              type="text"
              placeholder="Business name"
              value={profile.businessName || ""}
              onChange={(e) => updateField("businessName", e.target.value)}
              className="w-full h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-900">Business Description</label>
            <textarea
              placeholder="Business description"
              value={profile.businessDescription || ""}
              onChange={(e) => updateField("businessDescription", e.target.value)}
              className="w-full h-24 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
            />
          </div>

          <div className="mt-8 flex justify-end">
            <Button disabled={saving}>
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>

        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
            {error}
          </div>
        )}
      </div>
    </div>
  );
}