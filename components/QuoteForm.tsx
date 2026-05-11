"use client";

import { useState } from "react";
import { Send, Upload, AlertCircle } from "lucide-react";

export default function QuoteForm() {
  const [emergency, setEmergency] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <section id="contact" className="bg-[#f4f2ec] py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="bg-white rounded-2xl border border-gray-100 p-12">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
              <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-[#0c1922] mb-3">Request Received</h2>
            <p className="text-gray-500 mb-6">
              Thanks — we&apos;ll be in touch within one business day to confirm your
              inspection. For emergencies, call us directly at{" "}
              <a href="tel:+19025550182" className="text-[#cc7733] font-semibold">
                (902) 555-0182
              </a>
              .
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="text-[#cc7733] font-semibold text-sm hover:text-[#d4853a] transition-colors"
            >
              Submit another request
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="bg-[#f4f2ec] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-start">
          {/* Left: Heading */}
          <div className="lg:col-span-2">
            <p className="text-[#cc7733] text-sm font-bold tracking-widest uppercase mb-3">
              Get Started
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0c1922] tracking-tight mb-5">
              Request Your Free Roof Inspection
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-6">
              Fill in the form and we&apos;ll follow up within one business day to
              schedule your inspection. No obligation, no pressure.
            </p>

            {/* Contact info */}
            <div className="space-y-4 mt-8">
              <div className="bg-white rounded-xl border border-gray-100 p-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#cc7733]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-[#cc7733]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium mb-0.5">Phone / Emergency Line</p>
                  <a href="tel:+19025550182" className="text-[#0c1922] font-bold text-sm hover:text-[#cc7733] transition-colors">
                    (902) 555-0182
                  </a>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 p-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#cc7733]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-[#cc7733]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium mb-0.5">Email</p>
                  <a href="mailto:info@harbourlineroofing.ca" className="text-[#0c1922] font-bold text-sm hover:text-[#cc7733] transition-colors">
                    info@harbourlineroofing.ca
                  </a>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 p-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#cc7733]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-[#cc7733]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium mb-0.5">Business Hours</p>
                  <p className="text-[#0c1922] font-bold text-sm">Mon–Fri 7am–6pm</p>
                  <p className="text-gray-400 text-xs">Emergency line available 24/7</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-gray-100 p-7 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Emergency toggle */}
                <div
                  className={`rounded-xl border p-4 flex items-start gap-3 cursor-pointer transition-colors ${
                    emergency
                      ? "bg-red-50 border-red-200"
                      : "bg-[#f4f2ec] border-gray-100 hover:border-gray-200"
                  }`}
                  onClick={() => setEmergency(!emergency)}
                >
                  <div
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                      emergency ? "bg-red-500 border-red-500" : "border-gray-300"
                    }`}
                  >
                    {emergency && (
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-[#0c1922] flex items-center gap-2">
                      <AlertCircle className={`w-4 h-4 ${emergency ? "text-red-500" : "text-gray-400"}`} />
                      This is an emergency / active leak
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Check this if you need same-day response. We&apos;ll prioritize your request.
                    </p>
                  </div>
                </div>

                {/* Name + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                      Full Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Smith"
                      className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-[#0c1922] placeholder-gray-300 focus:outline-none focus:border-[#cc7733] focus:ring-1 focus:ring-[#cc7733]/20 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                      Phone Number <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(902) 555-0000"
                      className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-[#0c1922] placeholder-gray-300 focus:outline-none focus:border-[#cc7733] focus:ring-1 focus:ring-[#cc7733]/20 transition-colors"
                    />
                  </div>
                </div>

                {/* Email + Address */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="jane@example.com"
                      className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-[#0c1922] placeholder-gray-300 focus:outline-none focus:border-[#cc7733] focus:ring-1 focus:ring-[#cc7733]/20 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                      Property Address / Area <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dartmouth, NS"
                      className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-[#0c1922] placeholder-gray-300 focus:outline-none focus:border-[#cc7733] focus:ring-1 focus:ring-[#cc7733]/20 transition-colors"
                    />
                  </div>
                </div>

                {/* Service + Roof Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                      Service Needed <span className="text-red-400">*</span>
                    </label>
                    <select
                      required
                      className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-[#0c1922] focus:outline-none focus:border-[#cc7733] focus:ring-1 focus:ring-[#cc7733]/20 transition-colors bg-white"
                    >
                      <option value="">Select a service</option>
                      <option>Roof Replacement</option>
                      <option>Roof Repair</option>
                      <option>Leak Repair</option>
                      <option>Storm Damage</option>
                      <option>Roof Inspection</option>
                      <option>Gutters / Siding</option>
                      <option>Not Sure</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                      Roof Type
                    </label>
                    <select
                      className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-[#0c1922] focus:outline-none focus:border-[#cc7733] focus:ring-1 focus:ring-[#cc7733]/20 transition-colors bg-white"
                    >
                      <option value="">Not sure</option>
                      <option>Asphalt Shingles</option>
                      <option>Metal Roofing</option>
                      <option>Flat / Low-Slope</option>
                      <option>Cedar / Wood</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                {/* Timeline */}
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                    Timeline
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {["Emergency", "This Week", "This Month", "Planning Ahead"].map(
                      (option) => (
                        <label
                          key={option}
                          className="flex items-center justify-center gap-1.5 border border-gray-200 rounded-lg px-3 py-2.5 text-xs font-medium text-gray-600 cursor-pointer hover:border-[#cc7733]/40 hover:bg-[#cc7733]/5 transition-colors has-[:checked]:border-[#cc7733] has-[:checked]:bg-[#cc7733]/10 has-[:checked]:text-[#cc7733]"
                        >
                          <input
                            type="radio"
                            name="timeline"
                            value={option}
                            className="sr-only"
                            defaultChecked={option === "This Month"}
                          />
                          {option}
                        </label>
                      )
                    )}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                    Describe the Issue
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us what's going on — age of roof, visible damage, areas of concern, etc."
                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-[#0c1922] placeholder-gray-300 focus:outline-none focus:border-[#cc7733] focus:ring-1 focus:ring-[#cc7733]/20 transition-colors resize-none"
                  />
                </div>

                {/* Photo upload */}
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                    Upload Photos (optional)
                  </label>
                  <div className="border-2 border-dashed border-gray-200 rounded-lg px-4 py-5 text-center hover:border-[#cc7733]/30 transition-colors">
                    <Upload className="w-5 h-5 text-gray-300 mx-auto mb-1.5" />
                    <p className="text-xs text-gray-400">
                      Drag & drop photos or{" "}
                      <span className="text-[#cc7733] font-semibold cursor-pointer">browse</span>
                    </p>
                    <p className="text-xs text-gray-300 mt-1">JPG, PNG up to 10MB each</p>
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className={`w-full flex items-center justify-center gap-2 font-bold py-4 rounded-lg transition-all hover:scale-[1.01] text-white ${
                    emergency
                      ? "bg-red-600 hover:bg-red-700"
                      : "bg-[#cc7733] hover:bg-[#d4853a]"
                  }`}
                >
                  <Send className="w-4 h-4" />
                  {emergency ? "Send Emergency Request" : "Request My Roof Inspection"}
                </button>

                <p className="text-xs text-gray-400 text-center">
                  No spam, no pressure. We&apos;ll reach out to confirm timing.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
