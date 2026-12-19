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
    <div className="flex items-center gap-4 bg-white border border-gray-200 rounded-xl shadow-sm p-4">
      <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium text-gray-600">
        {seller.name?.charAt(0) || "U"}
      </div>
      <div className="flex-1">
        <h4 className="text-sm font-semibold text-gray-900">{seller.name}</h4>
        {seller.businessName && (
          <p className="text-xs text-gray-600">{seller.businessName}</p>
        )}
      </div>
    </div>
  );
}