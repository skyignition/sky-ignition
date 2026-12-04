export default function robots() {
  const disallowed = ["/api/", "/_next/"];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: disallowed,
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "PerplexityBot",
          "Applebot",
        ],
        allow: "/",
        disallow: disallowed,
      },
    ],
    sitemap: "https://skyignitionlabs.com/sitemap.xml",
    host: "https://skyignitionlabs.com",
  };
}
