import { Phone, AlertTriangle } from "lucide-react";

export default function EmergencyStrip() {
  return (
    <div className="bg-[#1a1a1a] border-y border-[#cc7733]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-center">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-4 h-4 text-[#cc7733] flex-shrink-0" />
            <p className="text-white/90 text-sm font-medium">
              <span className="font-bold text-white">Leaking roof or storm damage?</span>{" "}
              Emergency roof repair available 24&frasl;7.
            </p>
          </div>
          <a
            href="tel:+19025550182"
            className="flex items-center gap-2 bg-[#cc7733] hover:bg-[#d4853a] text-white font-bold text-sm px-5 py-2 rounded transition-colors whitespace-nowrap flex-shrink-0"
          >
            <Phone className="w-3.5 h-3.5" />
            Call Emergency Line
          </a>
        </div>
      </div>
    </div>
  );
}
