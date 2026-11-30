import "./globals.css";

export const metadata = {
  title: "Sky Ignition Labs | White-Label Web, AI & Fulfillment Partner",
  description:
    "Sky Ignition Labs is your invisible white-label engineering pod. High-converting websites, automated booking systems, and 24/7 AI agents built for agencies.",
  icons: {
    icon: "https://framerusercontent.com/images/wfjeNCcKkQnHNi2mVo5vNi6BQI.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
