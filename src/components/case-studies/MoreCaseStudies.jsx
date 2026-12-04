import Link from "next/link";
import CTA from "@/components/shared/CTA";

const CLIENT_CASE_STUDIES = [
  {
    slug: "/case-studies/dlux-car-wash",
    kicker: "REACT WEB APP",
    title: "DLUX HAND CAR WASH",
    image: "/images/dlux-main.png",
  },
  {
    slug: "/case-studies/faizan-banks",
    kicker: "FINANCIAL LANDING PAGE & LEAD ENGINE",
    title: "FAIZAN BANKS",
    image: "/images/faizanbanks-main.png",
  },
  {
    slug: "/case-studies/guaranteed-rent",
    kicker: "WHITE-LABEL REAL ESTATE AI",
    title: "PROPERTYLEAD AI",
    image: "/images/property-lead-ai-1.png",
  },
  {
    slug: "/case-studies/job-venture",
    kicker: "RECRUITMENT & TALENT PLATFORM",
    title: "JOB VENTURE",
    image: "/images/job-venture-main.png",
  },
  {
    slug: "/case-studies/revenue-room",
    kicker: "B2B GROWTH & PIPELINE ARCHITECTURE",
    title: "REVENUE ROOM",
    image: "/images/revenue1.png",
  },
  {
    slug: "/case-studies/mind-care-counselling",
    kicker: "HEALTHCARE & BOOKING PLATFORM",
    title: "MINDCARE COUNSELLING",
    image: "/images/mindcare-main.png",
  },
  {
    slug: "/case-studies/surface-one-auto-care",
    kicker: "AUTOMOTIVE DETAILING FUNNEL",
    title: "SURFACE ONE AUTO CARE",
    image: "/images/surface-main.png",
  },
];

const CONCEPT_INTERFACES = [
  {
    slug: "/case-studies/olympus",
    kicker: "GYM & FITNESS",
    title: "Olympus Gym",
    image: "/images/olympus-main.png",
  },
  {
    slug: "/case-studies/furniro",
    kicker: "FURNITURE E-COMMERCE",
    title: "Furniro Furniture",
    image: "/images/furniro-main.png",
  },
  {
    slug: "/case-studies/luxe",
    kicker: "INTERIOR DESIGN PORTFOLIO",
    title: "Luxe Studio",
    image: "/images/luxe-main.png",
  },
  {
    slug: "/case-studies/chronos",
    kicker: "LUXURY TIMEPIECE INVENTORY",
    title: "Chronos Timepieces",
    image: "/images/chronos-main.png",
  },
];

