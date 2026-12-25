"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import CreateListingPage from "@/app/dashboard/seller/listings/create/page";
import { ListingRow } from "@/app/dashboard/seller/listings/page";

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "Confirm",
  confirmVariant = "destructive",
  children,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  description?: string;
  confirmLabel?: string;
  confirmVariant?: "destructive" | "default" | "outline" | "danger";
  children?: React.ReactNode;
}) {
  if (!open) return null;
  // if (confirmLabel === "Edit"){
  //   return <div className="w-full">
  //   <CreateListingPage listings={listing}/>
  //   </div>
  // }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md p-6 bg-card rounded-xl shadow-xl">
        <div className="flex flex-col space-y-4">
          {title ? (
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                <Trash2 />
              </div>
              <h2 className="text-lg font-bold text-foreground">{title}</h2>
            </div>
          ) : null}
          {children ?? description ? (
            <p className="text-sm text-muted-foreground">{children ?? description}</p>
          ) : null}
          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              onClick={onClose}
              className="text-muted-foreground hover:bg-muted"
            >
              Cancel
            </Button>
            <Button
              variant={confirmVariant === "danger" ? "destructive" : confirmVariant}
              onClick={() => { onConfirm(); onClose(); }}
            >
              {confirmLabel}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}