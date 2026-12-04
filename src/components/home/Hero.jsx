import Link from "next/link";
import dynamic from "next/dynamic";
import HeroGlow from "./HeroGlow";

const SkyCanvas = dynamic(() => import("@/components/layout/SkyCanvas"));

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .hero h1 {
              font-size: clamp(28px, 3.8vw, 54px) !important;
              line-height: 1.15 !important;
              max-width: 860px !important;
            }
            .hero .subtext {
              font-size: clamp(15px, 1.3vw, 17.5px) !important;
              line-height: 1.55 !important;
              max-width: 760px !important;
            }
            .hero-btns .btn {
              border-radius: 6px !important;
            }
            .hero-headline-break,
            .hero-subtext-break {
              display: block;
            }
            @media (max-width: 860px) {
              .hero {
                min-height: calc(100vh - 130px) !important;
                min-height: calc(100dvh - 130px) !important;
                padding: 110px 20px 48px !important;
                display: flex !important;
                flex-direction: column !important;
                align-items: center !important;
                justify-content: center !important;
              }
              .hero-content {
                gap: 20px !important;
                margin: auto 0 !important;
              }
              .hero h1 {
                font-size: clamp(25px, 6.2vw, 36px) !important;
                line-height: 1.18 !important;
              }
              .hero-headline-break,
              .hero-subtext-break {
                display: inline;
              }
              .hero .subtext {
                font-size: 15px !important;
                line-height: 1.55 !important;
                max-width: 92% !important;
              }
              .hero-btns {
                display: inline-flex !important;
                flex-direction: row !important;
                align-items: center !important;
                justify-content: center !important;
                gap: 12px !important;
                width: auto !important;
              }
              .hero-btns .btn {
                width: auto !important;
                padding: 10px 18px !important;
                font-size: 14px !important;
              }
            }
          `,
        }}
      />
      <SkyCanvas />

      <div className="hero-content animate-in">
        <h1>
          Ready to <span className="serif">Ignite</span> Your Agency&apos;s Growth{" "}
          <span className="hero-headline-break">with On-Demand Engineering</span>
        </h1>
        <p className="subtext">
          Your dedicated white-label engineering partner for scalable web platforms,{" "}
          <span className="hero-subtext-break">
            24/7 AI booking systems, and secure software built seamlessly under your brand.
          </span>
        </p>

        <div className="hero-btns">
          <Link href="/book" className="btn btn-primary">
            Book a call
          </Link>
          <a href="#sandbox" className="btn btn-secondary">
            Try Our Builds
          </a>
        </div>
      </div>

      <HeroGlow />
    </section>
  );
}
