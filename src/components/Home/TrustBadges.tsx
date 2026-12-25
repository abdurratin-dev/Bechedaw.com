import { HeartHandshake, Search, ShieldCheck, Users } from "lucide-react";

const reasons = [
  {
    icon: Search,
    title: "Easy product discovery",
    desc: "Search and filter listings by name, price, condition, and location to find what you need fast.",
  },
  {
    icon: HeartHandshake,
    title: "Simple buying & selling",
    desc: "List an item in minutes and place an order in a few clicks — no complicated setup.",
  },
  {
    icon: Users,
    title: "Direct seller–buyer connection",
    desc: "Orders reach sellers straight through their dashboard, keeping every deal in one place.",
  },
  {
    icon: ShieldCheck,
    title: "A marketplace you can trust",
    desc: "Seller applications and listings are reviewed by our team before they go live.",
  },
];

const TrustBadges = () => {
  return (
    <section aria-labelledby="why-heading" className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 max-w-2xl">
          <h2 id="why-heading" className="text-2xl font-bold text-foreground">
            Why choose Bechedaw
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Everything about the platform is built to make marketplace buying and selling easy.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="rounded-xl border border-border/70 bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="mb-4 inline-flex rounded-full bg-[#117A66]/10 p-3 text-[#117A66]">
                <reason.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-foreground">{reason.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
