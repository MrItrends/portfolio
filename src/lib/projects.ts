export type Project = {
  slug: string;
  title: string;
  /** Domain tag shown under the title in the work index. */
  category: string;
  /** One line: what it is and what you did — shown on the home page. */
  blurb?: string;
  /** A short caption (under ~55 chars) for the home grid. */
  tagline?: string;
  /** Where the card sits in the staggered grid: row number, side, and size. */
  slot?: { row: number; side: "L" | "R"; size: "big" | "tall" | "half" };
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
  { slug: "nedi", slot: { row: 1, side: "L", size: "big" }, title: "NEDI", category: "EdTech · Government", tagline: "National education data. Presented to Nigeria's VP.", blurb: "National education-data platform for Nigeria. Designed the MVP, presented to the Vice President.", role: "Product Designer", image: "/images/decor/cover-nedi-2.webp", wide: true },
  { slug: "spal", slot: { row: 1, side: "R", size: "tall" }, title: "SPAL", category: "Fintech · AI", tagline: "AI sales app for small businesses. 80+ users.", blurb: "AI sales and expense app for small businesses. Designed, built and tried by 80+ people.", role: "Product Designer", image: "/images/decor/cover-spal.webp" },
  { slug: "nomnom", slot: { row: 2, side: "L", size: "tall" }, title: "NomNom", category: "Prediction Markets", tagline: "Prediction markets that feel like social media.", blurb: "Prediction-market app where users bet yes or no on real events. Prototype tested, then handed to developers.", role: "Product Designer", image: "/images/decor/cover-nomnom.webp" },
  { slug: "skillspace", slot: { row: 2, side: "R", size: "big" }, title: "Skillspace", category: "HR Tech", tagline: "Hiring, end to end, in one platform.", blurb: "Hiring platform that lets technical hiring managers run recruitment end to end, with no third-party tools.", role: "Product Designer", image: "/images/decor/cover-skillspace.webp", wide: true },
  { slug: "moodoo", slot: { row: 3, side: "R", size: "tall" }, title: "Moodoo", category: "Wellbeing", tagline: "Spot team burnout before it happens.", blurb: "Mood-tracking app that shows managers how their team is doing before burnout hits.", role: "Product Designer", image: "/images/decor/cover-moodoo.webp" },
  { slug: "anybuy", slot: { row: 3, side: "L", size: "big" }, title: "Anybuy", category: "E-commerce · AI experiment", tagline: "AI-built marketplace experiment. Not launched.", blurb: "Pre-loved marketplace concept built with AI as an experiment: escrow and PIN handoff so what you buy is what you get. Not launched.", role: "Product Designer", image: "/images/decor/cover-anybuy.webp" },
  { slug: "relief-now", slot: { row: 4, side: "L", size: "half" }, title: "Relief Now", category: "Healthtech", tagline: "Booking site for non-surgical pain relief, NYC.", blurb: "Booking platform for non-surgical pain relief for athletes and high-profile patients in New York.", role: "Product Designer", image: "/images/decor/cover-relief.webp", wide: true },
  { slug: "robolearn", slot: { row: 4, side: "R", size: "half" }, title: "RoboLearn", category: "EdTech · Robotics", tagline: "Robotics for kids. 500+ students.", blurb: "Guided robotics learning for kids and teens, with modules, daily challenges and a leaderboard.", role: "Product Designer", image: "/images/decor/cover-robolearn.webp", wide: true },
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
