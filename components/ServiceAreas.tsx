import { MapPin, ArrowRight } from "lucide-react";

const areas = [
  { name: "Halifax", note: "Peninsula, North End, South End" },
  { name: "Dartmouth", note: "Including Woodlawn, Russell Lake" },
  { name: "Cole Harbour", note: "Including Westphal, Portland Hills" },
  { name: "Bedford", note: "Bedford South, Fall River corridor" },
  { name: "Sackville", note: "Lower & Upper Sackville" },
  { name: "Eastern Passage", note: "Including Shearwater, Cow Bay" },
  { name: "Fall River", note: "Including Waverley, Wellington" },
  { name: "Lawrencetown", note: "& Porters Lake area" },
];

export default function ServiceAreas() {
  return (
    <section id="areas" className="bg-[#f4f2ec] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Heading */}
          <div>
            <p className="text-[#cc7733] text-sm font-bold tracking-widest uppercase mb-3">
              Where We Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0c1922] tracking-tight mb-5">
              Proudly Serving Greater Halifax
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-6">
              We&apos;re a local Halifax-based roofing crew — not a national company
              dispatching from out of province. Our team knows the HRM, knows the
              weather, and knows what roofs in this region need to handle.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              Not sure if we cover your area? Give us a call. We regularly work throughout
              HRM and can often accommodate nearby communities as well.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#0c1922] hover:bg-[#152b40] text-white font-bold px-7 py-4 rounded transition-colors"
            >
              Check If We Cover Your Area
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Right: Area cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {areas.map(({ name, note }) => (
              <div
                key={name}
                className="group bg-white rounded-xl border border-gray-100 p-4 hover:border-[#cc7733]/30 hover:shadow-md transition-all duration-200 flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-[#0c1922] group-hover:bg-[#cc7733] flex items-center justify-center flex-shrink-0 transition-colors duration-200">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="font-bold text-[#0c1922] text-sm">{name}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
