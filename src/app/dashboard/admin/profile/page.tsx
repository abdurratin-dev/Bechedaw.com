"use client";

import { useState, useEffect } from "react";
import { getUserData, updateUserData } from "@/lib/actions/api/user/api";
import { Button } from "@/components/ui/button";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { ImageUploader } from "@/components/ui/image-uploader";
import { authClient } from "@/lib/auth-client";
import { StripEmptyObjects } from "better-auth";
import { Trash2, Upload } from "lucide-react";

interface IProfile {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  email: string;
  emailVerified: boolean;
  name: string;
  image?: string | null | undefined;
  role: string | null | undefined;
  sellerStatus: string | null | undefined;
  isBanned: boolean | null | undefined;
  address: string | null | undefined;
  phone: string | null | undefined;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<
    StripEmptyObjects<IProfile & {}> | undefined
  >();
  // const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [images, setImages] = useState<string>("");
  const [files, setFiles] = useState<string | undefined | null>("");

  const { data: session } = authClient.useSession();
  const user = session?.user;

  useEffect(() => {
    setProfile(user);
    setFiles(user?.image)
  }, [user]);

  async function updateField(field: keyof IProfile, value: string) {
    if (!profile) return;
    setProfile({ ...profile, [field]: value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!profile) return;
    setSaving(true);
    setError("");
    try {
      await authClient.updateUser({
        name: profile.name,
        phone: profile.phone,
        address: profile.address,
        image: images,
      });
    } catch (err: any) {
      setError(err.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList) return;
    const file = fileList[0];
    const data = new FormData();
    data.append("image", file);
    const imgbbApi = `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`;
    const response = await fetch(imgbbApi, {
      method: "POST",
      body: data,
    });
    const uploadImg = await response.json();
    setFiles(uploadImg.data.display_url);
    setImages(uploadImg.data.display_url);
  };

  const removeFile = () => {
    setFiles("");
  };

  // if (loading) {
  //   return (
  //     <div className="flex flex-col items-center justify-center py-20 text-center">
  //       <div className="h-8 w-3/4 animate-pulse bg-muted rounded" />
  //       <div className="h-96 animate-pulse bg-muted rounded" />
  //     </div>
  //   );
  // }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <EmptyState
          title="Failed to load profile"
          description={error || "An error occurred."}
        />
      </div>
    );
  }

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
    <div className="flex flex-col gap-6 max-w-2xl mx-auto">
      <div className="bg-card border border-border rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-foreground mb-6">
          Profile Settings
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Profile Image */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-foreground">
              Profile Image
            </label>
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                {files && (
                  <div className="relative group">
                    <img
                      src={files}
                      className="w-full h-48 object-cover rounded-lg"
                      alt="listing"
                    />
                    <button
                      onClick={() => removeFile()}
                      className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-red-500 flex items-center justify-center text-white text-xs"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                )}
                {!files && (
                  <div className="relative aspect-square w-full rounded-xl border-2 border-dashed border-input flex items-center justify-center hover:border-gray-400 hover:bg-muted cursor-pointer group">
                    <Upload className="h-6 w-6 text-muted-foreground/70 group-hover:text-muted-foreground" />
                    <input
                      type="file"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      onChange={handleFileChange}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Name */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-foreground">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Full name"
              value={profile.name}
              onChange={(e) => updateField("name", e.target.value)}
              className="w-full h-10 rounded-md border border-input px-3 py-2 text-sm focus:ring-2 focus:ring-[#117A66] outline-none"
            />
          </div>

          {/* Email (read-only) */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-foreground">
              Email
            </label>
            <input
              type="email"
              placeholder="Email"
              value={profile.email}
              readOnly
              className="w-full h-10 rounded-md border border-input px-3 py-2 text-sm text-muted-foreground bg-muted"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Email changes must be done through account settings.
            </p>
          </div>

          {/* Phone */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-foreground">
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="Phone number"
              value={profile.phone || ""}
              onChange={(e) => updateField("phone", e.target.value)}
              className="w-full h-10 rounded-md border border-input px-3 py-2 text-sm focus:ring-2 focus:ring-[#117A66] outline-none"
            />
          </div>

          {/* Address */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-foreground">
              Address
            </label>
            <textarea
              placeholder="Address"
              value={profile.address || ""}
              onChange={(e) => updateField("address", e.target.value)}
              className="w-full h-24 rounded-md border border-input px-3 py-2 text-sm focus:ring-2 focus:ring-[#117A66] outline-none"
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
      <div className="bg-card border border-border rounded-xl shadow-sm p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4">
          Account Information
        </h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center p-3 rounded-lg bg-muted border border-border/70">
            <span className="text-sm text-muted-foreground">Role</span>
            <span className="text-sm font-medium text-foreground capitalize">
              {profile.role}
            </span>
          </div>
          <div className="flex justify-between items-center p-3 rounded-lg bg-muted border border-border/70">
            <span className="text-sm text-muted-foreground">Seller Status</span>
            <span
              className={`text-xs font-medium px-2 py-1 rounded-full capitalize`}
            >
              {profile.sellerStatus || "user"}
            </span>
          </div>
          <div className="flex justify-between items-center p-3 rounded-lg bg-muted border border-border/70">
            <span className="text-sm text-muted-foreground">Member Since</span>
            <span className="text-sm font-medium text-foreground">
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
  return "bg-muted text-muted-foreground";
}
