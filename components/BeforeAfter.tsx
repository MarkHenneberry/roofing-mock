import { ArrowRight, TrendingUp, Shield, Home } from "lucide-react";

const benefits = [
  {
    icon: Home,
    title: "Curb Appeal",
    description: "A new roof instantly transforms the look of your home.",
  },
  {
    icon: Shield,
    title: "Weather Protection",
    description: "Properly installed roofing keeps moisture and wind damage out.",
  },
  {
    icon: TrendingUp,
    title: "Long-Term Value",
    description: "Roof condition is one of the first things buyers and appraisers check.",
  },
];

export default function BeforeAfter() {
  return (
    <section className="bg-[#0c1922] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[#cc7733] text-sm font-bold tracking-widest uppercase mb-3">
            Transformations
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            See The Difference A Proper Roof Makes
          </h2>
          <p className="text-gray-400 text-lg">
            Better protection, better appearance, better long-term value. Here&apos;s what
            that looks like in practice.
          </p>
        </div>

        {/* Before/After visual */}
        <div className="max-w-4xl mx-auto mb-14">
          <div className="grid grid-cols-2 gap-2 sm:gap-4 rounded-2xl overflow-hidden border border-white/10">
            {/* Before */}
            <div className="relative">
              <div
                className="h-56 sm:h-72"
                style={{
                  background: "linear-gradient(145deg, #2a1a0a 0%, #4a2e14 40%, #3a2510 100%)",
                }}
              >
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage: `repeating-linear-gradient(
                      180deg,
                      transparent 0px,
                      transparent 10px,
                      rgba(0,0,0,0.4) 10px,
                      rgba(0,0,0,0.4) 12px
                    )`,
                  }}
                />
                {/* Worn shingle details */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center px-4">
                    <div className="text-white/20 text-4xl mb-2">⌂</div>
                    <p className="text-white/30 text-xs">aged / worn roof</p>
                  </div>
                </div>
                {/* Moss/damage indicators */}
                <div className="absolute top-4 left-4 right-4 flex gap-2 flex-wrap">
                  {["Missing shingles", "Moss growth", "Dark staining"].map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-red-900/50 text-red-300 px-2 py-0.5 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="bg-[#152b40] text-center py-3">
                <span className="text-red-400 font-bold text-sm uppercase tracking-wider">
                  Before
                </span>
              </div>
            </div>

            {/* After */}
            <div className="relative">
              <div
                className="h-56 sm:h-72"
                style={{
                  background: "linear-gradient(145deg, #1a2535 0%, #2a3f55 40%, #1e3248 100%)",
                }}
              >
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
                      transparent 20px,
                      rgba(255,255,255,0.1) 20px,
                      rgba(255,255,255,0.1) 21px
                    )`,
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center px-4">
                    <div className="text-white/20 text-4xl mb-2">⌂</div>
                    <p className="text-white/30 text-xs">new shingles installed</p>
                  </div>
                </div>
                <div className="absolute top-4 left-4 right-4 flex gap-2 flex-wrap">
                  {["Clean lines", "New shingles", "Sealed flashing"].map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-green-900/50 text-green-300 px-2 py-0.5 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="bg-[#cc7733] text-center py-3">
                <span className="text-white font-bold text-sm uppercase tracking-wider">
                  After
                </span>
              </div>
            </div>
          </div>

          {/* Divider arrow */}
          <div className="flex justify-center -mt-10 relative z-10 pointer-events-none mb-6">
            <div className="bg-[#cc7733] rounded-full w-10 h-10 flex items-center justify-center shadow-lg">
              <ArrowRight className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div key={title} className="text-center">
              <div className="w-12 h-12 rounded-xl bg-[#cc7733]/15 border border-[#cc7733]/20 flex items-center justify-center mx-auto mb-3">
                <Icon className="w-5 h-5 text-[#cc7733]" />
              </div>
              <h3 className="font-bold text-white text-base mb-1.5">{title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
