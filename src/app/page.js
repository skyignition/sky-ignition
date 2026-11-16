import {
  SvgSprites,
  Navbar,
  Footer,
  Hero,
  Marquee,
  CoreSolutions,
  Comparison,
  FreeAuditBanner,
  FeaturedProjects,
  Clients,
  About,
  Results,
  Process,
  FAQ,
  CTA,
} from "@/components";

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
