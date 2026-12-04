import CaseStudyLayout, {
  CaseStudySplit,
  CaseStudyHighlights,
  CaseStudyDesignSystem,
} from "@/components/case-studies/CaseStudyLayout";
import { buildPageMetadata, buildCaseStudySchema } from "@/lib/schema";

const DESCRIPTION =
  "Full-stack German student job marketplace built with Next.js and Supabase featuring 1-click Google OAuth, direct CV applications, and real-time admin sync.";

export const metadata = buildPageMetadata({
  title: "Job-Venture Full-Stack Portal",
  description: DESCRIPTION,
  path: "/case-studies/job-venture",
  ogImage: "/images/job-venture-1.png",
  ogImageAlt: "Job-Venture Full-Stack Student Job Portal in Germany",
});

const SCHEMA = buildCaseStudySchema({
  name: "Job-Venture — Full-Stack Student Job Portal",
  description: DESCRIPTION,
  slug: "job-venture",
  image: "/images/job-venture-1.png",
  industry: "Recruitment & Student Talent Marketplace",
  keywords: "Next.js, Supabase, Google OAuth, Job Board, Admin Dashboard, Real-Time Sync",
});

const GALLERY_IMAGES = [
  {
    src: "/images/job-venture-1.png",
    title: "Job-Venture: Full-Stack Student Job Portal in Germany",
    caption:
      "Built for students across Germany to browse verified openings, log in with Google, and track application statuses in real time.",
  },
  {
    src: "/images/job-venture-2.png",
    title: "Real-Time Admin & Inquiries Management Portal",
    caption:
      "Comprehensive administrative dashboard to receive, triage, and manage student inquiries that automatically reflect on each student's personal account.",
  },
];

const HIGHLIGHTS = [
  {
    icon: "🔐",
    title: "1-Click Google OAuth & Profiles",
    description:
      "Fast Google sign-in that lets local and international students across German universities set up verified profiles in under 30 seconds.",
  },
  {
    icon: "⚡",
    title: "Instant Job Applications",
    description:
      "Structured application forms where students submit their CV, academic status, and work permit details directly to employers, with zero third-party redirects.",
  },
  {
    icon: "📊",
    title: "Real-Time Admin Management",
    description:
      "Admins review and manage all incoming applications from one central dashboard. Whenever an admin updates an application status, the student sees it immediately in their portal.",
  },
];

const SWATCHES = [
  {
    name: "VIBRANT GREEN",
    role: "// PRIMARY COLOR (#6ac451)",
    color: "#6ac451",
    description:
      "A bright, clear green used to highlight primary actions, active listings, and confirmed application statuses across the student portal.",
    hex: "#6ac451",
    rgb: "rgb(106, 196, 81)",
    hsl: "hsl(107, 49%, 54%)",
  },
  {
    name: "DEEP OBSIDIAN NAVY",
    role: "// SECONDARY COLOR (#161f33)",
    color: "#161f33",
    description:
      "A deep navy base that anchors the navigation, admin headers, and dashboard cards, giving the portal clean visual contrast and readability.",
    hex: "#161f33",
    rgb: "rgb(22, 31, 51)",
    hsl: "hsl(221, 40%, 14%)",
  },
];

export default function JobVentureCaseStudyPage() {
  return (
    <CaseStudyLayout
      currentSlug="/case-studies/job-venture"
      srTitle="Job-Venture — Full-Stack Student Job Portal Case Study"
      schema={SCHEMA}
      themeVars={{
        "--cs-bg": "#000000",
        "--cs-surface": "#090c12",
        "--cs-surface-2": "#090c12",
        "--cs-card-bg": "#0a0d14",
        "--cs-video-bg": "#161f33",
        "--cs-video-fit": "contain",
        "--cs-accent": "#6ac451",
        "--cs-accent-rgb": "106, 196, 81",
        "--cs-accent-hover-text": "#ffffff",
      }}
      heroVideo={{
        src: "/videos/job-venture.mp4",
        fallbackImage: "/images/job-venture-1.png",
        alt: "Job-Venture German Talent & Career Platform",
      }}
      galleryImages={GALLERY_IMAGES}
    >
      <CaseStudySplit
        boxed
        noteBefore={
          <>
            <strong>Client Privacy Note:</strong> To protect our client&apos;s confidentiality under our white-label NDA, the company and brand name have been changed to Job-Venture for this showcase.
          </>
        }
        challenge={{
          kicker: "THE CHALLENGE",
          kickerColor: "#f87171",
          title: (
            <>
              FRAGMENTED STUDENT
              <br />
              HIRING IN GERMANY.
            </>
          ),
          body: "Students in Germany often struggle to find flexible, student-friendly roles. Most generic German job boards force applicants through clunky registration forms, bury student visa work rules, and leave candidates waiting weeks without a single status update.",
        }}
        solution={{
          kicker: "THE SOLUTION",
          kickerColor: "#6ac451",
          title: (
            <>
              FULL-STACK PORTAL
              <br />
              &amp; REAL-TIME SYNC.
            </>
          ),
          body: "We built a full-stack student job portal where applicants can log in with Google, build a candidate profile, and apply directly to verified listings. On the backend, we built a dedicated admin dashboard to manage incoming applications with live status updates synced straight back to each student's account.",
        }}
      />

      <CaseStudyHighlights items={HIGHLIGHTS} />

      <CaseStudyDesignSystem swatches={SWATCHES} />
    </CaseStudyLayout>
  );
}
