import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MoreCaseStudies from "@/components/case-studies/MoreCaseStudies";
import { JsonLd } from "@/lib/schema";
import CaseStudyVideo from "./CaseStudyVideo";
import CaseStudyGallery from "./CaseStudyGallery";
import "./case-study.css";

export function ColorBadge({ color, label, border }) {
  return (
    <span className="csd-inline-badge">
      <span
        className="csd-inline-color-box"
        aria-hidden="true"
        style={{ background: color, border }}
      />
      {label}
    </span>
  );
}

export function CaseStudyIntro({ kicker, title, description }) {
  return (
    <div className="csd-intro-header">
      <div className="csd-intro-kicker">{kicker}</div>
      <h1 className="csd-intro-h1">{title}</h1>
      <p className="csd-intro-desc">{description}</p>
    </div>
  );
}

export function CaseStudyVision({ kicker, title, body, note }) {
  return (
    <section className="csd-vision-section">
      <div className="csd-col-kicker">{kicker}</div>
      <h2 className="csd-vision-title">{title}</h2>
      <p className="csd-vision-body">{body}</p>
      {note && <div className="csd-note-box">{note}</div>}
    </section>
  );
}

export function CaseStudySplit({
  id,
  boxed = false,
  noteBefore,
  challenge,
  solution,
}) {
  return (
    <>
      {noteBefore && (
        <div className="csd-note-box" style={{ marginTop: 0, marginBottom: "32px" }}>
          {noteBefore}
        </div>
      )}
      <section id={id} className={`csd-split-section${boxed ? " is-boxed" : ""}`}>
        <div className="csd-split-col">
          <div
            className="csd-col-kicker"
            style={{ "--cs-kicker-color": challenge.kickerColor }}
          >
            {challenge.kicker}
          </div>
          <h2 className="csd-col-title">{challenge.title}</h2>
          <p className="csd-col-body">{challenge.body}</p>
        </div>

        <div className="csd-split-col">
          <div
            className="csd-col-kicker"
            style={{ "--cs-kicker-color": solution.kickerColor }}
          >
            {solution.kicker}
          </div>
          <h2 className="csd-col-title">{solution.title}</h2>
          <p className="csd-col-body">{solution.body}</p>
          {solution.note && <div className="csd-note-box">{solution.note}</div>}
        </div>
      </section>
    </>
  );
}

export function CaseStudyHighlights({ items }) {
  return (
    <section className="csd-highlights-grid">
      {items.map((item) => (
        <div key={item.title} className="csd-highlight-card">
          <div className="csd-highlight-icon" aria-hidden="true">
            {item.icon}
          </div>
          <h3 className="csd-highlight-title">{item.title}</h3>
          <p className="csd-highlight-desc">{item.description}</p>
        </div>
      ))}
    </section>
  );
}

