import "./globals.css";

export const metadata = {
  title: "Conversion - Website Template for Agencies",
  description:
    "The Conversion template is perfect for digital marketing agencies and freelancers who want a clean, modern, and sleek website that will convert visitors into leads and clients.",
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
      <body>{children}</body>
    </html>
  );
}
