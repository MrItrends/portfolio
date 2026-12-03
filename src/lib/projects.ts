export type Project = {
  slug: string;
  title: string;
  /** Domain tag shown under the title in the work index. */
  category: string;
  /** One line: what it is and what you did — shown on the home page. */
  blurb?: string;
  /** Which row of the work grid it sits in, and the picture's width ÷ height. */
  row?: number;
  ratio?: number;
  /** Shown as the large feature tile above the rows. */
  feature?: boolean;
  /** Name of the short preview loop in /public/work-video (no extension). */
  video?: string;
  /** A short caption (under ~55 chars) for the home grid. */
  tagline?: string;
  /** Your role on the project. */
  role?: string;
  /** Cover image in /public. */
  image?: string;
  /** Landscape cover — spans two columns in the work grid (portrait spans one). */
  wide?: boolean;
  /** Marks the tile "coming soon" — shown with an overlay, not clickable. */
  comingSoon?: boolean;
};

// Order = display order (strongest proof first). Coming-soon entries stay at
// the end and are not shown on the home page until they are ready.
export const PROJECTS: Project[] = [
  { slug: "nomnom", feature: true, video: "nomnom", row: 1, ratio: 1.54, title: "NomNom", category: "Prediction Markets", tagline: "Prediction markets that feel like social media.", blurb: "Prediction-market app where users bet yes or no on real events. Prototype tested, then handed to developers.", role: "Product Designer", image: "/images/nomnom-comments.webp" },
  { slug: "spal", video: "spal", row: 1, ratio: 0.666, title: "SPAL", category: "Fintech · AI", tagline: "AI sales app for small businesses. 80+ users.", blurb: "AI sales and expense app for small businesses. Designed, built and tried by 80+ people.", role: "Product Designer", image: "/images/decor/cover-spal.webp" },
  { slug: "moodoo", video: "moodoo", row: 1, ratio: 0.624, title: "Moodoo", category: "Wellbeing", tagline: "Spot team burnout before it happens.", blurb: "Mood-tracking app that shows managers how their team is doing before burnout hits.", role: "Product Designer", image: "/images/decor/cover-moodoo.webp" },
  { slug: "skillspace", video: "skillspace", row: 1, ratio: 1.374, title: "Skillspace", category: "HR Tech", tagline: "Hiring, end to end, in one platform.", blurb: "Hiring platform that lets technical hiring managers run recruitment end to end, with no third-party tools.", role: "Product Designer", image: "/images/decor/cover-skillspace.webp" },
  { slug: "anybuy", video: "anybuy", row: 2, ratio: 1.374, title: "Anybuy", category: "E-commerce · AI experiment", tagline: "AI-built marketplace experiment. Not launched.", blurb: "Pre-loved marketplace concept built with AI as an experiment: escrow and PIN handoff so what you buy is what you get. Not launched.", role: "Product Designer", image: "/images/decor/cover-anybuy.webp" },
  { slug: "nedi", video: "nedi", row: 2, ratio: 1.5, title: "NEDI", category: "EdTech · Government", tagline: "National education-data platform. Designed the MVP for a client.", blurb: "National education-data platform for Nigeria. Designed the MVP for a client.", role: "Product Designer", image: "/images/work/nedi-scene.webp" },
  { slug: "relief-now", video: "relief", row: 3, ratio: 1.374, title: "Relief Now", category: "Healthtech", tagline: "Booking site for non-surgical pain relief, NYC.", blurb: "Booking platform for non-surgical pain relief for athletes and high-profile patients in New York.", role: "Product Designer", image: "/images/decor/cover-relief.webp" },
  { slug: "robolearn", video: "robolearn", row: 3, ratio: 1.681, title: "RoboLearn", category: "EdTech · Robotics", tagline: "Robotics for kids. 500+ students.", blurb: "Guided robotics learning for kids and teens, with modules, daily challenges and a leaderboard.", role: "Product Designer", image: "/images/robolearn-gamification.webp" },
  { slug: "bookhive", title: "Bookhive", category: "Consumer · Social", image: "/images/decor/cover-bookhive.webp", comingSoon: true },
  { slug: "elon-musk", title: "Elon Musk", category: "Branding · Web", image: "/images/decor/cover-elon.webp", comingSoon: true },
  { slug: "easyreceipt", title: "EasyReceipt", category: "Fintech", image: "/images/decor/cover-easyreceipt.webp", comingSoon: true },
  { slug: "ecohol", title: "Ecohol", category: "Events", image: "/images/decor/cover-ecohol.webp", comingSoon: true },
];

export const getProject = (slug: string) =>
  PROJECTS.find((p) => p.slug === slug);

// Two-digit index in display order, e.g. "05". Keeps case-study kickers in sync.
export const caseNumber = (slug: string) =>
  String(PROJECTS.findIndex((p) => p.slug === slug) + 1).padStart(2, "0");
