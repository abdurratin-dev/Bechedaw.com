"use client";

interface SellerCardProps {
  seller: {
    _id?: string;
    name: string;
    businessName?: string;
  };
}

export function SellerCard({ seller }: SellerCardProps) {
  return (
    <div className="flex items-center gap-4 bg-card border border-border rounded-xl shadow-sm p-4">
      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-sm font-medium text-muted-foreground">
        {seller.name?.charAt(0) || "U"}
      </div>
      <div className="flex-1">
        <h4 className="text-sm font-semibold text-foreground">{seller.name}</h4>
        {seller.businessName && (
          <p className="text-xs text-muted-foreground">{seller.businessName}</p>
        )}
      </div>
    </div>
  );
}