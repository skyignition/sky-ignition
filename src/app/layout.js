import { Instrument_Serif } from "next/font/google";
import SvgSprites from "@/components/layout/SvgSprites";
import { SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/schema";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: "italic",
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sky Ignition Labs | White-Label Web & AI Partner",
    template: "%s | Sky Ignition Labs",
  },
  description:
    "White-label Next.js web engineering, AI voice and chat agents, CRM automation, and 15-point security audits built under NDA for agencies worldwide.",
  applicationName: SITE_NAME,
  authors: [
    { name: "Faizan Khan", url: "https://www.linkedin.com/in/withfaizan/" },
    { name: "Talha Shaikh", url: "https://www.linkedin.com/in/talha-web-dev/" },
  ],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Sky Ignition Labs | White-Label Web & AI Partner",
    description:
      "White-label Next.js web engineering, AI voice and chat agents, CRM automation, and 15-point security audits built under NDA for agencies worldwide.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Sky Ignition Labs — White-Label Next.js Web Engineering, AI Agents & Security Audits for Agencies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sky Ignition Labs | White-Label Web & AI Partner",
    description:
      "White-label Next.js web engineering, AI voice and chat agents, CRM automation, and 15-point security audits built under NDA for agencies worldwide.",
    images: [DEFAULT_OG_IMAGE],
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={instrumentSerif.variable}>
      <head>
        <link
          rel="preconnect"
          href="https://framerusercontent.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SvgSprites />
        {children}
      </body>
    </html>
  );
}
