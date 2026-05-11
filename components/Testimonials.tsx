import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Sandra W.",
    location: "Dartmouth, NS",
    rating: 5,
    date: "October 2024",
    title: "Came out same day after the storm — couldn't ask for more",
    body: "We had three shingles blow off during the tail end of a storm and were worried about more rain coming. I called Harbourline and they had someone out within a few hours. They tarped it that day and came back to do the proper repair two days later. Everything was explained clearly and the price was fair. Highly recommend if you need emergency work done.",
    tag: "Emergency Repair",
  },
  {
    name: "David & Karen T.",
    location: "Cole Harbour, NS",
    rating: 5,
    date: "August 2024",
    title: "New roof done in one day, site was cleaner than when they arrived",
    body: "We got three quotes for our full roof replacement and Harbourline was the middle price — but the clearest about what they were actually doing. The crew arrived early, finished by 4pm, and did a full magnetic sweep for nails before leaving. The roof looks great. No complaints at all. Would use them again and have already referred our neighbour.",
    tag: "Roof Replacement",
  },
  {
    name: "Mike L.",
    location: "Halifax, NS",
    rating: 5,
    date: "June 2024",
    title: "Straight shooters — told me repair was fine instead of pushing a replacement",
    body: "Had a roofer tell me I needed a full replacement. Got a second opinion from Harbourline and they said the damage was isolated and a repair would last another 8–10 years. Saved me thousands. Really appreciated the honest assessment. They did the repair, it's held up through two big storms since, and I'll be calling them when replacement time actually comes.",
    tag: "Roof Repair",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-[#cc7733] text-[#cc7733]" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[#cc7733] text-sm font-bold tracking-widest uppercase mb-3">
              Customer Reviews
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0c1922] tracking-tight">
              What Halifax Homeowners Say
            </h2>
          </div>
          <div className="flex items-center gap-3 bg-[#f4f2ec] rounded-xl px-5 py-3 flex-shrink-0">
            <div>
              <div className="flex gap-0.5 mb-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#cc7733] text-[#cc7733]" />
                ))}
              </div>
              <p className="text-[#0c1922] font-bold text-sm">4.9 on Google</p>
            </div>
            <div className="w-px h-8 bg-gray-200" />
            <p className="text-gray-400 text-xs leading-tight">150+<br />reviews</p>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-[#f4f2ec] rounded-2xl p-6 border border-gray-100 flex flex-col"
            >
              {/* Top */}
              <div className="flex items-start justify-between gap-2 mb-4">
                <StarRating count={review.rating} />
                <span className="text-xs bg-[#cc7733]/15 text-[#cc7733] font-semibold px-2.5 py-1 rounded-full flex-shrink-0">
                  {review.tag}
                </span>
              </div>

              {/* Quote icon */}
              <Quote className="w-6 h-6 text-gray-200 mb-3" />

              {/* Title */}
              <h3 className="font-bold text-[#0c1922] text-base mb-2 leading-snug">
                {review.title}
              </h3>

              {/* Body */}
              <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-5">
                {review.body}
              </p>

              {/* Reviewer */}
              <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
                <div>
                  <p className="font-bold text-[#0c1922] text-sm">{review.name}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{review.location}</p>
                </div>
                <p className="text-gray-400 text-xs">{review.date}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Google CTA */}
        <div className="text-center mt-10">
          <p className="text-gray-400 text-sm mb-3">Read more reviews on Google</p>
          <a
            href="#"
            className="inline-flex items-center gap-2 border border-gray-200 hover:border-gray-300 bg-white text-[#0c1922] font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            See All Google Reviews
          </a>
        </div>
      </div>
    </section>
  );
}
