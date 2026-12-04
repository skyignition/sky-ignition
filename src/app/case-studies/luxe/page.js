import CaseStudyLayout, {
  CaseStudyIntro,
  CaseStudyVision,
  CaseStudyDesignSystem,
} from "@/components/case-studies/CaseStudyLayout";

export const metadata = {
  title: "Luxe Studio Case Study | Sky Ignition Labs",
  description:
    "Built in-house as a UI and engineering concept for interior design studios and architectural practices.",
};

const GALLERY_IMAGES = [
  {
    src: "/images/luxe1.png",
    title: "Luxe Studio - Interior Architecture Showcase",
    caption:
      "Bespoke architectural portfolio pairing #d4af37 premium gold accents with #0f0f0f obsidian dark surfaces.",
  },
  {
    src: "/images/luxe2.png",
    title: "Interactive Renovation Before & After",
    caption:
      "High-definition interior photography and interactive project comparison views.",
  },
  {
    src: "/images/luxe3.png",
    title: "Curated Project Archive & Studio Inquiry",
    caption:
      "Filterable interior design archive and multi-office consultation flow.",
  },
];

const SWATCHES = [
  {
    name: "LUXE GOLD",
    role: "// PRIMARY BRAND ACCENT",
    color: "#d4af37",
    description:
      "A muted gold accent used sparingly for key headings, active states, and subtle highlights without competing with interior photography.",
    hex: "#D4AF37",
    rgb: "rgb(212, 175, 55)",
    hsl: "hsl(46, 65%, 52%)",
    applications: "Typography emphasis, active states, and key brand accents.",
  },
  {
    name: "OBSIDIAN DARK",
    role: "// LAYOUT SCAFFOLD BASE",
    color: "#0f0f0f",
    border: "1px solid rgba(255, 255, 255, 0.16)",
    description:
      "A deep near-black background that anchors the dark-mode layout, letting room photography, textures, and lighting stand out cleanly.",
    hex: "#0F0F0F",
    rgb: "rgb(15, 15, 15)",
    hsl: "hsl(0, 0%, 6%)",
    applications:
      "Primary page canvas, structural cards, and dark layout containers.",
  },
  {
    name: "CONTRAST OFF-WHITE",
    role: "// SECONDARY CONTRAST ACCENT",
    color: "#ebebeb",
    description:
      "A soft off-white used for body copy and thin structural dividers, keeping text comfortable to read without the harsh glare of pure white.",
    hex: "#EBEBEB",
    rgb: "rgb(235, 235, 235)",
    hsl: "hsl(0, 0%, 92%)",
    applications: "Body copy, secondary labels",
  },
];

export default function LuxeCaseStudyPage() {
  return (
    <CaseStudyLayout
      currentSlug="/case-studies/luxe"
      themeVars={{
        "--cs-bg": "#0f0f0f",
        "--cs-text": "#ebebeb",
        "--cs-surface": "#0a0a0a",
        "--cs-surface-2": "#0f0f0f",
        "--cs-accent": "#d4af37",
        "--cs-accent-rgb": "212, 175, 55",
        "--cs-accent-hover-text": "#0f0f0f",
      }}
      heroVideo={{
        src: "/videos/luxe.mp4",
        fallbackImage: "/images/luxe1.png",
        alt: "Luxe Studio Interior Architecture",
      }}
      galleryImages={GALLERY_IMAGES}
    >
      <CaseStudyIntro
        kicker="CONCEPT BUILD • INTERIOR DESIGN PORTFOLIO"
        title="Luxe Studio"
        description="Built in-house as a UI and engineering concept for interior design studios and architectural practices, showing how we frame full-bleed project galleries without cluttered templates."
      />

      <CaseStudyVision
        kicker="THE CONCEPT"
        title="AN EDITORIAL PORTFOLIO FOR INTERIOR DESIGN STUDIOS."
        body="We built Luxe Studio as an in-house concept for interior designers and architectural studios. Too many design firms rely on dated templates that cramp their photography and fail to reflect the quality of their finished spaces. We designed a clean, dark-mode portfolio on a #0F0F0F near-black canvas with #D4AF37 gold accents and #EBEBEB off-white typography, putting room photography, materials, and project details front and center."
      />

      <CaseStudyDesignSystem swatches={SWATCHES} />
    </CaseStudyLayout>
  );
}
