import { Instrument_Serif } from "next/font/google";
import SvgSprites from "@/components/SvgSprites";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: "italic",
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://skyignitionlabs.com"),
  title: "Sky Ignition Labs | White-Label Web, AI & Fulfillment Partner",
  description:
    "Sky Ignition Labs is your invisible white-label engineering pod. High-converting websites, automated booking systems, and 24/7 AI agents built for agencies.",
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
        <SvgSprites />
        {children}
      </body>
    </html>
  );
}
