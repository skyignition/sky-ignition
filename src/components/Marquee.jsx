export default function Marquee() {
  const techLogos = [
    {
      name: "GitHub",
      svg: (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      ),
    },
    {
      name: "n8n",
      svg: (
        <svg viewBox="0 0 140 38" height="30" fill="currentColor">
          <circle cx="16" cy="19" r="10" fill="none" stroke="currentColor" strokeWidth="3" />
          <circle cx="38" cy="19" r="6" fill="currentColor" />
          <path d="M16 19 L38 19" stroke="currentColor" strokeWidth="3" />
          <text x="56" y="27" fill="currentColor" fontFamily="Satoshi, sans-serif" fontWeight="800" fontSize="23" letterSpacing="-0.04em">
            n8n
          </text>
        </svg>
      ),
    },
    {
      name: "GoHighLevel",
      svg: (
        <svg viewBox="0 0 160 38" height="30" fill="currentColor">
          <g transform="translate(0, 4)">
            <rect x="2" y="16" width="6" height="12" rx="2" fill="currentColor" opacity="0.6" />
            <rect x="11" y="9" width="6" height="19" rx="2" fill="currentColor" opacity="0.8" />
            <rect x="20" y="2" width="6" height="26" rx="2" fill="#ff4533" />
          </g>
          <text x="36" y="26" fill="currentColor" fontFamily="Satoshi, sans-serif" fontWeight="800" fontSize="20" letterSpacing="-0.03em">
            GHL
          </text>
        </svg>
      ),
    },
    {
      name: "Next.js",
      svg: (
        <svg viewBox="0 0 180 38" height="28" fill="currentColor">
          <circle cx="18" cy="19" r="14" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <path d="M12 27V11l15 17.5V11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="42" y="26" fill="currentColor" fontFamily="Satoshi, sans-serif" fontWeight="700" fontSize="21" letterSpacing="-0.03em">
            Next.js
          </text>
        </svg>
      ),
    },
    {
      name: "Supabase",
      svg: (
        <svg viewBox="0 0 170 38" height="28" fill="currentColor">
          <path
            d="M17.5 2L4 18.5h12L14.5 32 28 15.5H16L17.5 2z"
            fill="currentColor"
            opacity="0.9"
          />
          <text x="38" y="25" fill="currentColor" fontFamily="Satoshi, sans-serif" fontWeight="700" fontSize="20" letterSpacing="-0.03em">
            Supabase
          </text>
        </svg>
      ),
    },
    {
      name: "Stripe",
      svg: (
        <svg viewBox="0 0 130 38" height="28" fill="currentColor">
          <text x="4" y="26" fill="currentColor" fontFamily="Satoshi, sans-serif" fontWeight="800" fontSize="26" letterSpacing="-0.04em">
            stripe
          </text>
        </svg>
      ),
    },
    {
      name: "OpenAI",
      svg: (
        <svg viewBox="0 0 150 38" height="28" fill="currentColor">
          <circle cx="16" cy="19" r="12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="6 3" />
          <circle cx="16" cy="19" r="4" fill="currentColor" />
          <text x="38" y="25" fill="currentColor" fontFamily="Satoshi, sans-serif" fontWeight="700" fontSize="20" letterSpacing="-0.03em">
            OpenAI
          </text>
        </svg>
      ),
    },
    {
      name: "PostgreSQL",
      svg: (
        <svg viewBox="0 0 170 38" height="28" fill="currentColor">
          <ellipse cx="16" cy="19" rx="12" ry="13" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <path d="M10 16c2-4 10-4 12 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <text x="38" y="25" fill="currentColor" fontFamily="Satoshi, sans-serif" fontWeight="700" fontSize="20" letterSpacing="-0.03em">
            Postgres
          </text>
        </svg>
      ),
    },
  ];

  return (
    <div className="marquee-sec">
      <p className="marquee-title">Powered by industry-standard modern technology:</p>
      <div className="marquee-mask">
        <div className="marquee-track">
          {techLogos.map((tech, idx) => (
            <div
              key={`tech-1-${idx}`}
              className="flex items-center gap-2.5 opacity-80 transition-opacity duration-200 hover:opacity-100 cursor-pointer"
              title={tech.name}
            >
              {tech.svg}
            </div>
          ))}
          {/* Duplicate set for endless smooth loop */}
          {techLogos.map((tech, idx) => (
            <div
              key={`tech-2-${idx}`}
              className="flex items-center gap-2.5 opacity-80 transition-opacity duration-200 hover:opacity-100 cursor-pointer"
              title={tech.name}
            >
              {tech.svg}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
