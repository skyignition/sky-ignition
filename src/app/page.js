import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import CoreSolutions from "@/components/CoreSolutions";
import Comparison from "@/components/Comparison";
import FreeAuditBanner from "@/components/FreeAuditBanner";
import PortfolioCaseStudies from "@/components/PortfolioCaseStudies";
import LiveSandbox from "@/components/LiveSandbox";
import CTA from "@/components/CTA";
import FAQ from "@/components/FAQ";
import PartnerCallCTA from "@/components/PartnerCallCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <CoreSolutions />
        <Comparison />
        <FreeAuditBanner />
        <PortfolioCaseStudies />
        <LiveSandbox />
        <CTA />
        <FAQ />
        <PartnerCallCTA />
      </main>
      <Footer />
    </>
  );
}
