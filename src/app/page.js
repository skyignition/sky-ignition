import {
  SvgSprites,
  Navbar,
  Footer,
  ChatWidget,
  Hero,
  Marquee,
  CoreSolutions,
  LiveSandbox,
  PortfolioCaseStudies,
  Comparison,
  FreeAuditBanner,
  About,
  FAQ,
  PartnerCallCTA,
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
        <PortfolioCaseStudies />
        <LiveSandbox />
        <About />
        <FAQ />
        <PartnerCallCTA />
        <CTA />
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
