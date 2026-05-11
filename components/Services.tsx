import {
  Home,
  Wrench,
  Zap,
  Layers,
  Box,
  Square,
  Droplets,
  ClipboardList,
} from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Roof Replacement",
    description:
      "Full tear-off and replacement of aging or damaged roofs. We assess, advise, and execute — done right the first time.",
  },
  {
    icon: Wrench,
    title: "Roof Repair",
    description:
      "Targeted repairs for damaged or deteriorating sections. We fix what needs fixing — no upselling unnecessary work.",
  },
  {
    icon: Zap,
    title: "Emergency Leak Repair",
    description:
      "Active leak causing damage? We respond fast with temporary tarping and permanent repair options to stop the water.",
  },
  {
    icon: Layers,
    title: "Asphalt Shingles",
    description:
      "The most common roofing material in Nova Scotia. We install all grades — 3-tab, architectural, and impact-resistant.",
  },
  {
    icon: Box,
    title: "Metal Roofing",
    description:
      "Long-lasting standing seam and metal panel systems. Ideal for homes that need decades of low-maintenance protection.",
  },
  {
    icon: Square,
    title: "Flat Roofing",
    description:
      "TPO, modified bitumen, and EPDM flat roof installs for garages, additions, and commercial buildings.",
  },
  {
    icon: Droplets,
    title: "Siding & Gutters",
    description:
      "Complete exterior protection beyond the roof. Gutter installation, cleaning, guards, and vinyl or fibre cement siding.",
  },
  {
    icon: ClipboardList,
    title: "Roof Inspections",
    description:
      "Detailed condition reports for home buyers, sellers, or annual maintenance. Photos included, no obligation.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#f4f2ec] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="max-w-2xl mb-12">
          <p className="text-[#cc7733] text-sm font-bold tracking-widest uppercase mb-3">
            What We Do
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0c1922] tracking-tight mb-4">
            Roofing & Exterior Services for Halifax Homes
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            From minor repairs to full replacements — one local team covering everything
            your roof and exterior need.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group bg-white rounded-xl border border-gray-100 p-6 hover:shadow-lg hover:border-[#cc7733]/20 transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="w-11 h-11 rounded-lg bg-[#0c1922] group-hover:bg-[#cc7733] flex items-center justify-center mb-4 transition-colors duration-300">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-bold text-[#0c1922] text-base mb-2">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">{description}</p>
              <a
                href="#contact"
                className="text-[#cc7733] hover:text-[#d4853a] text-sm font-semibold inline-flex items-center gap-1 transition-colors"
              >
                Learn More
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
