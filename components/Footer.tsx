import { Phone, Mail, MapPin, Clock, AlertTriangle } from "lucide-react";

const serviceLinks = [
  "Roof Replacement",
  "Roof Repair",
  "Emergency Leak Repair",
  "Asphalt Shingles",
  "Metal Roofing",
  "Flat Roofing",
  "Siding & Gutters",
  "Roof Inspections",
];

const areaLinks = [
  "Halifax",
  "Dartmouth",
  "Cole Harbour",
  "Bedford",
  "Sackville",
  "Eastern Passage",
  "Fall River",
  "Lawrencetown",
];

export default function Footer() {
  return (
    <footer className="bg-[#080f17] text-gray-400">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded bg-[#cc7733] flex items-center justify-center flex-shrink-0">
                <svg
                  width="18"
                  height="16"
                  viewBox="0 0 18 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 8L9 1L17 8V15H12V10H6V15H1V8Z"
                    fill="white"
                    stroke="white"
                    strokeWidth="0.5"
                  />
                </svg>
              </div>
              <div>
                <span className="text-white font-bold text-base block leading-none">
                  Harbourline
                </span>
                <span className="text-[#cc7733] text-xs font-semibold tracking-widest uppercase block leading-none mt-0.5">
                  Roofing
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Professional roofing, repairs, and exterior protection for Halifax homes.
              Licensed, insured, and backed by clear workmanship standards.
            </p>
            <div className="space-y-3">
              <a
                href="tel:+19025550182"
                className="flex items-center gap-2.5 text-sm hover:text-white transition-colors group"
              >
                <Phone className="w-4 h-4 text-[#cc7733] flex-shrink-0" />
                (902) 555-0182
              </a>
              <a
                href="mailto:info@harbourlineroofing.ca"
                className="flex items-center gap-2.5 text-sm hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#cc7733] flex-shrink-0" />
                info@harbourlineroofing.ca
              </a>
              <div className="flex items-start gap-2.5 text-sm">
                <MapPin className="w-4 h-4 text-[#cc7733] flex-shrink-0 mt-0.5" />
                Halifax, Nova Scotia
              </div>
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h3 className="text-white font-bold text-sm mb-5 uppercase tracking-wider">
              Services
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-sm hover:text-white transition-colors"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Areas */}
          <div>
            <h3 className="text-white font-bold text-sm mb-5 uppercase tracking-wider">
              Service Areas
            </h3>
            <ul className="space-y-2.5">
              {areaLinks.map((a) => (
                <li key={a}>
                  <a
                    href="#areas"
                    className="text-sm hover:text-white transition-colors"
                  >
                    {a}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Hours + Emergency */}
          <div>
            <h3 className="text-white font-bold text-sm mb-5 uppercase tracking-wider">
              Hours & Emergency
            </h3>
            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#cc7733] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white text-sm font-semibold">Mon – Fri</p>
                  <p className="text-sm">7:00 AM – 6:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#cc7733] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white text-sm font-semibold">Saturday</p>
                  <p className="text-sm">8:00 AM – 4:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-gray-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Sunday</p>
                  <p className="text-gray-600 text-sm">Closed</p>
                </div>
              </div>
            </div>
            <div className="bg-[#cc7733]/10 border border-[#cc7733]/20 rounded-xl p-4">
              <div className="flex items-start gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-[#cc7733] flex-shrink-0 mt-0.5" />
                <p className="text-[#e09a55] font-semibold text-sm">Emergency Repairs</p>
              </div>
              <p className="text-xs text-gray-500 mb-3">
                Available 24/7 for active leaks, storm damage, and emergency tarping.
              </p>
              <a
                href="tel:+19025550182"
                className="flex items-center justify-center gap-2 bg-[#cc7733] hover:bg-[#d4853a] text-white font-bold text-xs px-4 py-2.5 rounded transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                (902) 555-0182
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>
            &copy; {new Date().getFullYear()} Harbourline Roofing. All rights reserved.
          </p>
          <p className="text-gray-600">
            Licensed & Insured — Serving Greater Halifax Region (HRM)
          </p>
        </div>
      </div>
    </footer>
  );
}
