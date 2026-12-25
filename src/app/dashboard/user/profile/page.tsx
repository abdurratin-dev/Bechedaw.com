
"use client";

import { useState, useEffect } from "react";
import type { CSSProperties } from "react";
import { authClient } from "@/lib/auth-client";

import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import ProfileSkeleton from "@/components/skeleton/profile";

import {
  UserRound,
  Camera,
  Trash2,
  Upload,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  CalendarDays,
  Save,
  Loader2,
  BadgeCheck,
} from "lucide-react";

interface IProfile {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  email: string;
  emailVerified: boolean;
  name: string;
  image?: string | null;
  role: string | null;
  sellerStatus: string | null;
  isBanned: boolean | null;
  address: string | null;
  phone: string | null;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<IProfile | null>(null);

  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);

  const [images, setImages] = useState("");
  const [files, setFiles] = useState("");

  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  // Load Profile Data
  useEffect(() => {
    if (isPending) return;

    if (user) {
      setProfile({
        id: user.id,
        createdAt: new Date(user.createdAt),
        updatedAt: new Date(user.updatedAt),
        email: user.email,
        emailVerified: user.emailVerified,
        name: user.name,
        image: user.image,
        role: user.role ?? null,
        sellerStatus: user.sellerStatus ?? null,
        isBanned: user.isBanned ?? null,
        address: user.address ?? null,
        phone: user.phone ?? null,
      });

      setFiles(user.image || "");
      setImages(user.image || "");
    } else {
      setProfile(null);
    }

    setLoading(false);
  }, [user, isPending]);

  // Update Profile Fields
  function updateField(field: keyof IProfile, value: string) {
    setProfile((prev) =>
      prev ? { ...prev, [field]: value } : prev
    );
  }

  // Upload Profile Image
  async function handleFileChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      e.target.value = "";
      return;
    }

    const data = new FormData();
    data.append("image", file);

    setUploading(true);
    setError(null);

    try {
      const imgbbApi = `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`;

      const response = await fetch(imgbbApi, {
        method: "POST",
        body: data,
      });

      if (!response.ok) {
        throw new Error("Image upload failed.");
      }

      const uploadImg = await response.json();

      if (!uploadImg.success || !uploadImg.data?.display_url) {
        throw new Error("Failed to upload profile image.");
      }

      setFiles(uploadImg.data.display_url);
      setImages(uploadImg.data.display_url);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to upload image"
      );
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  // Remove Profile Image
  function removeFile() {
    setFiles("");
    setImages("");
  }

  // Save Profile
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!profile) return;

    setSaving(true);
    setError(null);

    try {
      const response = await authClient.updateUser({
        name: profile.name,
        phone: profile.phone || "",
        address: profile.address || "",
        image: images,
      });

      if (response.error) {
        throw new Error(response.error.message || "Failed to update profile");
      }

      setProfile((prev) =>
        prev
          ? {
              ...prev,
              image: images,
              updatedAt: new Date(),
            }
          : prev
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to update profile"
      );
    } finally {
      setSaving(false);
    }
  }

  // Loading State
  if (loading || isPending) {
    return <ProfileSkeleton />;
  }

  // Error State
  if (error && !profile) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Failed to load profile"
          description={error}
        />
      </div>
    );
  }

  // Empty State
  if (!profile) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Profile Not Found"
          description="No profile data available."
        />
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
      {/* Page Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <UserRound className="h-6 w-6" />
        </div>

        <div>
          <h1 className="text-xl font-bold text-foreground">
            Profile Settings
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Manage your personal information and account settings.
          </p>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_320px]">
        {/* Profile Settings */}
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
          {/* Card Header */}
          <div className="border-b border-border px-6 py-5">
            <h2 className="text-base font-semibold text-foreground">
              Personal Information
            </h2>

            <p className="mt-1 text-xs text-muted-foreground">
              Update your profile details and contact information.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 p-6">
            {/* Profile Image */}
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-foreground">
                  Profile Picture
                </label>

                <p className="mt-1 text-xs text-muted-foreground">
                  Upload an image to personalize your account.
                </p>
              </div>

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                {/* Image Preview */}
                <div className="relative h-28 w-28 shrink-0">
                  <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-border bg-muted">
                    {files ? (
                      <img
                        src={files}
                        alt="Profile preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <UserRound className="h-12 w-12 text-muted-foreground/50" />
                    )}
                  </div>

                  {/* Camera Icon */}
                  <div className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full border-2 border-card bg-primary text-primary-foreground">
                    <Camera className="h-4 w-4" />
                  </div>
                </div>

                {/* Upload Actions */}
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <label
                      htmlFor="profile-image"
                      className={`inline-flex h-9 cursor-pointer items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 ${
                        uploading ? "pointer-events-none opacity-60" : ""
                      }`}
                    >
                      {uploading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Uploading...
                        </>
                      ) : (
                        <>
                          <Upload className="h-4 w-4" />
                          Upload Image
                        </>
                      )}
                    </label>

                    {files && (
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={uploading}
                        className="border-border text-destructive hover:bg-destructive/10 hover:text-destructive"
                        onClick={removeFile}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Remove
                      </Button>
                    )}

                    <input
                      id="profile-image"
                      type="file"
                      accept="image/*"
                      disabled={uploading}
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Select an image file for your profile.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-border" />

            {/* Full Name + Email */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Full Name */}
              <div className="space-y-2">
                <label
                  htmlFor="fullName"
                  className="block text-sm font-medium text-foreground"
                >
                  Full Name
                </label>

                <div className="relative">
                  <UserRound className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                  <input
                    id="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    value={profile.name || ""}
                    onChange={(e) => updateField("name", e.target.value)}
                    required
                    className="h-11 w-full rounded-lg border border-input bg-background pl-10 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-foreground"
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                  <input
                    id="email"
                    type="email"
                    value={profile.email}
                    readOnly
                    className="h-11 w-full cursor-not-allowed rounded-lg border border-input bg-muted pl-10 pr-3 text-sm text-muted-foreground outline-none"
                  />
                </div>

                <p className="text-xs text-muted-foreground">
                  Email changes must be done through account settings.
                </p>
              </div>

              {/* Phone */}
              <div className="space-y-2 sm:col-span-2">
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-foreground"
                >
                  Phone Number
                </label>

                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                  <input
                    id="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={profile.phone || ""}
                    onChange={(e) => updateField("phone", e.target.value)}
                    className="h-11 w-full rounded-lg border border-input bg-background pl-10 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="space-y-2">
              <label
                htmlFor="address"
                className="block text-sm font-medium text-foreground"
              >
                Address
              </label>

              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

                <textarea
                  id="address"
                  placeholder="Enter your full address"
                  value={profile.address || ""}
                  onChange={(e) => updateField("address", e.target.value)}
                  rows={4}
                  className="w-full resize-none rounded-lg border border-input bg-background py-3 pl-10 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary"
                />
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
              <Button
                type="submit"
                disabled={saving || uploading}
                className="w-full sm:w-auto"
              >
                {saving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving Changes...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Save Changes
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>

        {/* Account Information */}
        <div className="flex flex-col gap-6">
          {/* Account Details Card */}
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
            <div className="border-b border-border px-5 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <ShieldCheck className="h-5 w-5" />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    Account Information
                  </h3>

                  <p className="mt-1 text-xs text-muted-foreground">
                    Your account details.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3 p-5">
              {/* Role */}
              <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/40 p-3">
                <span className="text-sm text-muted-foreground">Role</span>

                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold capitalize text-primary">
                  {profile.role || "User"}
                </span>
              </div>

              {/* Seller Status */}
              <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/40 p-3">
                <span className="text-sm text-muted-foreground">
                  Seller Status
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusClass(profile.sellerStatus || "user")}`}
                >
                  {profile.sellerStatus || "User"}
                </span>
              </div>

              {/* Email Verification */}
              <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/40 p-3">
                <span className="text-sm text-muted-foreground">
                  Email Verified
                </span>

                {profile.emailVerified ? (
                  <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    <BadgeCheck className="h-4 w-4" />
                    Verified
                  </span>
                ) : (
                  <span className="text-xs font-semibold text-yellow-600 dark:text-yellow-400">
                    Not Verified
                  </span>
                )}
              </div>

              {/* Account Status */}
              <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/40 p-3">
                <span className="text-sm text-muted-foreground">
                  Account Status
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    profile.isBanned
                      ? "bg-destructive/10 text-destructive"
                      : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
                  }`}
                >
                  {profile.isBanned ? "Banned" : "Active"}
                </span>
              </div>
            </div>
          </div>

          {/* Member Information */}
          <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <CalendarDays className="h-5 w-5" />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Membership
                </h3>

                <p className="mt-1 text-xs text-muted-foreground">
                  Your account registration date.
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-border bg-muted/40 p-4">
              <p className="text-xs text-muted-foreground">Member Since</p>

              <p className="mt-2 text-base font-semibold text-foreground">
                {new Date(profile.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function getStatusClass(status: string): string {
  if (status === "approved") {
    return "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400";
  }

  if (status === "pending") {
    return "bg-yellow-100 text-yellow-700 dark:bg-yellow-950/50 dark:text-yellow-400";
  }

  return "bg-muted text-muted-foreground";
}
