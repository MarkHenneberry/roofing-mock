import {
  FileText,
  Package,
  Hammer,
  Sparkles,
  ClipboardCheck,
  Camera,
} from "lucide-react";

const guarantees = [
  {
    icon: FileText,
    title: "Written Estimates",
    description:
      "Every job starts with a detailed written estimate — scope, materials, and price — before any work begins.",
  },
  {
    icon: Package,
    title: "Material Warranties",
    description:
      "We use manufacturer-certified materials with documented warranties. IKO, GAF, and other leading brands.",
  },
  {
    icon: Hammer,
    title: "Workmanship Guarantee",
    description:
      "Our installation work is backed by a workmanship warranty. If it fails due to how it was installed, we fix it.",
  },
  {
    icon: Sparkles,
    title: "Clean Job Sites",
    description:
      "Daily cleanup and magnetic sweep for nails. We treat your property as carefully as we treat the work itself.",
  },
  {
    icon: ClipboardCheck,
    title: "Final Inspection",
    description:
      "Every job is signed off with a walkthrough inspection before we call it complete.",
  },
  {
    icon: Camera,
    title: "Photo Documentation",
    description:
      "We document before, during, and after — giving you a clear record of the work done on your home.",
  },
];

export default function Warranty() {
  return (
    <section id="warranty" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Heading + copy */}
          <div>
            <p className="text-[#cc7733] text-sm font-bold tracking-widest uppercase mb-3">
              Our Standards
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0c1922] tracking-tight mb-5">
              Backed By Clear Workmanship Standards
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-6">
              A good roof doesn&apos;t just come from good materials — it comes from how
              it&apos;s installed. We hold our team to standards that protect your
              investment long after we&apos;ve left the job site.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              Before any work begins, you receive a written scope and price. When
              it&apos;s done, you get a full inspection report with photos. Everything in
              between is handled by our licensed crew — not subcontracted out.
            </p>
            <div className="bg-[#f4f2ec] rounded-xl p-6 border border-gray-100">
              <p className="text-[#0c1922] font-semibold text-sm mb-1">
                Wondering about our warranty terms?
              </p>
              <p className="text-gray-500 text-sm mb-4">
                We&apos;re happy to walk through the details on your specific project.
                No pressure, no sales tactics.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-[#0c1922] hover:bg-[#152b40] text-white font-bold text-sm px-5 py-3 rounded transition-colors"
              >
                Ask About Warranty Coverage
              </a>
            </div>
          </div>

          {/* Right: Guarantee grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {guarantees.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="bg-[#f4f2ec] rounded-xl p-5 border border-gray-100"
              >
                <div className="w-10 h-10 rounded-lg bg-[#cc7733]/15 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-[#cc7733]" />
                </div>
                <h3 className="font-bold text-[#0c1922] text-sm mb-1.5">{title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
