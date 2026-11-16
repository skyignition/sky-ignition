"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === "/";
  const isSecurity = pathname === "/security";

  return (
    <>
      <header className="nav-wrap">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .nav-custom {
                max-width: 1180px !important;
                width: 95% !important;
                padding: 10px 16px !important;
                background: rgba(10, 10, 12, 0.72) !important;
                backdrop-filter: blur(36px) saturate(200%) !important;
                -webkit-backdrop-filter: blur(36px) saturate(200%) !important;
                border: 1px solid rgba(255, 255, 255, 0.12) !important;
                border-radius: 9999px !important;
                box-shadow: 0 16px 45px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.15) !important;
                display: flex !important;
                align-items: center !important;
                justify-content: space-between !important;
                font-family: var(--font-main), 'Satoshi', sans-serif !important;
              }
              .nav-brand-group {
                display: flex;
                align-items: center;
                gap: 10px;
                text-decoration: none;
                white-space: nowrap;
                margin-right: 48px;
              }
              .nav-brand-icon-box {
                display: flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
                color: #ff4533;
              }
              .nav-brand-name {
                font-size: 15.5px;
                font-weight: 700;
                color: #ffffff;
                letter-spacing: -0.02em;
                white-space: nowrap;
              }
              .nav-links-center {
                display: flex;
                align-items: center;
                gap: 28px;
              }
              .nav-link-item {
                font-size: 14.5px;
                font-weight: 500;
                color: rgba(255, 255, 255, 0.65);
                text-decoration: none;
                transition: color 0.18s ease, opacity 0.18s ease;
                letter-spacing: -0.01em;
                white-space: nowrap;
                opacity: 0.8;
                position: relative;
              }
              .nav-link-item:hover {
                color: #ffffff;
                opacity: 1;
              }
              .nav-link-item.active {
                color: #ffffff;
                font-weight: 700;
                opacity: 1;
              }
              .nav-link-item.active::after {
                content: '';
                position: absolute;
                bottom: -6px;
                left: 50%;
                transform: translateX(-50%);
                width: 14px;
                height: 2px;
                border-radius: 999px;
                background: #ff4533;
              }
              .nav-audit-pill {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                padding: 7px 16px;
                border-radius: 9999px;
                background: rgba(255, 69, 51, 0.08);
                border: 1px solid rgba(255, 69, 51, 0.35);
                color: #ffffff;
                font-size: 13.5px;
                font-weight: 600;
                letter-spacing: -0.01em;
                text-decoration: none;
                transition: background 0.2s ease, border-color 0.2s ease;
                white-space: nowrap;
              }
              .nav-audit-pill:hover {
                background: rgba(255, 69, 51, 0.16);
                border-color: rgba(255, 69, 51, 0.6);
              }
              .nav-audit-dot {
                width: 7px;
                height: 7px;
                border-radius: 50%;
                background: #ff4533;
              }
              .nav-cta-btn {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                background: #ff4533;
                color: #ffffff;
                font-size: 14px;
                font-weight: 600;
                letter-spacing: -0.01em;
                padding: 10px 20px;
                border-radius: 9999px;
                text-decoration: none;
                transition: background 0.2s ease;
                white-space: nowrap;
              }
              .nav-cta-btn:hover {
                background: #ff5a4a;
              }
              .nav-cta-btn svg {
                transition: transform 0.18s ease;
              }
              .nav-cta-btn:hover svg {
                transform: translateX(2px);
              }
              @media (max-width: 980px) {
                .nav-links-center, .nav-audit-pill, .nav-cta-btn {
                  display: none !important;
                }
              }
            `,
          }}
        />

        <nav className="nav nav-custom">
          {/* Brand Logo & Title */}
          <Link href="/" className="nav-brand-group" aria-label="Sky Ignition Labs Home">
            <div className="nav-brand-icon-box">
              <svg width="22" height="22" viewBox="0 0 24 24" style={{ stroke: "#ff4533", color: "#ff4533" }}>
                <use href="#logo-icon" />
              </svg>
            </div>
            <span className="nav-brand-name">Sky Ignition Labs</span>
          </Link>

          {/* Navigation Links with Accurate Active States */}
          <div className="nav-links-center">
            <Link
              href="/"
              className={`nav-link-item ${isHome ? "active" : ""}`}
            >
              Home
            </Link>
            <Link
              href="/security"
              className={`nav-link-item ${isSecurity ? "active" : ""}`}
            >
              Security &amp; QA
            </Link>
            <Link
              href="/#projects"
              className="nav-link-item"
            >
              Case Studies
            </Link>
            <Link
              href="/#audit"
              className="nav-audit-pill"
            >
              <span className="nav-audit-dot"></span>
              <span>Free 15-Point Audit</span>
            </Link>
          </div>

          {/* Action CTA */}
          <a href="#contact" className="nav-cta-btn">
            <span>Book a call</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            )}
          </button>
        </nav>

        {/* Mobile Dropdown Panel */}
        {isOpen && (
          <div className="mobile-nav-menu">
            <Link
              href="/"
              className={`nav-link-item ${isHome ? "active" : ""}`}
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/security"
              className={`nav-link-item ${isSecurity ? "active" : ""}`}
              onClick={() => setIsOpen(false)}
            >
              Security &amp; QA
            </Link>
            <Link
              href="/#projects"
              className="nav-link-item"
              onClick={() => setIsOpen(false)}
            >
              Case Studies
            </Link>
            <Link
              href="/#audit"
              className="nav-audit-pill w-full justify-center my-1"
              onClick={() => setIsOpen(false)}
            >
              <span className="nav-audit-dot"></span>
              <span>Free 15-Point Audit</span>
            </Link>
            <a href="#contact" className="nav-cta-btn w-full justify-center mt-2" onClick={() => setIsOpen(false)}>
              <span>Book a call</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        )}
      </header>
    </>
  );
}
