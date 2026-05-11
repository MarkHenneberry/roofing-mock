import { MapPin, ArrowRight } from "lucide-react";

const projects = [
  {
    location: "Dartmouth",
    type: "Shingle Replacement",
    scope: "Full tear-off and re-roof on a 1,900 sq ft split-entry home.",
    material: "IKO Cambridge Architectural Shingles",
    colorHex: "#2A3F50",
    colorHex2: "#3D5A6E",
    year: "2024",
  },
  {
    location: "Cole Harbour",
    type: "Storm Damage Repair",
    scope: "Shingle blow-off and flashing repair after Hurricane Lee remnants.",
    material: "GAF Timberline HDZ (matched to existing)",
    colorHex: "#3A2E28",
    colorHex2: "#5A4A40",
    year: "2023",
  },
  {
    location: "Halifax",
    type: "Flat Roof Upgrade",
    scope: "Replacement of failed built-up roof on 3-storey rowhouse addition.",
    material: "TPO Single-Ply Membrane",
    colorHex: "#1E3020",
    colorHex2: "#2D4432",
    year: "2024",
  },
  {
    location: "Bedford",
    type: "Metal Roof Install",
    scope: "Standing seam metal roof on new construction executive home.",
    material: "Classic Metal Roofing — Charcoal Grey",
    colorHex: "#252525",
    colorHex2: "#3D3D3D",
    year: "2024",
  },
  {
    location: "Sackville",
    type: "Emergency Leak Repair",
    scope: "After-hours emergency tarp and permanent valley repair.",
    material: "IKO Nordic — Ice & Water Shield",
    colorHex: "#2A2030",
    colorHex2: "#3D3048",
    year: "2023",
  },
  {
    location: "Eastern Passage",
    type: "Gutter & Roofline Repair",
    scope: "Full gutter replacement and fascia board repair on older bungalow.",
    material: "Seamless aluminum gutters — Musket Brown",
    colorHex: "#2E2010",
    colorHex2: "#48321A",
    year: "2024",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-[#f4f2ec] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[#cc7733] text-sm font-bold tracking-widest uppercase mb-3">
              Recent Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0c1922] tracking-tight">
              Recent Roofing Projects
            </h2>
            <p className="text-gray-500 mt-3 text-lg max-w-xl">
              A sample of recent residential work across the HRM.
            </p>
          </div>
          <a
            href="#contact"
            className="flex-shrink-0 inline-flex items-center gap-2 text-[#cc7733] font-bold text-sm hover:text-[#d4853a] transition-colors"
          >
            Get a Quote for Your Project <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => (
            <div
              key={`${project.location}-${project.type}`}
              className="bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300 group"
            >
              {/* Photo placeholder */}
              <div
                className="h-44 relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${project.colorHex} 0%, ${project.colorHex2} 100%)`,
                }}
              >
                {/* Shingle pattern overlay */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `repeating-linear-gradient(
                      180deg,
                      transparent 0px,
                      transparent 14px,
                      rgba(255,255,255,0.3) 14px,
                      rgba(255,255,255,0.3) 16px
                    ),
                    repeating-linear-gradient(
                      90deg,
                      transparent 0px,
                      transparent 24px,
                      rgba(0,0,0,0.2) 24px,
                      rgba(0,0,0,0.2) 25px
                    )`,
                  }}
                />
                {/* Before/After tag */}
                <div className="absolute top-3 left-3">
                  <span className="bg-black/40 backdrop-blur-sm text-white/80 text-xs font-semibold px-2.5 py-1 rounded">
                    {project.year}
                  </span>
                </div>
                {/* Location badge */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm rounded px-2.5 py-1">
                  <MapPin className="w-3 h-3 text-[#cc7733]" />
                  <span className="text-white text-xs font-semibold">{project.location}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-bold text-[#0c1922] text-base">{project.type}</h3>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-3">{project.scope}</p>
                <div className="flex items-center gap-1.5 pt-3 border-t border-gray-100">
                  <span className="text-xs text-gray-400 font-medium">Material:</span>
                  <span className="text-xs text-gray-600">{project.material}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
