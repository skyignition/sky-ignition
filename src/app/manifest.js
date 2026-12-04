export default function manifest() {
  return {
    name: "Sky Ignition Labs",
    short_name: "Sky Ignition",
    description:
      "White-label Next.js web engineering, AI voice and chat agents, CRM automation, and 15-point security audits built under NDA for agencies worldwide.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
      },
    ],
  };
}