export function CaseStudyDesignSystem({ swatches, gradientHeading = false }) {
  return (
    <section className="csd-spec-section">
      <div className="csd-spec-container">
        <div className="csd-spec-topbar">
          <div className="csd-spec-heading-box">
            <span className="csd-spec-kicker">SYSTEM SPEC // 01</span>
            <h2 className={`csd-spec-title${gradientHeading ? " csd-grad-heading" : ""}`}>
              BRAND DESIGN SYSTEM
            </h2>
          </div>
          <div className="csd-spec-type">RGB / HEX / HSL</div>
        </div>

        <div className="csd-swatch-list">
          {swatches.map((swatch) => (
            <div key={swatch.name} className="csd-swatch-card">
              <div
                className="csd-swatch-box"
                aria-hidden="true"
                style={{
                  background: swatch.color,
                  border: swatch.border,
                }}
              />
              <div className="csd-swatch-info">
                <div className="csd-swatch-title-row">
                  <span className="csd-swatch-name">{swatch.name}</span>
                  <span className="csd-swatch-role">{swatch.role}</span>
                </div>
                <p className="csd-swatch-desc">{swatch.description}</p>
                <div className="csd-swatch-specs-grid">
                  <div className="csd-spec-item">
                    <span className="csd-spec-label">HEX CODE</span>
                    <span className="csd-spec-value">{swatch.hex}</span>
                  </div>
                  <div className="csd-spec-item">
                    <span className="csd-spec-label">RGB SPEC</span>
                    <span className="csd-spec-value">{swatch.rgb}</span>
                  </div>
                  <div className="csd-spec-item">
                    <span className="csd-spec-label">HSL VALUE</span>
                    <span className="csd-spec-value">{swatch.hsl}</span>
                  </div>
                </div>
                {swatch.applications && (
                  <div className="csd-swatch-apps">
                    <strong>APPLICATIONS:</strong> {swatch.applications}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CaseStudyFeatures({ features, outcome }) {
  return (
    <section className="csd-features-section">
      <span className="csd-sec-kicker">ENGINEERED DELIVERABLES</span>
      <h2 className="csd-sec-title">KEY IMPLEMENTATION &amp; FEATURES</h2>

      <div className="csd-feat-grid">
        {features.map((feat) => (
          <div key={feat.num} className="csd-feat-card">
            <div className="csd-feat-top">
              <span className="csd-feat-num">{feat.num}</span>
              <div className="csd-feat-icon-box" aria-hidden="true">
                {feat.icon}
              </div>
            </div>
            <div className="csd-feat-info">
              <h3 className="csd-feat-title">{feat.title}</h3>
              <p className="csd-feat-desc">{feat.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="csd-outcome-box">
        <span className="csd-outcome-kicker">RESULTS &amp; IMPACT</span>
        <h3 className="csd-outcome-title">THE STRATEGIC OUTCOME</h3>
        <p className="csd-outcome-desc">{outcome.description}</p>

        <div className="csd-outcome-pills">
          {outcome.pills.map((pill) => (
            <span key={pill} className="csd-outcome-pill">
              {pill}
            </span>
          ))}
        </div>

        {outcome.liveLink && (
          <div style={{ marginTop: "22px" }}>
            <a
              href={outcome.liveLink.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 18px",
                borderRadius: "7px",
                background: "#ff4533",
                color: "#ffffff",
                fontSize: "13.5px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              <span>{outcome.liveLink.label}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export default function CaseStudyLayout({
  currentSlug,
  srTitle,
  schema,
  themeVars,
  heroVideo,
  galleryImages,
  galleryGradientHeading = false,
  bottomCta,
  children,
}) {
  return (
    <>
      {schema && <JsonLd data={schema} />}
      <Navbar />

      <main id="main-content" className="csd-page" style={themeVars}>
        <div className="csd-container">
          <nav aria-label="Breadcrumb">
            <Link href="/case-studies" className="csd-back-nav">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
              <span>Back to Case Studies</span>
            </Link>
          </nav>

          {srTitle && <h1 className="sr-only">{srTitle}</h1>}

          <section className="csd-hero-frame">
            <div className="csd-hero-video-box">
              <CaseStudyVideo
                src={heroVideo.src}
                fallbackImage={heroVideo.fallbackImage}
                alt={heroVideo.alt}
              />
            </div>
          </section>

          {children}

          <CaseStudyGallery
            images={galleryImages}
            gradientHeading={galleryGradientHeading}
          />

          {bottomCta && (
            <section className="csd-bottom-cta">
              <div className="csd-bottom-cta-inner">
                <h2>{bottomCta.heading}</h2>
                <p>{bottomCta.description}</p>
                <div className="csd-cta-btn-row">
                  <Link href="/book" className="csd-primary-cta">
                    <span>{bottomCta.primaryLabel}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  <Link href="/case-studies" className="csd-secondary-cta">
                    <span>{bottomCta.secondaryLabel}</span>
                  </Link>
                </div>
              </div>
              <div className="glow-box" aria-hidden="true">
                <div className="glow-layer glow-1" />
              </div>
            </section>
          )}
        </div>

        <MoreCaseStudies currentSlug={currentSlug} />
      </main>

      <Footer />
    </>
  );
}
