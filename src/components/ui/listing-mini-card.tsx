"use client";

interface ListingMiniCardProps {
  listing: {
    _id: string;
    title: string;
    images?: string[];
    condition?: string;
    price?: number;
  };
}

export function ListingMiniCard({ listing }: ListingMiniCardProps) {
  return (
    <div className="flex items-center gap-4 bg-card border border-border rounded-xl shadow-sm p-4">
      <div className="w-20 h-20 rounded-lg bg-muted overflow-hidden flex-shrink-0">
        <img
          src={listing.images?.[0] || "/placeholder.svg"}
          alt={listing.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1">
        <h4 className="text-sm font-semibold text-foreground truncate">
          {listing.title}
        </h4>
        <p className="text-xs text-muted-foreground">
          {listing.condition
            ? listing.condition.charAt(0).toUpperCase() + listing.condition.slice(1)
            : "-"}
        </p>
        <p className="text-sm font-bold text-foreground mt-1">
          ${listing.price?.toFixed(2)}
        </p>
      </div>
    </div>
  );
}