export default function MoreCaseStudies({ currentSlug = "" }) {
  const otherClients = CLIENT_CASE_STUDIES.filter((c) => c.slug !== currentSlug).slice(0, 2);
  const concepts = CONCEPT_INTERFACES.filter((c) => c.slug !== currentSlug).slice(0, 3);

  return (
    <section className="mcs-section">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .mcs-section {
              background: #000000;
              color: #ffffff;
              font-family: var(--font-main), 'Satoshi', sans-serif;
              padding: 72px 0 88px;
              border-top: 1px solid rgba(255, 255, 255, 0.08);
            }
            .mcs-container {
              max-width: 1220px;
              margin: 0 auto;
              padding: 0 24px;
            }
            .mcs-head {
              display: flex;
              align-items: flex-end;
              justify-content: space-between;
              gap: 24px;
              margin-bottom: 32px;
              flex-wrap: wrap;
            }
            .mcs-kicker {
              display: block;
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              font-size: 11px;
              font-weight: 600;
              letter-spacing: 0.1em;
              text-transform: uppercase;
              color: #818cf8;
              margin-bottom: 8px;
            }
            .mcs-title {
              font-size: clamp(24px, 3vw, 36px);
              font-weight: 800;
              letter-spacing: -0.025em;
              text-transform: uppercase;
              color: #ffffff;
              margin: 0;
              line-height: 1.1;
            }
            .mcs-archive-link {
              display: inline-flex;
              align-items: center;
              gap: 6px;
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              font-size: 11.5px;
              font-weight: 600;
              letter-spacing: 0.08em;
              text-transform: uppercase;
              color: rgba(255, 255, 255, 0.65);
              text-decoration: none;
              transition: color 0.18s ease;
            }
            .mcs-archive-link:hover {
              color: #ffffff;
            }
            .mcs-concept-sub {
              font-size: 13.5px;
              line-height: 1.55;
              color: rgba(255, 255, 255, 0.55);
              max-width: 390px;
              margin: 0;
            }

            /* Top Row: Other Case Studies */
            .mcs-grid-2 {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 24px;
              max-width: 820px;
            }
            .mcs-grid-3 {
              display: grid;
              grid-template-columns: repeat(3, 1fr);
              gap: 24px;
            }
            .mcs-client-card {
              display: flex;
              flex-direction: column;
              gap: 14px;
              text-decoration: none;
              color: inherit;
            }
            .mcs-thumb-wrap {
              width: 100%;
              aspect-ratio: 16 / 10;
              border-radius: 14px;
              overflow: hidden;
              background: #0d0e12;
              border: 1px solid rgba(255, 255, 255, 0.09);
              transition: border-color 0.22s ease, transform 0.22s ease;
            }
            .mcs-client-card:hover .mcs-thumb-wrap,
            .mcs-concept-card:hover .mcs-thumb-wrap {
              border-color: rgba(255, 255, 255, 0.24);
              transform: translateY(-3px);
            }
            .mcs-thumb {
              width: 100%;
              height: 100%;
              object-fit: cover;
              object-position: top center;
              display: block;
              transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
            }
            .mcs-client-card:hover .mcs-thumb,
            .mcs-concept-card:hover .mcs-thumb {
              transform: scale(1.04);
            }
            .mcs-client-foot {
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 12px;
            }
            .mcs-card-kicker {
              display: block;
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              font-size: 10px;
              font-weight: 600;
              letter-spacing: 0.08em;
              text-transform: uppercase;
              color: rgba(255, 255, 255, 0.65);
              margin-bottom: 4px;
            }
            .mcs-card-title {
              font-size: 17px;
              font-weight: 700;
              letter-spacing: -0.015em;
              text-transform: uppercase;
              color: #ffffff;
              margin: 0;
            }
            .mcs-arrow-circle {
              width: 32px;
              height: 32px;
              border-radius: 50%;
              border: 1px solid rgba(255, 255, 255, 0.14);
              background: rgba(255, 255, 255, 0.03);
              color: rgba(255, 255, 255, 0.78);
              display: inline-flex;
              align-items: center;
              justify-content: center;
              font-size: 13px;
              flex-shrink: 0;
              transition: all 0.2s ease;
            }
            .mcs-client-card:hover .mcs-arrow-circle {
              background: #ffffff;
              border-color: #ffffff;
              color: #000000;
            }

            .mcs-divider {
              height: 1px;
              background: rgba(255, 255, 255, 0.09);
              margin: 56px 0;
            }

            /* Bottom Row: Concept & Demo Interfaces */
            .mcs-concept-card {
              display: flex;
              flex-direction: column;
              text-decoration: none;
              color: inherit;
              background: #0a0b0f;
              border: 1px solid rgba(255, 255, 255, 0.09);
              border-radius: 14px;
              overflow: hidden;
              transition: border-color 0.22s ease, transform 0.22s ease;
            }
            .mcs-concept-card:hover {
              border-color: rgba(255, 255, 255, 0.22);
              transform: translateY(-3px);
            }
            .mcs-concept-img-wrap {
              width: 100%;
              aspect-ratio: 16 / 10;
              overflow: hidden;
              background: #0d0e12;
            }
            .mcs-concept-body {
              padding: 16px 18px 18px;
              border-top: 1px solid rgba(255, 255, 255, 0.06);
            }
            .mcs-concept-kicker {
              display: block;
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              font-size: 10px;
              font-weight: 600;
              letter-spacing: 0.08em;
              text-transform: uppercase;
              color: #818cf8;
              margin-bottom: 5px;
            }
            .mcs-concept-title {
              font-size: 15.5px;
              font-weight: 600;
              color: #ffffff;
              margin: 0;
            }

            @media (max-width: 900px) {
              .mcs-grid-3 {
                grid-template-columns: repeat(2, 1fr);
              }
            }
            @media (max-width: 600px) {
              .mcs-section {
                padding: 52px 0 64px;
              }
              .mcs-grid-2,
              .mcs-grid-3 {
                grid-template-columns: 1fr;
              }
            }
          `,
        }}
      />

      <div className="mcs-container">
        {/* Top Row: Other Case Studies */}
        <div className="mcs-head">
          <div>
            <span className="mcs-kicker">EXPLORE MORE WORK</span>
            <h2 className="mcs-title">OTHER CASE STUDIES</h2>
          </div>
          <Link href="/case-studies" className="mcs-archive-link">
            <span>VIEW ARCHIVE</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="mcs-grid-2">
          {otherClients.map((study) => (
            <Link key={study.slug} href={study.slug} className="mcs-client-card">
              <div className="mcs-thumb-wrap">
                <img
                  src={study.image}
                  alt=""
                  className="mcs-thumb"
                  width={640}
                  height={400}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="mcs-client-foot">
                <div>
                  <span className="mcs-card-kicker">{study.kicker}</span>
                  <h3 className="mcs-card-title">{study.title}</h3>
                </div>
                <span className="mcs-arrow-circle" aria-hidden="true">
                  ↗
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mcs-divider" />

        {/* Bottom Row: Concept & Demo Interfaces */}
        <div className="mcs-head">
          <div>
            <span className="mcs-kicker">UI ARCHITECTURE</span>
            <h2 className="mcs-title">CONCEPT &amp; DEMO INTERFACES</h2>
          </div>
          <p className="mcs-concept-sub">
            A curated selection of premium front-end interfaces, dynamic web apps, and conceptual dashboard architectures built for demonstration purposes.
          </p>
        </div>

        <div className="mcs-grid-3">
          {concepts.map((item) => (
            <Link key={item.slug} href={item.slug} className="mcs-concept-card">
              <div className="mcs-concept-img-wrap">
                <img
                  src={item.image}
                  alt=""
                  className="mcs-thumb"
                  width={480}
                  height={300}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="mcs-concept-body">
                <span className="mcs-concept-kicker">{item.kicker}</span>
                <h3 className="mcs-concept-title">{item.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div style={{ marginTop: "48px" }}>
        <CTA />
      </div>
    </section>
  );
}
