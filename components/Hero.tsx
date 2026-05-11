import { Shield, Zap, BadgeCheck, Users } from "lucide-react";

const trustBadges = [
  { icon: Shield, label: "Licensed & Insured" },
  { icon: Zap, label: "Emergency Repairs" },
  { icon: BadgeCheck, label: "Warranty-Backed Work" },
  { icon: Users, label: "Local Roofing Team" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0c1922]">
      {/* Background pattern - simulates roof texture */}
      <div className="absolute inset-0">
        {/* Roof shingle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                0deg,
                transparent,
                transparent 28px,
                rgba(255,255,255,0.5) 28px,
                rgba(255,255,255,0.5) 30px
              ),
              repeating-linear-gradient(
                90deg,
                transparent,
                transparent 38px,
                rgba(255,255,255,0.5) 38px,
                rgba(255,255,255,0.5) 40px
              )
            `,
          }}
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#080f17] via-[#0c1922] to-[#152b40]" />
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#080f17] to-transparent" />
        {/* Copper accent glow */}
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-[#cc7733]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-[#244266]/30 rounded-full blur-3xl" />
      </div>

      {/* Roof silhouette illustration */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none">
        <svg
          viewBox="0 0 1440 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full opacity-[0.07]"
          preserveAspectRatio="none"
        >
          <path
            d="M0 220V140L120 80L240 140L360 60L480 140L600 40L720 140L840 70L960 140L1080 50L1200 140L1320 90L1440 140V220H0Z"
            fill="white"
          />
          <path
            d="M0 220V160L80 120L160 160L240 100L320 160L400 90L480 160L560 110L640 160L720 80L800 160L880 105L960 160L1040 85L1120 160L1200 120L1280 160L1360 130L1440 160V220H0Z"
            fill="white"
            opacity="0.5"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-20 lg:pt-32 lg:pb-28">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 bg-[#cc7733]/15 border border-[#cc7733]/30 rounded-full px-4 py-1.5 mb-6">
            <div className="w-2 h-2 rounded-full bg-[#cc7733] animate-pulse" />
            <span className="text-[#e09a55] text-sm font-semibold tracking-wide uppercase">
              Halifax&apos;s Trusted Roofing Contractors
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight mb-6">
            Protecting Halifax Homes{" "}
            <span className="text-[#cc7733]">From The Top Down</span>
          </h1>

          {/* Supporting copy */}
          <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-8 max-w-2xl">
            Roof replacements, repairs, inspections, and storm damage support for
            homeowners across{" "}
            <span className="text-white font-medium">Halifax, Dartmouth, Cole Harbour</span>,
            Bedford, and surrounding Nova Scotia communities. Work that&apos;s built to
            last&nbsp;&mdash; and backed to prove it.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-12">
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-[#cc7733] hover:bg-[#d4853a] text-white font-bold text-base px-7 py-4 rounded transition-all hover:scale-[1.02] shadow-lg shadow-[#cc7733]/25"
            >
              Request Free Roof Inspection
            </a>
            <a
              href="#projects"
              className="inline-flex items-center justify-center border border-white/30 hover:border-white/60 bg-white/5 hover:bg-white/10 text-white font-semibold text-base px-7 py-4 rounded transition-all"
            >
              View Recent Work
            </a>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {trustBadges.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-lg px-3 py-2.5"
              >
                <div className="w-8 h-8 rounded bg-[#cc7733]/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-[#cc7733]" />
                </div>
                <span className="text-white/80 text-xs font-medium leading-tight">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom location tag */}
      <div className="absolute bottom-6 right-6 hidden lg:flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2">
        <div className="w-2 h-2 rounded-full bg-green-400" />
        <span className="text-white/60 text-xs font-medium">Serving Greater Halifax Region (HRM)</span>
      </div>
    </section>
  );
}
