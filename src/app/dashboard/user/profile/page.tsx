"use client";

import { useState, useEffect } from "react";
import { getUserData, updateUserData } from "@/lib/actions/api/user/api";
import { Button } from "@/components/ui/button";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { ImageUploader } from "@/components/ui/image-uploader";

interface SellerProfile {
  id: string;
  name: string;
  email: string;
  profileImage?: string;
  phone?: string;
  address?: string;
  role: string;
  sellerStatus?: string;
  businessName?: string;
  businessDescription?: string;
  wishlistCount?: number;
  createdAt: string;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<SellerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    fetchProfile();
  }, []);

  async function fetchProfile() {
    try {
      const response: any = await getUserData("/profile");
      setProfile(response.data);
      if (response.data.profileImage) {
        setImages([response.data.profileImage]);
      }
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
    setError("");
    try {
      await updateUserData("/profile", {
        name: profile.name,
        profileImage: images.length > 0 ? images[0] : undefined,
        phone: profile.phone || undefined,
        address: profile.address || undefined,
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
    <div className="flex flex-col gap-6 max-w-2xl mx-auto">
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Profile Settings</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Profile Image */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-900">Profile Image</label>
            <ImageUploader
              value={images}
              maxFiles={1}
              onChange={setImages}
              accept="image/*"
            />
          </div>

          {/* Name */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-900">Full Name</label>
            <input
              type="text"
              placeholder="Full name"
              value={profile.name}
              onChange={(e) => updateField("name", e.target.value)}
              className="w-full h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
            />
          </div>

          {/* Email (read-only) */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-900">Email</label>
            <input
              type="email"
              placeholder="Email"
              value={profile.email}
              readOnly
              className="w-full h-10 rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-500 bg-gray-50"
            />
            <p className="text-xs text-gray-500 mt-1">Email changes must be done through account settings.</p>
          </div>

          {/* Phone */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-900">Phone Number</label>
            <input
              type="tel"
              placeholder="Phone number"
              value={profile.phone || ""}
              onChange={(e) => updateField("phone", e.target.value)}
              className="w-full h-10 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
            />
          </div>

          {/* Address */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-900">Address</label>
            <textarea
              placeholder="Address"
              value={profile.address || ""}
              onChange={(e) => updateField("address", e.target.value)}
              className="w-full h-24 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-[#1A7A6D] outline-none"
            />
          </div>

          <div className="mt-8 flex justify-end">
            <Button type="submit" disabled={saving} className="w-full">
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

      {/* Account Info (Read-only) */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Account Information</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-gray-100">
            <span className="text-sm text-gray-600">Role</span>
            <span className="text-sm font-medium text-gray-900 capitalize">{profile.role}</span>
          </div>
          <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-gray-100">
            <span className="text-sm text-gray-600">Seller Status</span>
            <span className={`text-xs font-medium px-2 py-1 rounded-full capitalize ${getStatusClass(profile.sellerStatus)}`}>
              {profile.sellerStatus || "user"}
            </span>
          </div>
          <div className="flex justify-between items-center p-3 rounded-lg bg-gray-50 border border-gray-100">
            <span className="text-sm text-gray-600">Member Since</span>
            <span className="text-sm font-medium text-gray-900">
              {new Date(profile.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function getStatusClass(status: string | undefined): string {
  if (status === "approved") return "bg-green-100 text-green-700";
  if (status === "pending") return "bg-yellow-100 text-yellow-700";
  return "bg-gray-100 text-gray-600";
}