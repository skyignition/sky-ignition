import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  JsonLd,
  SITE_URL,
  ORG_ID,
  buildPageMetadata,
  buildBreadcrumbList,
} from "@/lib/schema";

const CalendlyEmbed = dynamic(() => import("@/components/book/CalendlyEmbed"), {
  loading: () => (
    <div
      style={{
        width: "100%",
        height: "700px",
        borderRadius: "16px",
        background: "#0d0d10",
        border: "1px solid rgba(255, 255, 255, 0.08)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "rgba(255, 255, 255, 0.55)",
        fontSize: "13px",
      }}
    >
      Loading booking calendar…
    </div>
  ),
});

export const metadata = buildPageMetadata({
  title: "Book a Partner Scoping Call",
  description:
    "Schedule a 30-minute Google Meet scoping call with Faizan and Talha to walk through live builds, review partner rates, and plan your next agency project.",
  path: "/book",
});

const BOOK_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${SITE_URL}/book#webpage`,
      url: `${SITE_URL}/book`,
      name: "Book a Partner Scoping Call | Sky Ignition Labs",
      description:
        "Schedule a 30-minute Google Meet partner intro call with Faizan & Talha via Calendly.",
      mainEntity: { "@id": ORG_ID },
    },
    buildBreadcrumbList([
      { name: "Home", path: "/" },
      { name: "Book a Call", path: "/book" },
    ]),
  ],
};

export default function BookCallPage() {
  return (
    <>
      <JsonLd data={BOOK_JSON_LD} />
      <Navbar />
      <main id="main-content" className="book-page">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .book-page {
                background: #000000;
                min-height: 100vh;
                padding: 132px 24px 88px;
                font-family: var(--font-main), 'Satoshi', sans-serif;
                position: relative;
                overflow: hidden;
              }
              .book-glow {
                position: absolute;
                top: -120px;
                left: 50%;
                transform: translateX(-50%);
                width: 820px;
                max-width: 96%;
                height: 320px;
                background: radial-gradient(
                  ellipse at center,
                  rgba(255, 69, 51, 0.22) 0%,
                  rgba(56, 189, 248, 0.14) 48%,
                  transparent 74%
                );
                filter: blur(68px);
                pointer-events: none;
                z-index: 0;
              }
              .book-container {
                max-width: 1060px;
                margin: 0 auto;
                position: relative;
                z-index: 2;
              }
              .book-header {
                text-align: center;
                max-width: 680px;
                margin: 0 auto 36px;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 14px;
              }
              .book-header h1 {
                margin: 0;
              }
              .book-header .subtext {
                margin: 0;
              }
              .book-shell {
                background: rgba(13, 14, 18, 0.78);
                backdrop-filter: blur(24px) saturate(150%);
                -webkit-backdrop-filter: blur(24px) saturate(150%);
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 22px;
                padding: 12px;
                box-shadow:
                  0 32px 84px rgba(0, 0, 0, 0.78),
                  inset 0 1px 0 rgba(255, 255, 255, 0.14);
              }
              .book-shell-bar {
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 12px;
                padding: 10px 14px 16px;
              }
              .book-hosts {
                display: flex;
                align-items: center;
                gap: 12px;
              }
              .book-avatars {
                display: flex;
                align-items: center;
              }
              .book-avatar {
                width: 30px;
                height: 30px;
                border-radius: 50%;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                font-size: 10.5px;
                font-weight: 700;
                color: #ffffff;
                background: linear-gradient(140deg, rgba(255, 69, 51, 0.45) 0%, rgba(16, 18, 24, 0.95) 100%);
                border: 1.5px solid rgba(255, 255, 255, 0.24);
              }
              .book-avatar.alt {
                margin-left: -8px;
                background: linear-gradient(140deg, rgba(56, 189, 248, 0.4) 0%, rgba(16, 18, 24, 0.95) 100%);
              }
              .book-host-text {
                font-size: 13.5px;
                font-weight: 500;
                color: rgba(255, 255, 255, 0.88);
              }
              .book-host-sub {
                font-size: 12px;
                color: rgba(255, 255, 255, 0.68);
                margin-left: 6px;
              }
              @media (max-width: 640px) {
                .book-page {
                  padding: 104px 14px 56px;
                }
                .book-shell {
                  padding: 8px;
                  border-radius: 18px;
                }
                .book-shell-bar {
                  padding: 8px 8px 12px;
                }
                .book-host-sub {
                  display: none;
                }
              }
            `,
          }}
        />

        <div className="book-glow" aria-hidden="true" />

        <div className="book-container">
          <div className="book-header">
            <span className="badge">BOOK A PARTNER CALL</span>
            <h1>
              Schedule Your <span className="serif">Intro Call.</span>
            </h1>
            <p className="subtext">
              Pick a time that works for you. We&apos;ll walk through our live builds, share our partner rate sheet, and scope your next client project.
            </p>
          </div>

          <div className="book-shell">
            <div className="book-shell-bar">
              <div className="book-hosts">
                <div className="book-avatars" aria-hidden="true">
                  <span className="book-avatar">FK</span>
                  <span className="book-avatar alt">TA</span>
                </div>
                <div className="book-host-text">
                  Faizan &amp; Talha
                  <span className="book-host-sub">· Google Meet · 30 Min</span>
                </div>
              </div>
            </div>

            <CalendlyEmbed />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
