import { Star, Shield, BadgeCheck, Search, MapPin } from "lucide-react";

const metrics = [
  {
    icon: Star,
    value: "4.9",
    label: "Google Rating",
    sublabel: "150+ reviews",
  },
  {
    icon: Shield,
    value: "Fully",
    label: "Insured",
    sublabel: "WCB & liability",
  },
  {
    icon: BadgeCheck,
    value: "Warranty-",
    label: "Backed Roofs",
    sublabel: "Materials + labour",
  },
  {
    icon: Search,
    value: "Free",
    label: "Inspections",
    sublabel: "No obligation",
  },
  {
    icon: MapPin,
    value: "Serving",
    label: "HRM",
    sublabel: "Halifax & surrounding",
  },
];

export default function TrustBar() {
  return (
    <section className="bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {metrics.map(({ icon: Icon, value, label, sublabel }) => (
            <div
              key={label}
              className="flex items-center gap-3 py-2"
            >
              <div className="w-10 h-10 rounded-lg bg-[#cc7733]/10 flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-[#cc7733]" />
              </div>
              <div>
                <div className="text-[#0c1922] font-bold text-sm leading-tight">
                  {value} {label}
                </div>
                <div className="text-gray-500 text-xs mt-0.5">{sublabel}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
