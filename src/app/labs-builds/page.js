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

const LabsBuildsGallery = dynamic(
  () => import("@/components/labs-builds/LabsBuildsGallery")
);

export const metadata = buildPageMetadata({
  title: "Interactive 3D & Motion Builds",
  description:
    "Explore 14 interactive 3D, WebGL, and motion-driven web prototypes engineered by Sky Ignition Labs to showcase modern front-end craft for agency clients.",
  path: "/labs-builds",
});

const LABS_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/labs-builds#collection`,
      url: `${SITE_URL}/labs-builds`,
      name: "Interactive 3D & Motion Builds | Sky Ignition Labs",
      description:
        "Curated gallery of 14 interactive 3D, WebGL, and motion-first web engineering prototypes.",
      creator: { "@id": ORG_ID },
    },
    buildBreadcrumbList([
      { name: "Home", path: "/" },
      { name: "Interactive 3D Builds", path: "/labs-builds" },
    ]),
  ],
};

const VIDEO_FILES = [1, 2, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16];

const LABS_VIDEOS = VIDEO_FILES.map((fileNum, idx) => {
  const num = idx + 1;
  return {
    id: num,
    code: String(num).padStart(2, "0"),
    title: `3D Web Experience ${String(num).padStart(2, "0")}`,
    src: `/3d-websites/video-${fileNum}.mp4`,
  };
});

