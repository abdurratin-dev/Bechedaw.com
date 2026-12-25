"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import {
  getUserData,
  createUserData,
  deleteUserData,
} from "@/lib/actions/api/user/api";

interface WishlistButtonProps {
  listingId: string;
  className?: string;
}

/**
 * Save/Unsave toggle for a listing (WF-17 step 1, docs/06 `WishlistButton`).
 *
 * - Guest → redirected to /sign-in (auth required to wishlist).
 * - Initial state is resolved by reading the caller's own wishlist;
 *   add/remove are idempotent on the server (EP-WIS-02/03), so a stale
 *   toggle can never duplicate or 409.
 */
export function WishlistButton({ listingId, className }: WishlistButtonProps) {
  const router = useRouter();
  const session = authClient.useSession();
  const userData = session.data?.user;

  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);

  // Resolve whether this listing is already saved (own wishlist only).
  useEffect(() => {
    let cancelled = false;
    if (!userData || !listingId) return;

    (async () => {
      try {
        const response = await getUserData("/wishlist?page=1&limit=100");
        if (!cancelled && response?.success && Array.isArray(response.data)) {
          setSaved(
            response.data.some(
              (item: { _id: string }) => String(item._id) === String(listingId),
            ),
          );
        }
      } catch {
        // Non-fatal: the button simply starts in the "not saved" state.
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [userData, listingId]);

  const toggle = async () => {
    if (!userData) {
      router.push("/sign-in"); // WF-17: guests must sign in first
      return;
    }
    if (busy || !listingId) return;

    setBusy(true);
    try {
      const response = saved
        ? await deleteUserData(`/wishlist/${listingId}`)
        : await createUserData(`/wishlist/${listingId}`, {});

      if (response?.success) {
        setSaved(Boolean(response.data?.added));
      }
    } catch {
      // Keep the previous state on failure — the user can retry.
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={busy}
      aria-pressed={saved}
      aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50 ${
        saved
          ? "border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
          : "border-input bg-card text-foreground/80 hover:border-red-300 hover:text-red-600"
      } ${className ?? ""}`}
    >
      <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
      {busy ? "..." : saved ? "Saved" : "Save"}
    </button>
  );
}
