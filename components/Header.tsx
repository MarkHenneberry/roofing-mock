"use client";

import { useState, useEffect } from "react";
import { Phone, Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#projects" },
  { label: "Warranty", href: "#warranty" },
  { label: "Reviews", href: "#reviews" },
  { label: "Areas", href: "#areas" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0c1922] shadow-2xl shadow-black/40"
            : "bg-[#0c1922]/95 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2.5 flex-shrink-0">
              <div className="flex items-center gap-2">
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
                <div className="leading-tight">
                  <span className="text-white font-bold text-lg tracking-tight block leading-none">
                    Harbourline
                  </span>
                  <span className="text-[#cc7733] text-xs font-semibold tracking-widest uppercase block leading-none mt-0.5">
                    Roofing
                  </span>
                </div>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-gray-300 hover:text-white text-sm font-medium px-3 py-2 rounded transition-colors hover:bg-white/5"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop Right */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+19025550182"
                className="flex items-center gap-2 text-white font-semibold text-sm hover:text-[#cc7733] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#cc7733]" />
                (902) 555-0182
              </a>
              <a
                href="#contact"
                className="bg-[#cc7733] hover:bg-[#d4853a] text-white font-semibold text-sm px-5 py-2.5 rounded transition-colors whitespace-nowrap"
              >
                Request Inspection
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center gap-3">
              <a
                href="tel:+19025550182"
                className="flex items-center gap-1.5 text-white text-sm font-medium"
              >
                <Phone className="w-4 h-4 text-[#cc7733]" />
                <span className="hidden sm:block">(902) 555-0182</span>
              </a>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="text-white p-1.5 rounded hover:bg-white/10 transition-colors"
                aria-label="Toggle menu"
              >
                {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <div
          className={`lg:hidden border-t border-white/10 overflow-hidden transition-all duration-300 ${
            menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-[#0f2132] px-4 py-4">
            <nav className="flex flex-col gap-1 mb-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-gray-300 hover:text-white font-medium py-2.5 px-3 rounded hover:bg-white/5 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="flex flex-col gap-2 pt-3 border-t border-white/10">
              <a
                href="tel:+19025550182"
                className="flex items-center justify-center gap-2 bg-[#0c1922] border border-white/20 text-white font-semibold py-3 px-4 rounded text-sm"
              >
                <Phone className="w-4 h-4 text-[#cc7733]" />
                Call (902) 555-0182
              </a>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="bg-[#cc7733] hover:bg-[#d4853a] text-white font-semibold py-3 px-4 rounded text-center text-sm transition-colors"
              >
                Request Free Inspection
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-[#0c1922] border-t border-white/10 p-3">
        <div className="flex gap-2">
          <a
            href="tel:+19025550182"
            className="flex-1 flex items-center justify-center gap-2 bg-[#152b40] border border-white/20 text-white font-semibold py-3 rounded text-sm"
          >
            <Phone className="w-4 h-4 text-[#cc7733]" />
            Call Now
          </a>
          <a
            href="#contact"
            className="flex-1 bg-[#cc7733] hover:bg-[#d4853a] text-white font-semibold py-3 rounded text-center text-sm transition-colors"
          >
            Request Inspection
          </a>
        </div>
      </div>
    </>
  );
}
