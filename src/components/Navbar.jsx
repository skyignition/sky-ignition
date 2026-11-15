"use client";

import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="nav-wrap">
        <nav className="nav">
          <a href="#hero" aria-label="Home" className="flex items-center">
            <svg width="28" height="28">
              <use href="#logo-icon" />
            </svg>
          </a>
          <div className="nav-links">
            <a href="#about-us">About</a>
            <a href="#results">Results</a>
            <a href="#process">Process</a>
            <a href="#comparison">Why Us</a>
            <a href="#faq">FAQ</a>
          </div>
          <a href="#contact" className="btn btn-primary btn-sm desktop-cta">
            Book a call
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
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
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
            <a href="#about-us" onClick={() => setIsOpen(false)}>About</a>
            <a href="#results" onClick={() => setIsOpen(false)}>Results</a>
            <a href="#process" onClick={() => setIsOpen(false)}>Process</a>
            <a href="#comparison" onClick={() => setIsOpen(false)}>Why Us</a>
            <a href="#faq" onClick={() => setIsOpen(false)}>FAQ</a>
            <a href="#contact" className="btn btn-primary btn-sm w-full mt-2" onClick={() => setIsOpen(false)}>
              Book a call
            </a>
          </div>
        )}
      </header>
    </>
  );
}
