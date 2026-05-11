import { CheckCircle, Phone } from "lucide-react";

const repairPoints = [
  "Damage is localized to one area",
  "Roof is 10 years old or newer",
  "Leak is isolated and recent",
  "Shingles are mostly intact",
  "No signs of structural sagging",
];

const replacePoints = [
  "Roof is 15–25+ years old",
  "Widespread shingle loss or curling",
  "Recurring leaks in multiple areas",
  "Visible sagging, rot, or deck damage",
  "Repair costs approaching replacement value",
];

export default function RepairOrReplace() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[#cc7733] text-sm font-bold tracking-widest uppercase mb-3">
            Honest Guidance
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0c1922] tracking-tight mb-4">
            Repair or Replace? We&apos;ll Help You Make The Right Call.
          </h2>
          <p className="text-gray-500 text-lg">
            We give you a straight answer based on what we see — not what makes us the
            most money.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Repair Card */}
          <div className="bg-[#f4f2ec] rounded-2xl p-8 border border-gray-100">
            <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 rounded-full px-4 py-1.5 text-sm font-bold mb-6">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              Repair May Be Right If...
            </div>
            <ul className="space-y-3">
              {repairPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-xs text-gray-400">
                Targeted repairs can extend roof life by 5–10 years when conditions are
                right. We&apos;ll tell you honestly if this is the better path.
              </p>
            </div>
          </div>

          {/* Replace Card */}
          <div className="bg-[#0c1922] rounded-2xl p-8 border border-[#152b40]">
            <div className="inline-flex items-center gap-2 bg-[#cc7733]/15 border border-[#cc7733]/30 text-[#e09a55] rounded-full px-4 py-1.5 text-sm font-bold mb-6">
              <div className="w-2 h-2 rounded-full bg-[#cc7733]" />
              Replacement May Be Right If...
            </div>
            <ul className="space-y-3">
              {replacePoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#cc7733] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300 text-sm leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-6 border-t border-white/10">
              <p className="text-xs text-gray-500">
                A full replacement protects you for 20–40 years and improves curb appeal,
                resale value, and energy efficiency. We provide written estimates upfront.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <p className="text-gray-500 mb-4 text-sm">
            Not sure which way to go? A free inspection gives you the answer.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-[#0c1922] hover:bg-[#152b40] text-white font-bold px-8 py-4 rounded transition-colors"
          >
            <Phone className="w-4 h-4" />
            Book a Free Inspection
          </a>
        </div>
      </div>
    </section>
  );
}
