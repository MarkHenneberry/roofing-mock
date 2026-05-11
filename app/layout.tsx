import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Harbourline Roofing | Halifax Roofing & Exterior Contractors",
  description:
    "Professional roofing, repairs, and exterior protection for Halifax homes. Serving Halifax, Dartmouth, Cole Harbour, Bedford, and surrounding areas. Licensed & insured. Free inspections.",
  keywords:
    "roofing Halifax, roof repair Halifax, roof replacement Nova Scotia, storm damage roof repair, emergency roof repair Halifax",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
