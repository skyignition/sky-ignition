import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "404 - Page Not Found",
  description: "The requested page could not be found on Sky Ignition Labs.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        style={{
          position: "relative",
          minHeight: "82vh",
          background: "#000000",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "130px 24px 96px",
          overflow: "hidden",
          fontFamily: "var(--font-main), 'Satoshi', sans-serif",
        }}
      >
        {/* Subtle Hero Conic Orb */}
        <div
          className="glow-box"
          style={{
            bottom: "auto",
            top: "50%",
            transform: "translate(-50%, -50%)",
            opacity: 0.35,
          }}
          aria-hidden="true"
        >
          <div className="glow-layer glow-1" />
          <div className="glow-layer glow-2" />
        </div>

        <div
          style={{
            position: "relative",
            zIndex: 2,
            maxWidth: "600px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "18px",
          }}
        >
          <span className="badge">ERROR 404</span>
          <h1
            style={{
              fontSize: "clamp(34px, 5vw, 56px)",
              fontWeight: 500,
              letterSpacing: "-0.035em",
              lineHeight: 1.12,
              color: "#ffffff",
              margin: 0,
            }}
          >
            This route <span className="serif">doesn&apos;t exist.</span>
          </h1>
          <p
            className="subtext"
            style={{
              margin: "0 0 8px 0",
              maxWidth: "480px",
            }}
          >
            The page you&apos;re looking for may have moved or been retired. Head back to the homepage or explore our white-label services.
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "12px",
              flexWrap: "wrap",
            }}
          >
            <Link
              href="/"
              className="btn btn-primary"
              style={{ borderRadius: "7px" }}
            >
              Back to Home
            </Link>
            <Link
              href="/services"
              className="btn btn-secondary"
              style={{ borderRadius: "7px" }}
            >
              Explore Services
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
