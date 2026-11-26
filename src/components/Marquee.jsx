export default function Marquee() {
  const techLogos = [
    {
      name: "Next.js",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 16V8l9 10V8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      name: "React.js",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
        </svg>
      ),
    },
    {
      name: "TypeScript",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 11h5M10.5 11v6M17.5 12.5c-.5-.8-2.5-.8-2.5.5s2.5.8 2.5 2.5-2 1.5-2.8.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      name: "JavaScript (ES6+)",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M11 11v4.5a1.5 1.5 0 0 1-3 0M17.5 12c-.5-.8-2.5-.8-2.5.5s2.5.8 2.5 2.5-2 1.5-2.8.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      name: "Tailwind CSS",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
        </svg>
      ),
    },
    {
      name: "Framer Motion",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M4 3h16v6h-8L4 3zm0 6h8l8 6H4V9zm0 6h8v6l-8-6z" />
        </svg>
      ),
    },
    {
      name: "Shadcn UI",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <line x1="19" y1="11" x2="11" y2="19" />
          <line x1="17" y1="5" x2="5" y2="17" />
        </svg>
      ),
    },
    {
      name: "Vanilla CSS",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="4 3 20 3 18.5 18 12 21 5.5 18 4 3" />
          <path d="M8 8h8l-.5 4.5-3.5 1-3.5-1-.2-2" />
        </svg>
      ),
    },
    {
      name: "Node.js",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <path d="M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z" />
          <path d="M10 9.5v5l4-2.5-4-2.5z" fill="currentColor" />
        </svg>
      ),
    },
    {
      name: "Express",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 8h6M4 12h5M4 16h6M14 9l6 6M20 9l-6 6" />
        </svg>
      ),
    },
    {
      name: "PostgreSQL",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
          <ellipse cx="12" cy="6" rx="8" ry="3" />
          <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
          <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
        </svg>
      ),
    },
    {
      name: "MongoDB",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2C8 6.5 6.5 10.5 6.5 14a5.5 5.5 0 0 0 11 0C17.5 10.5 16 6.5 12 2z" />
          <line x1="12" y1="12" x2="12" y2="22" />
        </svg>
      ),
    },
    {
      name: "Firebase",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 18L8 4l4 6 4-4 3 12-7 4-7-4z" />
        </svg>
      ),
    },
    {
      name: "GoHighLevel (GHL)",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 15l4-4v8" />
          <path d="M12 11l4-4v12" />
          <path d="M20 7l-3-3-3 3" />
          <path d="M17 4v15" />
        </svg>
      ),
    },
    {
      name: "OpenClaw",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 20c-2-3-2-7 1-11 2-2.5 5-4 8-4-1.5 3-2 6-1 9" />
          <path d="M11 20c-1-2.5-.5-5.5 1.5-8.5 1.5-2 4-3.5 6.5-3.5" />
          <path d="M15 20c0-2 1-4.5 3-6.5" />
        </svg>
      ),
    },
    {
      name: "Claude Code",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <line x1="12" y1="3" x2="12" y2="21" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
          <line x1="18.4" y1="5.6" x2="5.6" y2="18.4" />
          <line x1="8.5" y1="3.7" x2="15.5" y2="20.3" />
          <line x1="3.7" y1="8.5" x2="20.3" y2="15.5" />
        </svg>
      ),
    },
    {
      name: "Gemini",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <path d="M12 2C12 7.523 16.477 12 22 12C16.477 12 12 16.477 12 22C12 16.477 7.523 12 2 12C7.523 12 12 7.523 12 2Z" />
        </svg>
      ),
    },
    {
      name: "Lovable",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ),
    },
    {
      name: "Make",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <rect x="3" y="6" width="4.2" height="13" rx="2.1" transform="rotate(-12 5.1 12.5)" />
          <rect x="10" y="5" width="4.2" height="14" rx="2.1" transform="rotate(-12 12.1 12)" />
          <rect x="17" y="4" width="4.2" height="15" rx="2.1" transform="rotate(-12 19.1 11.5)" />
        </svg>
      ),
    },
    {
      name: "n8n",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="5" cy="12" r="2.5" />
          <circle cx="12" cy="7" r="2.5" />
          <circle cx="12" cy="17" r="2.5" />
          <circle cx="19" cy="12" r="2.5" />
          <path d="M7.2 10.8L9.8 8.2M7.2 13.2L9.8 15.8M14.2 8.2L16.8 10.8M14.2 15.8L16.8 13.2" />
        </svg>
      ),
    },
    {
      name: "OpenAI",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2a4.5 4.5 0 0 0-3.89 2.25L4.5 10.5a4.5 4.5 0 0 0 0 4.5l3.61 6.25a4.5 4.5 0 0 0 3.89 2.25 4.5 4.5 0 0 0 3.89-2.25l3.61-6.25a4.5 4.5 0 0 0 0-4.5L15.89 4.25A4.5 4.5 0 0 0 12 2z" />
          <polygon points="12 8 15.5 10 15.5 14 12 16 8.5 14 8.5 10 12 8" />
        </svg>
      ),
    },
    {
      name: "Zapier",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <line x1="12" y1="3" x2="12" y2="21" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
          <line x1="18.4" y1="5.6" x2="5.6" y2="18.4" />
        </svg>
      ),
    },
    {
      name: "ElevenLabs",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <rect x="7" y="4" width="3.8" height="16" rx="1" />
          <rect x="13.2" y="4" width="3.8" height="16" rx="1" />
        </svg>
      ),
    },
    {
      name: "Replit",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <path d="M4 4.5A1.5 1.5 0 0 1 5.5 3h5A1.5 1.5 0 0 1 12 4.5V9H5.5A1.5 1.5 0 0 1 4 7.5v-3z" />
          <path d="M12 9h6.5A1.5 1.5 0 0 1 20 10.5v3a1.5 1.5 0 0 1-1.5 1.5H12V9z" />
          <path d="M4 16.5A1.5 1.5 0 0 1 5.5 15H12v4.5a1.5 1.5 0 0 1-1.5 1.5h-5A1.5 1.5 0 0 1 4 19.5v-3z" />
        </svg>
      ),
    },
    {
      name: "Custom AI Chat & Voice Agents",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="7" width="16" height="12" rx="4" />
          <line x1="12" y1="3" x2="12" y2="7" />
          <circle cx="9.5" cy="13" r="1.2" fill="currentColor" />
          <circle cx="14.5" cy="13" r="1.2" fill="currentColor" />
        </svg>
      ),
    },
    {
      name: "Webhook Automations",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="6" r="3" />
          <circle cx="18" cy="18" r="3" />
          <line x1="8.7" y1="10.7" x2="15.3" y2="7.3" />
          <line x1="8.7" y1="13.3" x2="15.3" y2="16.7" />
        </svg>
      ),
    },
    {
      name: "Git / GitHub",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      ),
    },
    {
      name: "Vercel",
      svg: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <polygon points="12 3 22 20 2 20 12 3" />
        </svg>
      ),
    },
    {
      name: "Netlify",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 22 12 12 22 2 12 12 2" />
          <line x1="7" y1="12" x2="17" y2="12" />
          <line x1="12" y1="7" x2="12" y2="17" />
        </svg>
      ),
    },
    {
      name: "End-to-End QA",
      svg: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      ),
    },
  ];

  return (
    <div className="marquee-sec">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .marquee-track {
              display: flex !important;
              flex-wrap: nowrap !important;
              align-items: center !important;
              gap: 44px !important;
              width: max-content !important;
              white-space: nowrap !important;
              animation: scrollX 95s linear infinite !important;
            }
            .marquee-logo-item {
              display: inline-flex !important;
              flex-wrap: nowrap !important;
              align-items: center !important;
              gap: 10px !important;
              white-space: nowrap !important;
              opacity: 0.78;
              transition: opacity 0.2s ease;
              cursor: default;
              flex-shrink: 0 !important;
            }
            .marquee-logo-item:hover {
              opacity: 1;
            }
            .marquee-logo-label {
              font-family: var(--font-main), 'Satoshi', sans-serif;
              font-size: 16px;
              font-weight: 600;
              letter-spacing: -0.02em;
              color: #ffffff;
              white-space: nowrap !important;
            }
            @media (max-width: 640px) {
              .marquee-sec {
                padding: 28px 0 84px !important;
              }
              .marquee-title {
                font-size: 12.5px !important;
                margin-bottom: 20px !important;
              }
              .marquee-track {
                gap: 24px !important;
                animation: scrollX 100s linear infinite !important;
              }
              .marquee-logo-item {
                gap: 8px !important;
              }
              .marquee-logo-item svg {
                width: 20px !important;
                height: 20px !important;
              }
              .marquee-logo-label {
                font-size: 15px !important;
              }
            }
          `,
        }}
      />
      <p className="marquee-title">Powered by industry-standard modern technology:</p>
      <div className="marquee-mask">
        <div className="marquee-track">
          {techLogos.map((tech, idx) => (
            <div key={`tech-1-${idx}`} className="marquee-logo-item" title={tech.name}>
              {tech.svg}
              <span className="marquee-logo-label">{tech.name}</span>
            </div>
          ))}
          {/* Duplicate set for endless smooth loop */}
          {techLogos.map((tech, idx) => (
            <div key={`tech-2-${idx}`} className="marquee-logo-item" title={tech.name}>
              {tech.svg}
              <span className="marquee-logo-label">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
