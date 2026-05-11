import { DollarSign, CalendarCheck, FileText, MessageCircle } from "lucide-react";

const points = [
  {
    icon: DollarSign,
    title: "Flexible Payment Options",
    description:
      "We work with homeowners to structure payments that fit their timeline. Ask us about available options.",
  },
  {
    icon: CalendarCheck,
    title: "Plan Larger Repairs Ahead",
    description:
      "Need time to prepare for a bigger job? We can schedule and plan replacements with your timeline in mind.",
  },
  {
    icon: FileText,
    title: "Detailed Written Estimates",
    description:
      "Know exactly what you're spending before committing. Full breakdowns of materials, labour, and scope.",
  },
  {
    icon: MessageCircle,
    title: "No-Pressure Process",
    description:
      "No hard sells. We give you the information you need to make the decision that's right for your home.",
  },
];

export default function Financing() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-[#f4f2ec] rounded-2xl overflow-hidden border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left: Heading */}
            <div className="p-10 lg:p-14">
              <p className="text-[#cc7733] text-sm font-bold tracking-widest uppercase mb-3">
                Financing & Payment
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0c1922] tracking-tight mb-5">
                Roofing Projects Without The Upfront Stress
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-6">
                Roof replacements are a significant investment. We understand that, and
                we&apos;re here to help you plan it in a way that makes sense for your
                situation.
              </p>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">
                Financing options and payment arrangements are discussed on a per-project
                basis. Ask us what&apos;s available when you request your estimate. Rates
                and terms vary — your Harbourline rep will walk you through the details
                clearly.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-[#cc7733] hover:bg-[#d4853a] text-white font-bold px-7 py-4 rounded transition-all hover:scale-[1.02]"
              >
                Ask About Financing
              </a>
            </div>

            {/* Right: Points */}
            <div className="bg-white p-10 lg:p-14 grid grid-cols-1 sm:grid-cols-2 gap-6 content-start">
              {points.map(({ icon: Icon, title, description }) => (
                <div key={title}>
                  <div className="w-10 h-10 rounded-lg bg-[#0c1922] flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-[#cc7733]" />
                  </div>
                  <h3 className="font-bold text-[#0c1922] text-sm mb-1.5">{title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
