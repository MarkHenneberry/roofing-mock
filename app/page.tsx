import Header from "@/components/Header";
import Hero from "@/components/Hero";
import EmergencyStrip from "@/components/EmergencyStrip";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import RepairOrReplace from "@/components/RepairOrReplace";
import Projects from "@/components/Projects";
import BeforeAfter from "@/components/BeforeAfter";
import Warranty from "@/components/Warranty";
import StormDamage from "@/components/StormDamage";
import Financing from "@/components/Financing";
import ServiceAreas from "@/components/ServiceAreas";
import Testimonials from "@/components/Testimonials";
import QuoteForm from "@/components/QuoteForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <EmergencyStrip />
        <TrustBar />
        <Services />
        <RepairOrReplace />
        <Projects />
        <BeforeAfter />
        <Warranty />
        <StormDamage />
        <Financing />
        <ServiceAreas />
        <Testimonials />
        <QuoteForm />
      </main>
      <Footer />
    </>
  );
}
