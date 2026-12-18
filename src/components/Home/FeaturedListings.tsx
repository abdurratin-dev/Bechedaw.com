import { Heart, ArrowRight } from "lucide-react";

interface Product {
  id: number;
  name: string;
  price: string;
  imagePlaceholder: string; // Using colors/gradients instead of external images for reliability
  badge?: { text: string; color: string };
}

const products: Product[] = [
  { 
    id: 1, 
    name: "iPhone 13", 
    price: "48,000", 
    imagePlaceholder: "from-blue-400 to-blue-600",
    badge: { text: "Like New", color: "bg-green-100 text-green-700" }
  },
  { 
    id: 2, 
    name: "MacBook Air M1", 
    price: "85,000", 
    imagePlaceholder: "from-indigo-400 to-purple-600",
    badge: { text: "Excellent", color: "bg-blue-100 text-blue-700" }
  },
  { 
    id: 3, 
    name: "Sony Headphones", 
    price: "12,500", 
    imagePlaceholder: "from-gray-700 to-black",
    badge: { text: "Good", color: "bg-yellow-100 text-yellow-700" }
  },
  { 
    id: 4, 
    name: "Gaming Controller", 
    price: "3,500", 
    imagePlaceholder: "from-emerald-400 to-teal-600",
    badge: { text: "New", color: "bg-red-100 text-red-700" }
  },
];

const FeaturedListings = () => {
  return (
    <section className="bg-gray-50 px-6 py-16 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Featured Listings</h2>
          <a href="#" className="flex items-center gap-1 text-sm font-semibold text-[#1A7A6D] hover:underline">
            See All <ArrowRight size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div key={product.id} className="group relative overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-lg">
              
              {/* Image Area */}
              <div className={`relative aspect-[4/3] w-full bg-gradient-to-br ${product.imagePlaceholder} p-6 flex items-center justify-center`}>
                 {/* Placeholder Icon inside gradient */}
                 <div className="opacity-50 text-white">
                    {product.name.includes("iPhone") && <div className="h-24 w-14 border-2 border-white rounded-xl" />}
                    {product.name.includes("Mac") && <div className="h-16 w-24 border-2 border-white rounded-md" />}
                    {product.name.includes("Sony") && <div className="h-16 w-16 rounded-full border-2 border-white" />}
                    {product.name.includes("Gaming") && <div className="h-12 w-20 border-2 border-white rounded-lg" />}
                 </div>

                 {/* Badge */}
                 {product.badge && (
                   <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold ${product.badge.color}`}>
                     {product.badge.text}
                   </span>
                 )}
                 
                 {/* Heart Button */}
                 <button className="absolute right-4 top-4 rounded-full bg-white/80 p-2 text-gray-600 backdrop-blur-sm transition hover:bg-white hover:text-red-500">
                   <Heart size={18} />
                 </button>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="mb-2 font-semibold text-gray-900 group-hover:text-[#1A7A6D]">
                  {product.name}
                </h3>
                <p className="text-lg font-bold text-[#1A7A6D]">
                  ብር {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedListings;