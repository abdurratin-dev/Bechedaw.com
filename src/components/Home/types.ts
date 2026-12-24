/** Shape of a public listing as returned by GET /api/v1/listings. */
export interface Listing {
  _id: string;
  title: string;
  description: string;
  price: number;
  condition: string;
  location: string;
  images: string[];
  status: string;
  views: number;
  isFeatured: boolean;
  createdAt: string;
}

/** Shape of a public category as returned by GET /api/v1/category. */
export interface Category {
  _id: string;
  name: string;
  image?: string | null;
  isActive?: boolean;
}

/** Human readable condition label ("like-new" → "Like new"). */
export function formatCondition(condition: string): string {
  if (!condition) return "";
  return condition.charAt(0).toUpperCase() + condition.slice(1).replace(/-/g, " ");
}
