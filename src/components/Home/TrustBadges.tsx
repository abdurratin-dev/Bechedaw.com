import { ShieldCheck, Lock, Star, Headphones } from "lucide-react";

const badges = [
  {
    icon: ShieldCheck,
    title: "Verified Sellers",
    desc: "Buy with Confidence",
    color: "text-blue-600 bg-blue-50",
  },
  {
    icon: Lock,
    title: "Secure Payment",
    desc: "Stripe & SSL/Commerz",
    color: "text-green-600 bg-green-50",
  },
  {
    icon: Star,
    title: "Trusted Reviews",
    desc: "Real User Feedback",
    color: "text-yellow-600 bg-yellow-50",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "We're Here to Help",
    color: "text-purple-600 bg-purple-50",
  },
];

const TrustBadges = () => {
  return (
    <section className="border-y border-gray-100 bg-gray-50/50 py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 lg:grid-cols-4 lg:px-12">
        {badges.map((badge) => (
          <div key={badge.title} className="flex items-start gap-4">
            <div className={`rounded-full p-3 ${badge.color}`}>
              <badge.icon size={24} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">{badge.title}</h3>
              <p className="text-sm text-gray-500">{badge.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustBadges;