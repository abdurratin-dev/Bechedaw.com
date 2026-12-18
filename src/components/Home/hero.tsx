import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden px-6 py-12 lg:px-12 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        
        {/* Left Content */}
        <div className="space-y-8">
          <div className="inline-flex items-center rounded-full border border-green-200 bg-green-50 px-4 py-1.5 text-sm font-semibold text-[#1A7A6D]">
            Buy • Sell • Save
          </div>
          
          <h1 className="text-5xl font-bold tracking-tight text-gray-900 lg:text-6xl">
            Bechedaw.com
            <span className="mt-2 block text-3xl font-medium text-gray-600 lg:text-4xl">
              Community Buy & Sell Marketplace
            </span>
          </h1>
          
          <p className="max-w-lg text-lg text-gray-500">
            Find great deals, sell your pre-owned items, and be part of a trusted community!
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="inline-flex items-center gap-2 rounded-full bg-[#1A7A6D] px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-green-900/20 transition hover:bg-[#146B5F]">
              Browse Products <ArrowRight size={18} />
            </button>
            <button className="rounded-full border border-gray-300 bg-white px-8 py-3.5 text-base font-semibold text-gray-700 transition hover:bg-gray-50 hover:text-[#1A7A6D]">
              Become a Seller
            </button>
          </div>
        </div>

        {/* Right Visuals (Collage) */}
        <div className="relative hidden lg:block">
           {/* Abstract Background Blob */}
          <div className="absolute -right-20 -top-20 h-[500px] w-[500px] rounded-full bg-green-100/50 blur-3xl" />
          
          <div className="relative z-10 flex items-center justify-center gap-4">
             {/* Note: In a real app, replace these divs with actual <img /> tags */}
             <div className="group relative h-64 w-48 rounded-2xl bg-gradient-to-br from-purple-100 to-purple-200 p-4 shadow-xl transition-transform hover:-translate-y-2">
                <div className="flex h-full items-center justify-center text-purple-600 font-bold">Phone</div>
             </div>
             <div className="group relative h-80 w-56 -mt-12 rounded-2xl bg-[#1A7A6D] p-6 shadow-2xl transition-transform hover:-translate-y-2 flex flex-col items-center justify-center text-white">
                <div className="text-4xl mb-2">🛍️</div>
                <div className="font-bold text-center">Bechedaw<br/>Bag</div>
             </div>
             <div className="group relative h-56 w-48 rounded-2xl bg-gray-100 p-4 shadow-xl transition-transform hover:-translate-y-2">
                <div className="flex h-full items-center justify-center text-gray-600 font-bold">Camera</div>
             </div>
          </div>
          
          {/* Floating Badge */}
          <div className="absolute -right-4 top-10 rotate-12 rounded-xl bg-white p-4 shadow-lg border border-gray-100">
            <p className="font-handwriting text-lg font-bold text-gray-800">Give Pre-Loved<br/>A New Home ♡</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;