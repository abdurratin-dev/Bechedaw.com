import { ArrowRight, Headphones, Shirt, Armchair, BookOpen, Gamepad2 } from "lucide-react";

const categories = [
  { name: "Electronics", icon: Headphones, color: "bg-purple-100 text-purple-600" },
  { name: "Fashion", icon: Shirt, color: "bg-teal-100 text-teal-600" },
  { name: "Home & Living", icon: Armchair, color: "bg-orange-100 text-orange-600" },
  { name: "Sports", icon: Shirt, color: "bg-green-100 text-green-600" },
  { name: "Books", icon: BookOpen, color: "bg-blue-100 text-blue-600" },
  { name: "Others", icon: Gamepad2, color: "bg-gray-100 text-gray-600" },
];

const PopularCategories = () => {
  return (
    <section className="px-6 py-16 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Popular Categories</h2>
          <a href="#" className="flex items-center gap-1 text-sm font-semibold text-[#1A7A6D] hover:underline">
            See All <ArrowRight size={16} />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {categories.map((cat) => (
            <a
              key={cat.name}
              href="#"
              className="group flex flex-col items-center gap-4 rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm transition hover:border-[#1A7A6D]/30 hover:shadow-md"
            >
              <div className={`flex h-16 w-16 items-center justify-center rounded-full ${cat.color} transition-transform group-hover:scale-110`}>
                <cat.icon size={28} />
              </div>
              <span className="font-medium text-gray-700 group-hover:text-[#1A7A6D]">
                {cat.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularCategories;