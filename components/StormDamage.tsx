import { Wind, Droplets, AlertTriangle, Camera, Phone } from "lucide-react";

const damageTypes = [
  { icon: Wind, label: "Wind-damaged or missing shingles" },
  { icon: Droplets, label: "Active interior leaks or water staining" },
  { icon: AlertTriangle, label: "Visible holes, gaps, or exposed wood" },
  { icon: Camera, label: "Storm-related flashing separation" },
];

const responseSteps = [
  {
    step: "01",
    title: "Emergency Tarp",
    description: "We can deploy emergency tarping to stop active water intrusion while a permanent solution is planned.",
  },
  {
    step: "02",
    title: "Damage Assessment",
    description: "A full inspection with photo documentation — useful for insurance claims and repair planning.",
  },
  {
    step: "03",
    title: "Written Repair Plan",
    description: "A clear written scope and cost estimate before any work begins. No hidden charges.",
  },
  {
    step: "04",
    title: "Permanent Repair",
    description: "Proper repair or replacement using matched materials and manufacturer standards.",
  },
];

export default function StormDamage() {
  return (
    <section className="bg-[#0f2132] py-20 relative overflow-hidden">
      {/* Background detail */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#cc7733]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#244266]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top grid: heading + damage types */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-16">
          <div>
            <div className="inline-flex items-center gap-2 bg-red-900/30 border border-red-800/40 text-red-300 rounded-full px-4 py-1.5 text-sm font-bold mb-5">
              <AlertTriangle className="w-3.5 h-3.5" />
              Storm Damage Response
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-5">
              Storm Damage? Don&apos;t Wait On A Small Leak.
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              A small amount of water getting in today becomes a much larger — and more
              expensive — problem within weeks. Mold, rot, and structural damage can
              develop faster than most homeowners expect.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              We respond quickly to storm-related roofing calls across Halifax, Dartmouth,
              Cole Harbour, and surrounding areas. Emergency tarping is available to stop
              active water intrusion while we plan a permanent fix.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#cc7733] hover:bg-[#d4853a] text-white font-bold px-7 py-4 rounded transition-all hover:scale-[1.02]"
            >
              Book Storm Damage Inspection
            </a>
          </div>

          {/* Damage type list */}
          <div className="bg-[#0c1922] rounded-2xl p-7 border border-white/10">
            <p className="text-white font-bold text-base mb-5">
              Signs You Need Immediate Attention
            </p>
            <ul className="space-y-4 mb-6">
              {damageTypes.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-lg bg-[#cc7733]/15 border border-[#cc7733]/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-[#cc7733]" />
                  </div>
                  <span className="text-gray-300 text-sm">{label}</span>
                </li>
              ))}
            </ul>
            <div className="pt-5 border-t border-white/10">
              <p className="text-gray-400 text-xs mb-3">
                Not sure if the damage is serious? A free inspection gives you a clear answer.
              </p>
              <a
                href="tel:+19025550182"
                className="flex items-center gap-2 text-[#cc7733] hover:text-[#d4853a] font-bold text-sm transition-colors"
              >
                <Phone className="w-4 h-4" />
                (902) 555-0182 — Emergency Line
              </a>
            </div>
          </div>
        </div>

        {/* Response steps */}
        <div>
          <p className="text-gray-400 text-sm font-bold tracking-widest uppercase text-center mb-8">
            Our Storm Response Process
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {responseSteps.map(({ step, title, description }) => (
              <div key={step} className="bg-[#0c1922] rounded-xl p-5 border border-white/10">
                <div className="text-[#cc7733] font-bold text-2xl mb-3 opacity-60">{step}</div>
                <h3 className="text-white font-bold text-sm mb-2">{title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
