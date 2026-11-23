"use client";

import { useState } from "react";
import Link from "next/link";
import { SvgSprites, Navbar, Footer, ChatWidget } from "@/components";

const SERVICES = [
  {
    number: "01",
    tag: "Click & Convert",
    turnaround: "3-5 Day Build",
    title: "High-Converting Web Experiences & UI/UX",
    pitch:
      "Precision-engineered web builds with tactile micro-interactions and sub-second loading that guide visitors straight to action.",
    stack: ["Next.js 16", "React", "Tailwind CSS", "Framer Motion", "Core Web Vitals"],
    scopeIncludes: [
      "Figma-to-Code with 100% pixel fidelity",
      "98+ Google PageSpeed mobile score baseline",
      "Dynamic lead capture & booking form integration",
      "On-page semantic SEO and metadata structure"
    ],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="2.5" y="3.5" width="19" height="15" rx="3" stroke="#ffffff" strokeOpacity="0.9" strokeWidth="1.5" fill="rgba(255,255,255,0.03)" />
        <line x1="2.5" y1="8" x2="21.5" y2="8" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
        <circle cx="5.5" cy="5.75" r="0.85" fill="#ff4533" />
        <circle cx="8" cy="5.75" r="0.85" fill="rgba(255,255,255,0.55)" />
        <rect x="5.5" y="10.5" width="6.5" height="5" rx="1.2" fill="rgba(255,69,51,0.16)" stroke="#ff4533" strokeWidth="1.3" />
        <line x1="14.5" y1="11.5" x2="18.5" y2="11.5" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="14.5" y1="14.5" x2="17" y2="14.5" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M16.5 15.5L21 17.3L18.8 18.4L17.9 20.8L16.5 15.5Z" fill="#ff4533" stroke="#ffffff" strokeWidth="1.1" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "02",
    tag: "High-Margin Upsell",
    turnaround: "4-7 Day Sprint",
    title: "AI Agents, Voice Systems & CRM Automation",
    pitch:
      "Capture, qualify, and book leads 24/7 without manual staff overhead. The single highest-margin upsell for your agency clients.",
    stack: ["OpenAI / Gemini", "Voice AI (Vapi)", "GoHighLevel", "n8n / Webhooks"],
    scopeIncludes: [
      "Custom conversational chat and voice intake bots",
      "Multi-step automated follow-up sequences (SMS/Email)",
      "Two-way GoHighLevel calendar and pipeline sync",
      "Prompt-injection hardening and guardrail testing"
    ],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2.5V5.5M12 18.5V21.5M2.5 12H5.5M18.5 12H21.5" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="12" cy="2.5" r="1.2" fill="#ffffff" />
        <circle cx="12" cy="21.5" r="1.2" fill="#ffffff" />
        <circle cx="2.5" cy="12" r="1.2" fill="#ff4533" />
        <circle cx="21.5" cy="12" r="1.2" fill="#ff4533" />
        <rect x="5.5" y="5.5" width="13" height="13" rx="3.5" fill="rgba(255,255,255,0.04)" stroke="#ffffff" strokeOpacity="0.92" strokeWidth="1.5" />
        <line x1="9" y1="10.5" x2="9" y2="13.5" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="12" y1="8.5" x2="12" y2="15.5" stroke="#ff4533" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="15" y1="10.5" x2="15" y2="13.5" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "03",
    tag: "Full-Stack Custom",
    turnaround: "1-3 Week Build",
    title: "Custom Software, Portals & Mobile Frontends",
    pitch:
      "When off-the-shelf SaaS breaks down, we engineer tailored dashboards, client portals, and multi-tenant applications fitted to exact operations.",
    stack: ["Node.js", "PostgreSQL", "MongoDB", "Stripe Connect", "REST / GraphQL"],
    scopeIncludes: [
      "Role-based client, staff, and admin dashboards (RBAC)",
      "Secure payment, invoicing, and subscription gateways",
      "Third-party API, CRM, and ERP data synchronizations",
      "Responsive cross-device web and PWA frontends"
    ],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="2.5" y="3.5" width="14.5" height="13" rx="2.5" fill="rgba(255,255,255,0.03)" stroke="#ffffff" strokeOpacity="0.9" strokeWidth="1.5" />
        <line x1="6" y1="7.5" x2="10" y2="7.5" stroke="#ff4533" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="6" y1="10.5" x2="12.5" y2="10.5" stroke="rgba(255,255,255,0.6)" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="6" y1="13" x2="9.5" y2="13" stroke="rgba(255,255,255,0.35)" strokeWidth="1.4" strokeLinecap="round" />
        <rect x="13.5" y="10" width="8" height="10.5" rx="2.2" fill="#0e0e12" stroke="#ff4533" strokeWidth="1.5" />
        <line x1="16" y1="13.2" x2="19" y2="13.2" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="17.5" cy="17.5" r="1" fill="#ff4533" />
      </svg>
    ),
  },
  {
    number: "04",
    tag: "Zero-Risk Delivery",
    turnaround: "48-Hour Audit",
    title: "Audits, Security & White-Glove Deployment",
    pitch:
      "Guarantee every delivery is bulletproof. Comprehensive pre-launch vulnerability scans, speed diagnostics, and locked-down cloud deployment.",
    stack: ["OWASP Standard", "Supabase RLS", "E2E QA", "Vercel / AWS", "CI/CD"],
    scopeIncludes: [
      "Client bundle API key and environment leak inspection",
      "Database Row-Level Security (RLS) permission audits",
      "Core Web Vitals & render-blocking script remediation",
      "Zero-downtime domain DNS and staging handoff"
    ],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2.75L19.5 5.75V11.75C19.5 16.75 16.25 20.35 12 21.75C7.75 20.35 4.5 16.75 4.5 11.75V5.75L12 2.75Z" fill="rgba(255,255,255,0.03)" stroke="#ffffff" strokeOpacity="0.92" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="12" cy="11.75" r="4.2" fill="rgba(255,69,51,0.14)" stroke="#ff4533" strokeWidth="1.4" />
        <path d="M10.2 11.8L11.45 13.05L14 10.5" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "05",
    tag: "Codebase Rescue",
    turnaround: "2-5 Day Rescue",
    title: "Vibe Code Clean Up & Prototype Refactoring",
    pitch:
      "Rescuing messy, fragile AI-generated prototypes. We untangle bloated monolithic files into clean, maintainable, production-ready code.",
    stack: ["TypeScript", "Zod Schemas", "Modular React", "State Decoupling"],
    scopeIncludes: [
      "Deconstructing 1,000+ line components into atomic units",
      "Eliminating memory leaks, hydration bugs, and silent crashes",
      "Strict TypeScript typing & Zod input validation schemas",
      "Clean Git history and documentation for client handover"
    ],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M7.5 7.5L3 12L7.5 16.5" stroke="#ffffff" strokeOpacity="0.92" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16.5 7.5L21 12L16.5 16.5" stroke="#ffffff" strokeOpacity="0.92" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="14" y1="4.5" x2="10" y2="19.5" stroke="#ff4533" strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="14" cy="4.5" r="1.4" fill="#ffffff" stroke="#ff4533" strokeWidth="1.2" />
        <circle cx="10" cy="19.5" r="1.4" fill="#ff4533" />
      </svg>
    ),
  },
  {
    number: "06",
    tag: "Tech Modernization",
    turnaround: "5-10 Day Migration",
    title: "Legacy to Modern Architecture Migrations",
    pitch:
      "Modernizing slow, plugin-bloated WordPress, Shopify, and PHP sites into hyper-fast Next.js, Headless commerce, and edge-hosted stacks.",
    stack: ["WordPress -> Next.js", "Headless Shopify", "Sanity / Strapi", "301 SEO Map"],
    scopeIncludes: [
      "100% preservation of search rankings & 301 redirect map",
      "Customer accounts, order records, and product DB transfer",
      "Sub-second load times eliminating expensive plugin bloat",
      "Modern headless checkout and instant inventory syncing"
    ],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="2.5" y="3.5" width="7.5" height="7.5" rx="2" stroke="rgba(255,255,255,0.42)" strokeWidth="1.4" strokeDasharray="2.2 2.2" />
        <rect x="12.5" y="11.5" width="9" height="9" rx="2.4" fill="rgba(255,69,51,0.14)" stroke="#ffffff" strokeOpacity="0.95" strokeWidth="1.5" />
        <rect x="15.2" y="14.2" width="3.6" height="3.6" rx="0.9" fill="#ff4533" />
        <path d="M7.5 14.5C7.5 16.5 8.8 17.5 11.2 17.5" stroke="#ff4533" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M13 5.5H17.5C18.6 5.5 19.5 6.4 19.5 7.5V9" stroke="#ff4533" strokeWidth="1.5" strokeLinecap="round" />
        <polyline points="17.5 7.5 19.5 9.5 21.5 7.5" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function ServicesPage() {
  const [styleVariation, setStyleVariation] = useState("editorial-grid"); // "editorial-grid" | "monolith-ledger" | "studio-specs"

  return (
    <>
      <SvgSprites />
      <Navbar />

      <main className="services-page">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              .services-page {
                background: #000000;
                color: #ffffff;
                font-family: var(--font-main), 'Satoshi', sans-serif;
                min-height: 100vh;
                padding-top: 136px;
                padding-bottom: 110px;
                position: relative;
                overflow: hidden;
              }
              .services-container {
                max-width: 1240px;
                margin: 0 auto;
                padding: 0 24px;
                position: relative;
                z-index: 2;
              }

              /* Hero */
              .services-hero {
                text-align: center;
                max-width: 820px;
                margin: 0 auto 36px;
              }
              .services-hero .badge {
                margin-bottom: 16px;
              }
              .services-h1 {
                font-size: clamp(34px, 4.8vw, 58px);
                font-weight: 600;
                letter-spacing: -0.035em;
                line-height: 1.1;
                color: #ffffff;
                margin: 0 0 16px 0;
              }
              .services-h1 .serif {
                font-family: var(--font-serif), 'Instrument Serif', serif;
                font-style: italic;
                font-weight: 400;
              }
              .services-lead {
                font-size: 16px;
                line-height: 1.65;
                color: rgba(255, 255, 255, 0.62);
                margin: 0;
              }

              /* Variation Switcher Pill */
              .svc-style-bar {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 8px;
                margin: 0 auto 52px;
              }
              .svc-style-lbl {
                font-family: monospace;
                font-size: 11px;
                letter-spacing: 0.08em;
                text-transform: uppercase;
                color: rgba(255, 255, 255, 0.42);
              }
              .svc-style-group {
                display: inline-flex;
                align-items: center;
                gap: 4px;
                padding: 5px;
                border-radius: 999px;
                background: rgba(255, 255, 255, 0.03);
                border: 1px solid rgba(255, 255, 255, 0.09);
                backdrop-filter: blur(14px);
              }
              .svc-style-btn {
                padding: 8px 18px;
                border-radius: 999px;
                border: 1px solid transparent;
                background: transparent;
                font-size: 13px;
                font-weight: 500;
                color: rgba(255, 255, 255, 0.65);
                cursor: pointer;
                transition: all 0.2s ease;
              }
              .svc-style-btn:hover {
                color: #ffffff;
              }
              .svc-style-btn.active {
                background: rgba(255, 255, 255, 0.08);
                border-color: rgba(255, 255, 255, 0.14);
                color: #ffffff;
                font-weight: 600;
              }

              /* ========================================================
                 VARIATION A: EDITORIAL ARCHITECTURAL GRID (Ultra-Clean)
                 ======================================================== */
              .var-a-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 24px;
              }
              .var-a-card {
                background: linear-gradient(180deg, rgba(16, 16, 20, 0.85) 0%, rgba(9, 9, 12, 0.95) 100%);
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 20px;
                padding: 28px 26px 24px;
                display: flex;
                flex-direction: column;
                transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
                position: relative;
              }
              .var-a-card:hover {
                transform: translateY(-4px);
                border-color: rgba(255, 255, 255, 0.18);
                box-shadow: 0 20px 48px rgba(0, 0, 0, 0.7);
              }
              .var-a-card::before {
                content: "";
                position: absolute;
                top: 0;
                left: 24px;
                right: 24px;
                height: 1px;
                background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.15) 50%, transparent 100%);
              }
              .var-a-top {
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-bottom: 20px;
              }
              .var-a-icon {
                width: 44px;
                height: 44px;
                border-radius: 12px;
                background: linear-gradient(145deg, rgba(255, 255, 255, 0.07) 0%, rgba(255, 255, 255, 0.02) 100%);
                border: 1px solid rgba(255, 255, 255, 0.12);
                box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14);
                display: flex;
                align-items: center;
                justify-content: center;
              }
              .var-a-idx {
                font-family: monospace;
                font-size: 11.5px;
                color: rgba(255, 255, 255, 0.4);
                letter-spacing: 0.06em;
              }
              .var-a-tag {
                font-size: 10px;
                font-weight: 600;
                text-transform: uppercase;
                letter-spacing: 0.05em;
                color: #ff6b5b;
                background: rgba(255, 69, 51, 0.1);
                border: 1px solid rgba(255, 69, 51, 0.28);
                padding: 4px 9px;
                border-radius: 999px;
                display: inline-block;
                margin-bottom: 12px;
              }
              .var-a-title {
                font-size: 19px;
                font-weight: 600;
                letter-spacing: -0.025em;
                line-height: 1.3;
                color: #ffffff;
                margin: 0 0 10px 0;
              }
              .var-a-pitch {
                font-size: 13.8px;
                line-height: 1.58;
                color: rgba(255, 255, 255, 0.6);
                margin: 0 0 20px 0;
              }
              .var-a-list {
                display: flex;
                flex-direction: column;
                gap: 9px;
                padding-top: 16px;
                border-top: 1px solid rgba(255, 255, 255, 0.07);
                margin-bottom: 22px;
              }
              .var-a-item {
                display: flex;
                align-items: flex-start;
                gap: 9px;
                font-size: 12.8px;
                line-height: 1.45;
                color: rgba(255, 255, 255, 0.76);
              }
              .var-a-check {
                color: #ff4533;
                font-size: 13px;
                line-height: 1;
                margin-top: 2px;
                flex-shrink: 0;
              }
              .var-a-footer {
                margin-top: auto;
                padding-top: 16px;
                border-top: 1px dashed rgba(255, 255, 255, 0.08);
                display: flex;
                align-items: center;
                justify-content: space-between;
              }
              .var-a-turnaround {
                font-family: monospace;
                font-size: 11px;
                color: #34d399;
                display: inline-flex;
                align-items: center;
                gap: 5px;
              }
              .var-a-turnaround::before {
                content: "";
                width: 5px;
                height: 5px;
                border-radius: 50%;
                background: #34d399;
              }
              .var-a-link {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                font-size: 13px;
                font-weight: 600;
                color: #ff4533;
                text-decoration: none;
                transition: color 0.2s ease;
              }
              .var-a-link span.underline-text {
                border-bottom: 1.5px solid rgba(255, 69, 51, 0.65);
                padding-bottom: 1px;
              }
              .var-a-link:hover {
                color: #ff6756;
              }
              .var-a-link:hover span.underline-text {
                border-color: #ff6756;
              }

              /* ========================================================
                 VARIATION B: MONOLITH HORIZONTAL LEDGER (Corporate Studio)
                 ======================================================== */
              .var-b-ledger {
                display: flex;
                flex-direction: column;
                border-top: 1px solid rgba(255, 255, 255, 0.1);
              }
              .var-b-row {
                display: grid;
                grid-template-columns: 80px 1.2fr 1.6fr 170px;
                align-items: center;
                gap: 28px;
                padding: 32px 18px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                transition: background 0.25s ease;
              }
              .var-b-row:hover {
                background: rgba(255, 255, 255, 0.02);
              }
              .var-b-idx {
                font-family: var(--font-serif), 'Instrument Serif', serif;
                font-style: italic;
                font-size: 34px;
                color: rgba(255, 255, 255, 0.35);
              }
              .var-b-row:hover .var-b-idx {
                color: #ff4533;
              }
              .var-b-title-block {
                display: flex;
                flex-direction: column;
                gap: 6px;
              }
              .var-b-title {
                font-size: 19px;
                font-weight: 600;
                letter-spacing: -0.02em;
                color: #ffffff;
                margin: 0;
              }
              .var-b-pitch {
                font-size: 13.5px;
                line-height: 1.55;
                color: rgba(255, 255, 255, 0.55);
                margin: 0;
              }
              .var-b-scope-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 8px 14px;
              }
              .var-b-scope-item {
                font-size: 12.5px;
                line-height: 1.45;
                color: rgba(255, 255, 255, 0.72);
                display: flex;
                align-items: baseline;
                gap: 6px;
              }
              .var-b-bullet {
                color: #ff4533;
                font-size: 11px;
              }
              .var-b-right {
                display: flex;
                flex-direction: column;
                align-items: flex-end;
                gap: 10px;
              }

              /* ========================================================
                 VARIATION C: STUDIO SPECIFICATION DOSSIER (2-Col Clean)
                 ======================================================== */
              .var-c-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 24px;
              }
              .var-c-card {
                background: #09090c;
                border: 1px solid rgba(255, 255, 255, 0.09);
                border-radius: 22px;
                padding: 30px;
                display: flex;
                flex-direction: column;
                transition: transform 0.25s ease, border-color 0.25s ease;
              }
              .var-c-card:hover {
                transform: translateY(-3px);
                border-color: rgba(255, 255, 255, 0.18);
              }
              .var-c-meta-bar {
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-bottom: 20px;
              }
              .var-c-meta-left {
                display: flex;
                align-items: center;
                gap: 12px;
              }
              .var-c-title {
                font-size: 21px;
                font-weight: 600;
                letter-spacing: -0.025em;
                line-height: 1.3;
                color: #ffffff;
                margin: 0 0 10px 0;
              }
              .var-c-pitch {
                font-size: 14.5px;
                line-height: 1.6;
                color: rgba(255, 255, 255, 0.62);
                margin: 0 0 22px 0;
              }
              .var-c-specs-box {
                background: rgba(255, 255, 255, 0.025);
                border: 1px solid rgba(255, 255, 255, 0.07);
                border-radius: 14px;
                padding: 16px 18px;
                margin-bottom: 22px;
              }
              .var-c-specs-header {
                font-family: monospace;
                font-size: 10.5px;
                letter-spacing: 0.08em;
                text-transform: uppercase;
                color: rgba(255, 255, 255, 0.42);
                margin-bottom: 10px;
              }
              .var-c-specs-list {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 10px 14px;
              }
              .var-c-spec-line {
                font-size: 12.8px;
                color: rgba(255, 255, 255, 0.78);
                display: flex;
                align-items: flex-start;
                gap: 7px;
              }
              .var-c-footer {
                margin-top: auto;
                padding-top: 16px;
                border-top: 1px solid rgba(255, 255, 255, 0.08);
                display: flex;
                align-items: center;
                justify-content: space-between;
              }
              .var-c-stack {
                display: flex;
                flex-wrap: wrap;
                gap: 6px;
              }
              .var-c-stack-chip {
                font-family: monospace;
                font-size: 11px;
                color: rgba(255, 255, 255, 0.55);
                background: rgba(255, 255, 255, 0.03);
                border: 1px solid rgba(255, 255, 255, 0.06);
                padding: 3px 8px;
                border-radius: 6px;
              }

              /* Bottom CTA Banner */
              .services-cta-banner {
                margin: 68px auto 0;
                padding: 48px 32px;
                background: radial-gradient(420px 240px at 50% 0%, rgba(255, 69, 51, 0.13) 0%, transparent 100%), #0c0c0e;
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 24px;
                text-align: center;
              }
              .services-cta-banner h3 {
                font-size: clamp(24px, 3.2vw, 36px);
                font-weight: 600;
                letter-spacing: -0.025em;
                color: #ffffff;
                margin: 0 0 12px 0;
              }
              .services-cta-banner p {
                font-size: 15px;
                line-height: 1.6;
                color: rgba(255, 255, 255, 0.65);
                max-width: 580px;
                margin: 0 auto 26px;
              }
              .services-cta-btn {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                background: #ff4533;
                color: #ffffff;
                font-size: 14.5px;
                font-weight: 600;
                padding: 13px 26px;
                border-radius: 11px;
                text-decoration: none;
                transition: background 0.2s ease, transform 0.2s ease;
              }
              .services-cta-btn:hover {
                background: #e03a29;
                transform: translateY(-2px);
              }

              @media (max-width: 1080px) {
                .var-a-grid {
                  grid-template-columns: repeat(2, 1fr);
                }
                .var-b-row {
                  grid-template-columns: 1fr;
                  gap: 16px;
                }
                .var-b-right {
                  align-items: flex-start;
                }
              }
              @media (max-width: 720px) {
                .var-a-grid,
                .var-c-grid {
                  grid-template-columns: 1fr;
                }
                .var-b-scope-grid,
                .var-c-specs-list {
                  grid-template-columns: 1fr;
                }
                .services-page {
                  padding-top: 116px;
                  padding-bottom: 80px;
                }
              }
            `,
          }}
        />

        {/* Subtle Ambient Spinning Orb Behind Top Header */}
        <div
          className="glow-box"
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

        <div className="services-container">
          <div className="services-hero">
            <span className="badge">FULL-SPECTRUM ENGINEERING</span>
            <h1 className="services-h1">
              End-to-End Fulfillment Built to{" "}
              <span className="serif">Scale &amp; Convert.</span>
            </h1>
            <p className="services-lead">
              From pixel-perfect custom web builds and autonomous AI agents to codebase cleanups and legacy migrations, we handle every layer under your agency brand.
            </p>
          </div>

          {/* Design Style Variation Pill Bar */}
          <div className="svc-style-bar">
            <span className="svc-style-lbl">Design Variations</span>
            <div className="svc-style-group" role="tablist">
              <button
                type="button"
                onClick={() => setStyleVariation("editorial-grid")}
                className={`svc-style-btn ${styleVariation === "editorial-grid" ? "active" : ""}`}
              >
                Variation 1: Clean Editorial 3x2 Grid
              </button>
              <button
                type="button"
                onClick={() => setStyleVariation("studio-specs")}
                className={`svc-style-btn ${styleVariation === "studio-specs" ? "active" : ""}`}
              >
                Variation 2: Studio Blueprint 2-Col
              </button>
              <button
                type="button"
                onClick={() => setStyleVariation("monolith-ledger")}
                className={`svc-style-btn ${styleVariation === "monolith-ledger" ? "active" : ""}`}
              >
                Variation 3: Monolith Ledger Rows
              </button>
            </div>
          </div>

          {/* ========================================================
             VARIATION 1: CLEAN EDITORIAL 3x2 GRID
             ======================================================== */}
          {styleVariation === "editorial-grid" && (
            <div className="var-a-grid">
              {SERVICES.map((s) => (
                <article key={s.number} className="var-a-card">
                  <div className="var-a-top">
                    <div className="var-a-icon">{s.icon}</div>
                    <span className="var-a-idx">{s.number} // 06</span>
                  </div>

                  <div>
                    <span className="var-a-tag">{s.tag}</span>
                    <h2 className="var-a-title">{s.title}</h2>
                    <p className="var-a-pitch">{s.pitch}</p>
                  </div>

                  <div className="var-a-list">
                    {s.scopeIncludes.map((point, i) => (
                      <div key={i} className="var-a-item">
                        <span className="var-a-check">✓</span>
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>

                  <div className="var-a-footer">
                    <span className="var-a-turnaround">{s.turnaround}</span>
                    <Link href="/#contact" className="var-a-link">
                      <span className="underline-text">Scope service</span>
                      <span>→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* ========================================================
             VARIATION 2: STUDIO BLUEPRINT 2-COLUMN DOSSIER
             ======================================================== */}
          {styleVariation === "studio-specs" && (
            <div className="var-c-grid">
              {SERVICES.map((s) => (
                <article key={s.number} className="var-c-card">
                  <div className="var-c-meta-bar">
                    <div className="var-c-meta-left">
                      <div className="var-a-icon">{s.icon}</div>
                      <div>
                        <div style={{ fontFamily: "monospace", fontSize: "11px", color: "rgba(255,255,255,0.45)" }}>
                          SPEC // {s.number}
                        </div>
                        <div style={{ fontSize: "11px", fontWeight: 600, color: "#ff4533", textTransform: "uppercase" }}>
                          {s.tag}
                        </div>
                      </div>
                    </div>
                    <span className="var-a-turnaround">{s.turnaround}</span>
                  </div>

                  <h2 className="var-c-title">{s.title}</h2>
                  <p className="var-c-pitch">{s.pitch}</p>

                  <div className="var-c-specs-box">
                    <div className="var-c-specs-header">CORE SCOPE DELIVERABLES</div>
                    <div className="var-c-specs-list">
                      {s.scopeIncludes.map((point, i) => (
                        <div key={i} className="var-c-spec-line">
                          <span style={{ color: "#ff4533", fontWeight: 700 }}>•</span>
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="var-c-footer">
                    <div className="var-c-stack">
                      {s.stack.map((tech, i) => (
                        <span key={i} className="var-c-stack-chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link href="/#contact" className="var-a-link">
                      <span className="underline-text">Scope service</span>
                      <span>→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* ========================================================
             VARIATION 3: MONOLITH LEDGER ROWS
             ======================================================== */}
          {styleVariation === "monolith-ledger" && (
            <div className="var-b-ledger">
              {SERVICES.map((s) => (
                <div key={s.number} className="var-b-row">
                  <div className="var-b-idx">{s.number}</div>

                  <div className="var-b-title-block">
                    <span style={{ fontSize: "10.5px", fontWeight: 600, color: "#ff4533", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                      {s.tag}
                    </span>
                    <h2 className="var-b-title">{s.title}</h2>
                    <p className="var-b-pitch">{s.pitch}</p>
                  </div>

                  <div className="var-b-scope-grid">
                    {s.scopeIncludes.map((point, i) => (
                      <div key={i} className="var-b-scope-item">
                        <span className="var-b-bullet">✓</span>
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>

                  <div className="var-b-right">
                    <span className="var-a-turnaround">{s.turnaround}</span>
                    <Link href="/#contact" className="var-a-link">
                      <span className="underline-text">Scope service</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bottom CTA Banner */}
          <div className="services-cta-banner">
            <h3>Have a Complex Client Project in Mind?</h3>
            <p>
              Send us the scope or Figma link. We will provide a fixed wholesale quote, 3 to 5 day delivery window, and complete white-label confidentiality.
            </p>
            <Link href="/#contact" className="services-cta-btn">
              <span>Book a 15-Minute Partner Call</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <ChatWidget />
    </>
  );
}