export default function LabsBuildsPage() {
  return (
    <>
      <JsonLd data={LABS_JSON_LD} />
      <Navbar />

      <main id="main-content" className="labs-page">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .labs-page {
                background: #000000;
                min-height: 100vh;
                padding: 108px 48px 128px;
                font-family: var(--font-main), 'Satoshi', sans-serif;
                position: relative;
                overflow: hidden;
              }
              .labs-container {
                position: relative;
                z-index: 2;
                max-width: 1280px;
                margin: 0 auto;
              }
              .labs-header {
                text-align: center;
                max-width: 680px;
                margin: 0 auto 64px;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 16px;
              }
              .labs-header h1 {
                margin: 0;
              }
              .labs-header .subtext {
                margin: 0;
              }
              .labs-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                column-gap: 72px;
                row-gap: 88px;
              }
              @media (max-width: 1024px) {
                .labs-page {
                  padding: 102px 28px 96px;
                }
                .labs-grid {
                  column-gap: 44px;
                  row-gap: 56px;
                }
              }
              .labs-card {
                position: relative;
                border-radius: 18px;
                overflow: hidden;
                background: #090a0d;
                border: 1px solid rgba(255, 255, 255, 0.1);
                box-shadow: 0 20px 54px rgba(0, 0, 0, 0.65);
                cursor: pointer;
                transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.28s ease, box-shadow 0.28s ease;
              }
              .labs-card:hover {
                transform: translateY(-4px);
                border-color: rgba(255, 255, 255, 0.24);
                box-shadow: 0 28px 70px rgba(0, 0, 0, 0.85);
              }
              .labs-video-wrap {
                position: relative;
                width: 100%;
                aspect-ratio: 16 / 10;
                background: #050507;
                overflow: hidden;
              }
              .labs-video {
                width: 100%;
                height: 100%;
                object-fit: cover;
                display: block;
              }

              /* Gallery Lightbox Modal */
              .labs-gallery-backdrop {
                position: fixed;
                inset: 0;
                z-index: 9999;
                height: 100vh;
                height: 100dvh;
                overflow: hidden;
                background: rgba(4, 5, 8, 0.94);
                backdrop-filter: blur(20px);
                -webkit-backdrop-filter: blur(20px);
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                padding: 16px 24px 18px;
                box-sizing: border-box;
              }
              .labs-gallery-top {
                width: 100%;
                max-width: 1200px;
                margin: 0 auto;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 16px;
                padding-bottom: 12px;
                flex-shrink: 0;
              }
              .labs-gallery-meta {
                display: flex;
                align-items: center;
                gap: 12px;
              }
              .labs-gallery-counter {
                font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
                font-size: 12px;
                font-weight: 600;
                color: rgba(255, 255, 255, 0.78);
                background: rgba(255, 255, 255, 0.06);
                border: 1px solid rgba(255, 255, 255, 0.12);
                padding: 5px 12px;
                border-radius: 999px;
              }
              .labs-gallery-close {
                width: 36px;
                height: 36px;
                border-radius: 10px;
                background: rgba(255, 255, 255, 0.07);
                border: 1px solid rgba(255, 255, 255, 0.14);
                color: rgba(255, 255, 255, 0.85);
                display: inline-flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: background 0.16s ease, color 0.16s ease;
              }
              .labs-gallery-close:hover {
                background: rgba(255, 255, 255, 0.15);
                color: #ffffff;
              }
              .labs-gallery-stage {
                position: relative;
                width: 100%;
                max-width: 1120px;
                margin: 0 auto;
                flex: 1;
                min-height: 0;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 4px 0;
              }
              .labs-gallery-frame {
                position: relative;
                height: 100%;
                max-height: 100%;
                max-width: 100%;
                aspect-ratio: 16 / 9;
                background: #000000;
                border-radius: 18px;
                overflow: hidden;
                border: 1px solid rgba(255, 255, 255, 0.14);
                box-shadow: 0 32px 100px rgba(0, 0, 0, 0.9);
              }
              .labs-gallery-video {
                width: 100%;
                height: 100%;
                object-fit: contain;
                display: block;
                background: #000000;
              }
              .labs-gallery-nav {
                position: absolute;
                top: 50%;
                transform: translateY(-50%);
                width: 44px;
                height: 44px;
                border-radius: 50%;
                background: rgba(12, 13, 17, 0.82);
                border: 1px solid rgba(255, 255, 255, 0.2);
                color: #ffffff;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                backdrop-filter: blur(12px);
                -webkit-backdrop-filter: blur(12px);
                transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
                z-index: 3;
              }
              .labs-gallery-nav:hover {
                background: #ff4533;
                border-color: #ff4533;
                transform: translateY(-50%) scale(1.06);
              }
              .labs-gallery-nav.prev {
                left: 14px;
              }
              .labs-gallery-nav.next {
                right: 14px;
              }
              .labs-gallery-strip-wrap {
                width: 100%;
                max-width: 1200px;
                margin: 16px auto 0;
                padding-top: 12px;
                border-top: 1px solid rgba(255, 255, 255, 0.08);
              }
              .labs-gallery-strip {
                display: flex;
                align-items: center;
                gap: 10px;
                overflow-x: auto;
                padding: 4px 2px 6px;
                scrollbar-width: none;
              }
              .labs-gallery-strip::-webkit-scrollbar {
                display: none;
              }
              .labs-thumb {
                position: relative;
                flex: 0 0 112px;
                aspect-ratio: 16 / 10;
                border-radius: 10px;
                overflow: hidden;
                background: #090a0d;
                border: 1.5px solid rgba(255, 255, 255, 0.12);
                opacity: 0.55;
                cursor: pointer;
                padding: 0;
                transition: opacity 0.18s ease, border-color 0.18s ease, transform 0.18s ease;
              }
              .labs-thumb:hover {
                opacity: 0.9;
                transform: translateY(-2px);
              }
              .labs-thumb.active {
                opacity: 1;
                border-color: #ff4533;
                box-shadow: 0 0 0 2px rgba(255, 69, 51, 0.28);
              }
              .labs-thumb-video {
                width: 100%;
                height: 100%;
                object-fit: cover;
                display: block;
                pointer-events: none;
              }
              .labs-thumb-badge {
                position: absolute;
                bottom: 4px;
                left: 5px;
                padding: 1px 6px;
                border-radius: 5px;
                background: rgba(0, 0, 0, 0.78);
                font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
                font-size: 10px;
                font-weight: 600;
                color: #ffffff;
              }
              @media (max-width: 768px) {
                .labs-page {
                  padding: 92px 16px 64px;
                }
                .labs-header {
                  margin-bottom: 36px;
                }
                .labs-grid {
                  grid-template-columns: 1fr;
                  row-gap: 44px;
                }
                .labs-card {
                  border-radius: 14px;
                }
                .labs-gallery-backdrop {
                  padding: 12px 12px 14px;
                }
                .labs-gallery-frame {
                  width: 100%;
                  height: auto;
                  max-height: 100%;
                  border-radius: 12px;
                }
                .labs-gallery-nav {
                  width: 36px;
                  height: 36px;
                }
                .labs-gallery-nav.prev {
                  left: 8px;
                }
                .labs-gallery-nav.next {
                  right: 8px;
                }
                .labs-gallery-strip-wrap {
                  margin-top: 10px;
                  padding-top: 10px;
                }
                .labs-thumb {
                  flex: 0 0 84px;
                }
              }
            `,
          }}
        />

        <div
          className="glow-box sec-hero-orb"
          aria-hidden="true"
          style={{
            top: "-270px",
            bottom: "auto",
            left: "50%",
            transform: "translateX(-50%) scale(0.82)",
            opacity: 0.36,
            zIndex: 0,
          }}
        >
          <div className="glow-layer glow-1"></div>
          <div className="glow-layer glow-2"></div>
        </div>

        <div className="labs-container">
          <div className="labs-header">
            <span className="badge">LABS BUILDS</span>
            <h1>
              Interactive 3D <span className="serif">Builds.</span>
            </h1>
            <p className="subtext">
              Motion-first, WebGL, and 3D web experiences engineered for high-impact agency launches.
            </p>
          </div>

          <LabsBuildsGallery videos={LABS_VIDEOS} />

          <div style={{ display: "flex", justifyContent: "center", marginTop: "56px" }}>
            <p
              style={{
                margin: 0,
                fontSize: "13px",
                lineHeight: 1.5,
                textAlign: "center",
                color: "rgba(255, 255, 255, 0.5)",
              }}
            >
              Design foundations inspired by MotionSites engineered as interactive web experiments by Sky Ignition Labs.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
