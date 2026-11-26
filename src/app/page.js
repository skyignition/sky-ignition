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
        <CTA />
        <FAQ />
        <PartnerCallCTA />
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
