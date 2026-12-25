import { ArrowRight, MessagesSquare, Search, ShieldCheck } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Discover products",
    desc: "Search listings and filter by category, price, condition, and location to find items that fit you.",
  },
  {
    icon: MessagesSquare,
    title: "Connect with sellers",
    desc: "Found something you like? Place an order and the seller receives it directly in their dashboard.",
  },
  {
    icon: ShieldCheck,
    title: "Buy with confidence",
    desc: "Listings are reviewed before going live, and buyers can leave reviews after their purchase.",
  },
];

const HowItWorks = () => {
  return (
    <section aria-labelledby="how-heading" className="border-t border-border/70 bg-card px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <h2 id="how-heading" className="text-2xl font-bold text-foreground">
            How it works
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            From discovery to checkout — three simple steps.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="relative flex flex-col items-center text-center">
              <div className="relative">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#117A66]/10 text-[#117A66]">
                  <step.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#117A66] text-xs font-bold text-white">
                  {i + 1}
                </span>
              </div>

              {i < steps.length - 1 && (
                <ArrowRight
                  className="absolute right-[-1.5rem] top-5 hidden text-gray-200 md:block"
                  aria-hidden="true"
                />
              )}

              <h3 className="mt-4 text-base font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default HowItWorks;
