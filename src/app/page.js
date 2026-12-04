import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import CoreSolutions from "@/components/home/CoreSolutions";
import Comparison from "@/components/home/Comparison";
import FreeAuditBanner from "@/components/shared/FreeAuditBanner";
import PortfolioCaseStudies from "@/components/home/PortfolioCaseStudies";
import LiveSandbox from "@/components/home/LiveSandbox";
import CTA from "@/components/shared/CTA";
import FAQ from "@/components/home/FAQ";
import PartnerCallCTA from "@/components/shared/PartnerCallCTA";
import {
  JsonLd,
  SITE_URL,
  SITE_NAME,
  ORG_ID,
  buildPageMetadata,
  buildOrganizationNode,
  buildFoundersNodes,
  buildWebsiteNode,
  buildFaqNode,
} from "@/lib/schema";

export const metadata = buildPageMetadata({
  description:
    "White-label Next.js web engineering, AI voice and chat agents, CRM automation, and 15-point security audits built under NDA for agencies worldwide.",
  path: "/",
});

const HOME_FAQS = [
  {
    question: "Will my clients ever know you built the project?",
    answer:
      "Never. We sign a strict NDA, strip our name from all code and files, and never contact your clients unless you invite us onto a call. To your client, we are simply your in-house team.",
  },
  {
    question: "What kind of margins can our agency make?",
    answer:
      "Most partners clear 50% to 70% margins on websites, AI agents, and monthly retainers without adding developer payroll. You pay our flat partner rate and set your own client pricing.",
  },
  {
    question: "Can we start with one small project to test you out?",
    answer:
      "Yes. Most agencies start with a single landing page, an AI booking agent, or a site audit. Once you like how we work, you can hand off bigger builds or monthly retainers.",
  },
  {
    question: "How fast do you quote and start a project?",
    answer:
      "You'll get a white-label scope, timeline, and fixed quote within 24 hours of sending your brief. Once you approve it, we start building within 48 to 72 hours.",
  },
  {
    question: "Who owns the website and code when it's done?",
    answer:
      "You do (or your client, depending on your agreement). Once final payment is made, we transfer 100% of the code, accounts, and documentation straight to you with zero strings attached.",
  },
];

const HOME_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    buildOrganizationNode(),
    ...buildFoundersNodes(),
    buildWebsiteNode(),
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: SITE_NAME,
      url: SITE_URL,
      image: `${SITE_URL}/opengraph-image`,
      email: "hello@skyignitionlabs.com",
      description:
        "White-label Next.js web development, AI voice and chat intake agents, GoHighLevel CRM automation, and 15-point technical security audits for marketing agencies.",
      provider: { "@id": ORG_ID },
      areaServed: ["United States", "United Kingdom", "Australia", "Worldwide"],
      serviceType: [
        "White-Label Web Development",
        "Next.js Engineering",
        "AI Voice & Chat Automation",
        "CRM & GoHighLevel Integration",
        "Website Security & Performance Audits",
      ],
    },
    buildFaqNode(HOME_FAQS),
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={HOME_JSON_LD} />
      <Navbar />
      <main id="main-content">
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
