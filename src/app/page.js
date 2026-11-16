import SvgSprites from "@/components/SvgSprites";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import CoreSolutions from "@/components/CoreSolutions";
import FeaturedProjects from "@/components/FeaturedProjects";
import Clients from "@/components/Clients";
import About from "@/components/About";
import Results from "@/components/Results";
import Process from "@/components/Process";
import Comparison from "@/components/Comparison";
import FreeAuditBanner from "@/components/FreeAuditBanner";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <SvgSprites />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <CoreSolutions />
        <Comparison />
        <FreeAuditBanner />
        <FeaturedProjects />
        <Clients />
        <About />
        <Results />
        <Process />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
