"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showcaseOpen, setShowcaseOpen] = useState(false);
  const [mobileShowcaseOpen, setMobileShowcaseOpen] = useState(false);
  const [hideForLabsBuilds, setHideForLabsBuilds] = useState(false);
  const showcaseRef = useRef(null);
  const headerRef = useRef(null);
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);

  const isHome = pathname === "/";
  const isAbout = pathname === "/about";
  const isServices = pathname === "/services";
  const isSecurity = pathname === "/security";
  const isCaseStudies = pathname === "/case-studies";
  const isIndividualCaseStudy = pathname?.startsWith("/case-studies/");
  const isLabsBuilds = pathname === "/labs-builds";
  const isDemo = pathname?.startsWith("/demos/");
  const isShowcaseActive = isCaseStudies || isIndividualCaseStudy || isLabsBuilds || isDemo;

  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      setIsOpen(false);
      setShowcaseOpen(false);
      setMobileShowcaseOpen(false);
    }
  }, [pathname]);

  useEffect(() => {
    if (!showcaseOpen && !isOpen) return;
    const handleClickOutside = (e) => {
      if (showcaseOpen && showcaseRef.current && !showcaseRef.current.contains(e.target)) {
        setShowcaseOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setShowcaseOpen(false);
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showcaseOpen, isOpen]);

  useEffect(() => {
    const header = headerRef.current;
    if (!isHome && !isLabsBuilds) {
      if (header) {
        header.style.transform = "";
        header.style.transition = "";
      }
      return;
    }

    let rafId = 0;
    let lastHidden = null;

    const update = () => {
      rafId = 0;
      if (isHome) {
        if (!header) return;
        if (window.innerWidth <= 860) {
          header.style.transform = "";
          header.style.transition = "";
          return;
        }
        const el = document.getElementById("projects");
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 76 && rect.bottom > 76) {
          const offsetY = Math.max(rect.top - 58, -96) - 18;
          header.style.transition = "none";
          header.style.transform = `translate3d(-50%, ${offsetY}px, 0)`;
        } else {
          header.style.transition = "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease";
          header.style.transform = "translate3d(-50%, 0px, 0)";
        }
      } else if (isLabsBuilds) {
        const el = document.getElementById("labs-builds-grid");
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const shouldHide = rect.top <= 96 && rect.bottom > 96;
        if (shouldHide !== lastHidden) {
          lastHidden = shouldHide;
          setHideForLabsBuilds(shouldHide);
          if (shouldHide) {
            setShowcaseOpen(false);
          }
        }
      }
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
      if (header) {
        header.style.transform = "";
        header.style.transition = "";
      }
    };
  }, [isHome, isLabsBuilds]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const isHiddenForLabsBuilds = isLabsBuilds && hideForLabsBuilds && !isOpen;

  return (
    <>
      <header
        ref={headerRef}
        className={`nav-wrap ${isHiddenForLabsBuilds ? "nav-hidden-builds" : ""}`}
        aria-hidden={isHiddenForLabsBuilds || undefined}
        inert={isHiddenForLabsBuilds}
        style={
          isIndividualCaseStudy || isDemo
            ? { position: "relative", top: 0, paddingTop: "24px", marginBottom: "-70px" }
            : isHiddenForLabsBuilds
            ? {
                top: "18px",
                transform: "translate3d(-50%, -128px, 0)",
                opacity: 0,
                pointerEvents: "none",
                transition: "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease",
              }
            : {
                top: "18px",
                opacity: 1,
                transition: "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease",
              }
        }
      >
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .nav-capsule {
                background: rgba(12, 12, 14, 0.28) !important;
                backdrop-filter: blur(48px) saturate(220%) !important;
                -webkit-backdrop-filter: blur(48px) saturate(220%) !important;
                border: 1px solid rgba(255, 255, 255, 0.16) !important;
                border-radius: 12px !important;
                padding: 10px 14px 10px 18px !important;
                display: flex !important;
                align-items: center !important;
                gap: 28px !important;
                box-shadow: 0 12px 40px rgba(0, 0, 0, 0.6), inset 0 1px 1px rgba(255, 255, 255, 0.18) !important;
                font-family: var(--font-main), 'Satoshi', sans-serif !important;
                width: max-content !important;
                max-width: 96vw !important;
                position: relative;
                z-index: 1002;
              }
              .nav-capsule-brand {
                display: flex;
                align-items: center;
                justify-content: center;
                text-decoration: none;
                margin-right: 6px;
                transition: transform 0.2s ease;
              }
              .nav-capsule-brand:hover {
                transform: scale(1.05);
              }
              .nav-capsule-links {
                display: flex;
                align-items: center;
                gap: 26px;
              }
              .nav-capsule-link {
                font-size: 15px;
                font-weight: 500;
                color: rgba(255, 255, 255, 0.82);
                text-decoration: none;
                transition: color 0.18s ease;
                white-space: nowrap;
                letter-spacing: -0.01em;
                display: inline-flex;
                align-items: center;
                gap: 5px;
                position: relative;
                padding-bottom: 3px;
              }
              .nav-capsule-link:hover {
                color: #ffffff;
              }
              .nav-capsule-link.active {
                color: #ffffff;
                font-weight: 600;
              }
              .nav-capsule-link.active::after {
                content: "";
                position: absolute;
                bottom: 0;
                left: 50%;
                transform: translateX(-50%);
                width: 65%;
                height: 1.5px;
                background: rgba(255, 255, 255, 0.7);
                border-radius: 2px;
              }
              .nav-capsule-link.active.audit-link::after {
                background: #ff4533;
              }
              .nav-capsule-link.audit-link {
                color: #ff4533 !important;
                font-weight: 600;
              }
              .nav-capsule-link.audit-link:hover {
                color: #ff5f4e !important;
              }
              .nav-dropdown-wrap {
                position: relative;
                display: inline-flex;
                align-items: center;
              }
              .nav-showcase-btn {
                background: transparent;
                border: 1px solid transparent;
                border-radius: 7px;
                padding: 4px 8px 5px;
                margin: -4px -8px -2px;
                cursor: pointer;
                font-family: inherit;
                font-size: 15px;
                font-weight: 500;
                color: rgba(255, 255, 255, 0.88);
                letter-spacing: -0.01em;
                display: inline-flex;
                align-items: center;
                gap: 5px;
                white-space: nowrap;
                transition: color 0.18s ease, border-color 0.18s ease, background 0.18s ease;
              }
              .nav-showcase-btn:hover,
              .nav-showcase-btn.open {
                color: #ffffff;
                border-color: rgba(255, 255, 255, 0.16);
                background: rgba(255, 255, 255, 0.05);
              }
              .nav-showcase-btn.active {
                color: #ffffff;
                font-weight: 600;
              }
              .nav-showcase-chevron {
                transition: transform 0.2s ease;
                opacity: 0.85;
              }
              .nav-showcase-btn.open .nav-showcase-chevron {
                transform: rotate(180deg);
              }
              .nav-dropdown-menu {
                position: absolute;
                top: calc(100% + 14px);
                left: 50%;
                transform: translateX(-50%);
                min-width: 210px;
                padding: 6px;
                background: rgba(12, 12, 16, 0.94);
                backdrop-filter: blur(28px) saturate(180%);
                -webkit-backdrop-filter: blur(28px) saturate(180%);
                border: 1px solid rgba(255, 255, 255, 0.14);
                border-radius: 12px;
                box-shadow: 0 20px 48px rgba(0, 0, 0, 0.75), inset 0 1px 0 rgba(255, 255, 255, 0.12);
                display: flex;
                flex-direction: column;
                gap: 2px;
                z-index: 1005;
              }
              .nav-dropdown-item {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 9px 12px;
                border-radius: 8px;
                text-decoration: none;
                color: rgba(255, 255, 255, 0.84);
                font-size: 13.5px;
                font-weight: 500;
                letter-spacing: -0.01em;
                transition: background 0.16s ease, color 0.16s ease;
              }
              .nav-dropdown-item:hover {
                background: rgba(255, 255, 255, 0.08);
                color: #ffffff;
              }
              .nav-dropdown-arrow {
                opacity: 0.4;
                transition: opacity 0.16s ease, transform 0.16s ease;
              }
              .nav-dropdown-item:hover .nav-dropdown-arrow {
                opacity: 0.95;
                transform: translateX(2px);
              }
              .nav-right-actions {
                display: flex;
                align-items: center;
                gap: 10px;
              }
              .nav-capsule-btn {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                background: #ff4533;
                color: #ffffff;
                font-size: 13.5px;
                font-weight: 600;
                letter-spacing: -0.01em;
                padding: 7px 16px;
                border-radius: 6px;
                text-decoration: none;
                transition: all 0.2s ease;
                white-space: nowrap;
              }
              .nav-capsule-btn:hover {
                background: #ff5a4a;
              }
              .nav-menu-trigger {
                display: none;
                width: 38px;
                height: 38px;
                border-radius: 6px;
                background: rgba(255, 255, 255, 0.06);
                border: 1px solid rgba(255, 255, 255, 0.12);
                color: #ffffff;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: all 0.2s ease;
                flex-shrink: 0;
              }
              .nav-menu-trigger:hover {
                background: rgba(255, 255, 255, 0.12);
              }
              .nav-fullscreen-overlay {
                display: none;
              }
              @media (max-width: 860px) {
                .nav-wrap {
                  top: 14px !important;
                  width: 92vw !important;
                  max-width: 92vw !important;
                }
                .nav-wrap.nav-hidden-builds {
                  transform: translate3d(-50%, -128px, 0) !important;
                  opacity: 0 !important;
                  pointer-events: none !important;
                }
                .nav-capsule {
                  width: 100% !important;
                  max-width: 100% !important;
                  justify-content: space-between !important;
                  padding: 8px 10px 8px 14px !important;
                  gap: 12px !important;
                  border-radius: 12px !important;
                }
                .nav-capsule-links {
                  display: none !important;
                }
                .nav-capsule-btn {
                  padding: 6px 13px !important;
                  font-size: 12.5px !important;
                  border-radius: 6px !important;
                }
                .nav-menu-trigger {
                  display: inline-flex !important;
                }
                /* Fullscreen Mobile Menu Overlay */
                .nav-fullscreen-overlay {
                  display: flex;
                  flex-direction: column;
                  justify-content: space-between;
                  position: fixed;
                  inset: 0;
                  width: 100vw;
                  height: 100vh;
                  height: 100dvh;
                  z-index: 999;
                  background:
                    radial-gradient(380px 320px at 85% 15%, rgba(255, 69, 51, 0.16) 0%, transparent 70%),
                    radial-gradient(380px 320px at 15% 85%, rgba(56, 189, 248, 0.12) 0%, transparent 70%),
                    rgba(5, 5, 7, 0.94);
                  backdrop-filter: blur(44px) saturate(200%);
                  -webkit-backdrop-filter: blur(44px) saturate(200%);
                  padding: 108px 28px 36px;
                  box-sizing: border-box;
                  opacity: 0;
                  pointer-events: none;
                  transform: translateY(-10px);
                  transition: opacity 0.28s cubic-bezier(0.16, 1, 0.3, 1), transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
                  font-family: var(--font-main), 'Satoshi', sans-serif;
                }
                .nav-fullscreen-overlay.open {
                  opacity: 1;
                  pointer-events: auto;
                  transform: translateY(0);
                }
                .nav-fs-list {
                  display: flex;
                  flex-direction: column;
                  gap: 6px;
                }
                .nav-fs-item {
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  padding: 18px 8px;
                  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                  text-decoration: none;
                  color: rgba(255, 255, 255, 0.72);
                  transition: all 0.2s ease;
                }
                .nav-fs-item:hover,
                .nav-fs-item.active {
                  color: #ffffff;
                }
                .nav-fs-left {
                  display: flex;
                  align-items: baseline;
                  gap: 14px;
                }
                .nav-fs-num {
                  font-family: monospace;
                  font-size: 12px;
                  font-weight: 600;
                  color: #ff4533;
                  letter-spacing: 0.06em;
                }
                .nav-fs-title {
                  font-size: 28px;
                  font-weight: 500;
                  letter-spacing: -0.03em;
                  line-height: 1.15;
                }
                .nav-fs-title .serif-italic {
                  font-family: var(--font-serif), 'Instrument Serif', serif;
                  font-style: italic;
                  font-weight: 400;
                }
                .nav-fs-badge {
                  font-family: monospace;
                  font-size: 10px;
                  text-transform: uppercase;
                  letter-spacing: 0.08em;
                  padding: 4px 9px;
                  border-radius: 6px;
                  background: rgba(255, 69, 51, 0.14);
                  border: 1px solid rgba(255, 69, 51, 0.35);
                  color: #ff4533;
                  font-weight: 600;
                }
                .nav-fs-arrow {
                  color: rgba(255, 255, 255, 0.35);
                  transition: transform 0.2s ease, color 0.2s ease;
                }
                .nav-fs-item.active .nav-fs-arrow,
                .nav-fs-item:hover .nav-fs-arrow {
                  color: #ff4533;
                  transform: translate(2px, -2px);
                }
                .nav-fs-group {
                  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                }
                .nav-fs-group-btn {
                  width: 100%;
                  background: transparent;
                  border: none;
                  cursor: pointer;
                  font-family: inherit;
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  padding: 18px 8px;
                  color: rgba(255, 255, 255, 0.72);
                  transition: color 0.2s ease;
                }
                .nav-fs-group-btn:hover,
                .nav-fs-group-btn.active {
                  color: #ffffff;
                }
                .nav-fs-sublist {
                  display: flex;
                  flex-direction: column;
                  gap: 4px;
                  padding: 0 8px 16px 38px;
                }
                .nav-fs-sublink {
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  padding: 9px 12px;
                  border-radius: 8px;
                  background: rgba(255, 255, 255, 0.035);
                  border: 1px solid rgba(255, 255, 255, 0.07);
                  color: rgba(255, 255, 255, 0.84);
                  font-size: 15px;
                  font-weight: 500;
                  text-decoration: none;
                  transition: background 0.16s ease, color 0.16s ease;
                }
                .nav-fs-sublink:hover {
                  background: rgba(255, 255, 255, 0.08);
                  color: #ffffff;
                }
                .nav-fs-footer {
                  background: rgba(255, 255, 255, 0.03);
                  border: 1px solid rgba(255, 255, 255, 0.09);
                  border-radius: 16px;
                  padding: 18px 20px;
                  display: flex;
                  flex-direction: column;
                  gap: 10px;
                }
                .nav-fs-status {
                  display: inline-flex;
                  align-items: center;
                  gap: 8px;
                  font-family: monospace;
                  font-size: 11px;
                  letter-spacing: 0.06em;
                  text-transform: uppercase;
                  color: rgba(255, 255, 255, 0.65);
                }
                .nav-fs-dot {
                  width: 7px;
                  height: 7px;
                  border-radius: 50%;
                  background: #34d399;
                  box-shadow: 0 0 8px #34d399;
                }
                .nav-fs-sub {
                  font-size: 13.5px;
                  color: rgba(255, 255, 255, 0.5);
                  line-height: 1.45;
                  margin: 0;
                }
              }
            `,
          }}
        />

        <nav className="nav-capsule" aria-label="Primary">
          {/* Original Logo */}
          <Link
            href="/"
            className="nav-capsule-brand"
            aria-label="Sky Ignition Labs Home"
            onClick={() => setIsOpen(false)}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
              style={{ stroke: "#ff4533", color: "#ff4533", filter: "drop-shadow(0 0 8px rgba(255,69,51,0.5))" }}
            >
              <use href="#logo-icon" />
            </svg>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="nav-capsule-links">
            <Link
              href="/"
              className={`nav-capsule-link ${isHome ? "active" : ""}`}
              aria-current={isHome ? "page" : undefined}
            >
              Home
            </Link>
            <Link
              href="/services"
              className={`nav-capsule-link ${isServices ? "active" : ""}`}
              aria-current={isServices ? "page" : undefined}
            >
              Services
            </Link>
            <Link
              href="/security"
              className={`nav-capsule-link ${isSecurity ? "active" : ""}`}
              aria-current={isSecurity ? "page" : undefined}
            >
              Security &amp; QA
            </Link>
            <div className="nav-dropdown-wrap" ref={showcaseRef}>
              <button
                type="button"
                className={`nav-showcase-btn ${isShowcaseActive ? "active" : ""} ${showcaseOpen ? "open" : ""}`}
                onClick={() => setShowcaseOpen((prev) => !prev)}
                aria-expanded={showcaseOpen}
                aria-controls="nav-showcase-dropdown"
              >
                <span>Case Studies</span>
                <svg
                  className="nav-showcase-chevron"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {showcaseOpen && (
                <div id="nav-showcase-dropdown" className="nav-dropdown-menu">
                  <Link
                    href="/case-studies"
                    className="nav-dropdown-item"
                    aria-current={isCaseStudies ? "page" : undefined}
                    onClick={() => setShowcaseOpen(false)}
                  >
                    <span>Case Studies</span>
                    <svg className="nav-dropdown-arrow" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </Link>
                  <Link
                    href="/labs-builds"
                    className="nav-dropdown-item"
                    aria-current={isLabsBuilds ? "page" : undefined}
                    onClick={() => setShowcaseOpen(false)}
                  >
                    <span>Labs Builds</span>
                    <svg className="nav-dropdown-arrow" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </Link>
                  <Link
                    href="/#sandbox"
                    className="nav-dropdown-item"
                    onClick={() => setShowcaseOpen(false)}
                  >
                    <span>AI Demos</span>
                    <svg className="nav-dropdown-arrow" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </Link>
                </div>
              )}
            </div>
            <Link
              href="/about"
              className={`nav-capsule-link ${isAbout ? "active" : ""}`}
              aria-current={isAbout ? "page" : undefined}
            >
              About
            </Link>
          </div>

          <div className="nav-right-actions">
            <Link
              href="/book"
              className="nav-capsule-btn"
              onClick={() => setIsOpen(false)}
            >
              Book a call
            </Link>

            <button
              type="button"
              className="nav-menu-trigger"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
              aria-controls="nav-mobile-menu"
            >
              {isOpen ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" focusable="false">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" focusable="false">
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
              )}
            </button>
          </div>
        </nav>
      </header>

      <div
        id="nav-mobile-menu"
        className={`nav-fullscreen-overlay ${isOpen ? "open" : ""}`}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <nav className="nav-fs-list" aria-label="Mobile navigation">
          <Link
            href="/"
            className={`nav-fs-item ${isHome ? "active" : ""}`}
            aria-current={isHome ? "page" : undefined}
            onClick={() => setIsOpen(false)}
          >
            <div className="nav-fs-left">
              <span className="nav-fs-num" aria-hidden="true">01</span>
              <span className="nav-fs-title">Home</span>
            </div>
            <svg className="nav-fs-arrow" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </Link>

          <Link
            href="/services"
            className={`nav-fs-item ${isServices ? "active" : ""}`}
            aria-current={isServices ? "page" : undefined}
            onClick={() => setIsOpen(false)}
          >
            <div className="nav-fs-left">
              <span className="nav-fs-num" aria-hidden="true">02</span>
              <span className="nav-fs-title">
                Services &amp; <span className="serif-italic">Capabilities</span>
              </span>
            </div>
            <svg className="nav-fs-arrow" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </Link>

          <Link
            href="/security"
            className={`nav-fs-item ${isSecurity ? "active" : ""}`}
            aria-current={isSecurity ? "page" : undefined}
            onClick={() => setIsOpen(false)}
          >
            <div className="nav-fs-left">
              <span className="nav-fs-num" aria-hidden="true">03</span>
              <span className="nav-fs-title">
                Security &amp; <span className="serif-italic">QA</span>
              </span>
            </div>
            <svg className="nav-fs-arrow" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </Link>

          <div className="nav-fs-group">
            <button
              type="button"
              className={`nav-fs-group-btn ${isShowcaseActive ? "active" : ""}`}
              onClick={() => setMobileShowcaseOpen((prev) => !prev)}
              aria-expanded={mobileShowcaseOpen}
              aria-controls="nav-mobile-showcase"
            >
              <div className="nav-fs-left">
                <span className="nav-fs-num" aria-hidden="true">04</span>
                <span className="nav-fs-title">
                  Case Studies
                </span>
              </div>
              <svg
                className="nav-fs-arrow"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
                style={{
                  transform: mobileShowcaseOpen ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s ease",
                }}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {mobileShowcaseOpen && (
              <div id="nav-mobile-showcase" className="nav-fs-sublist">
                <Link
                  href="/case-studies"
                  className="nav-fs-sublink"
                  aria-current={isCaseStudies ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                >
                  <span>Case Studies</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/labs-builds"
                  className="nav-fs-sublink"
                  aria-current={isLabsBuilds ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                >
                  <span>Labs Builds</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/#sandbox"
                  className="nav-fs-sublink"
                  onClick={() => setIsOpen(false)}
                >
                  <span>AI Demos</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/about"
            className={`nav-fs-item ${isAbout ? "active" : ""}`}
            aria-current={isAbout ? "page" : undefined}
            onClick={() => setIsOpen(false)}
          >
            <div className="nav-fs-left">
              <span className="nav-fs-num" aria-hidden="true">05</span>
              <span className="nav-fs-title">About</span>
            </div>
            <svg className="nav-fs-arrow" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </Link>
        </nav>

        <div className="nav-fs-footer">
          <div className="nav-fs-status">
            <span className="nav-fs-dot" aria-hidden="true" />
            <span>Sky Ignition Labs // White-Label Pod</span>
          </div>
          <p className="nav-fs-sub">
            5-to-7 day turnarounds on high-converting web builds, custom portals, and AI agents.
          </p>
        </div>
      </div>
    </>
  );
}
