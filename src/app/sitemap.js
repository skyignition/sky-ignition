const BASE_URL = "https://skyignitionlabs.com";
const LAST_MODIFIED = new Date("2026-12-04T00:00:00.000Z");

const CORE_ROUTES = [
  { path: "", priority: 1.0, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "weekly" },
  { path: "/case-studies", priority: 0.9, changeFrequency: "weekly" },
  { path: "/security", priority: 0.8, changeFrequency: "monthly" },
  { path: "/labs-builds", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.8, changeFrequency: "monthly" },
  { path: "/book", priority: 0.8, changeFrequency: "monthly" },
];

const CASE_STUDY_SLUGS = [
  "chronos",
  "dlux-car-wash",
  "faizan-banks",
  "furniro",
  "guaranteed-rent",
  "job-venture",
  "luxe",
  "mind-care-counselling",
  "olympus",
  "revenue-room",
  "surface-one-auto-care",
];

const DEMO_SLUGS = [
  "aesthetics-clinic",
  "ecommerce-crm-ai",
  "hardened-ai",
  "solar-estimator",
];

export default function sitemap() {
  const coreEntries = CORE_ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: `${BASE_URL}${path || "/"}`,
    lastModified: LAST_MODIFIED,
    changeFrequency,
    priority,
  }));

  const caseStudyEntries = CASE_STUDY_SLUGS.map((slug) => ({
    url: `${BASE_URL}/case-studies/${slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const demoEntries = DEMO_SLUGS.map((slug) => ({
    url: `${BASE_URL}/demos/${slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...coreEntries, ...caseStudyEntries, ...demoEntries];
}
