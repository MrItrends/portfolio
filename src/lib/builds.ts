export type Build = {
  name: string;
  url: string;
  /** One line: what it is and who it's for. */
  blurb: string;
  /** A very short version for the home list. */
  short: string;
  /** Screenshot shown on hover (in /public/images/builds). */
  thumb: string;
  /** Real-world signal, shown as a tag. Only what's been verified by the owner. */
  stat?: string;
};

/** Products built with AI — shown on the home page after the case studies.
 *  Ordered by traction. None of these have been promoted: usage is word of mouth. */
export const BUILDS: Build[] = [
  {
    name: "RoboLearn",
    short: "Beginner robotics with a virtual lab",
    thumb: "/images/builds/robolearn.webp",
    url: "https://robolearn.nigenius.ng/",
    blurb:
      "Beginner robotics for students, schools and tutors — learn and practise in a virtual lab, then take on challenges.",
    stat: "500+ students",
  },
  {
    name: "Navigating Adult Life",
    short: "A life game with an NPC hero",
    thumb: "/images/builds/navigating-adult-life.webp",
    url: "https://navigating-adult-life.vercel.app/",
    blurb:
      "A game about adult life with an NPC main character — play it as a story or as an endless runner.",
    stat: "100+ players",
  },
  {
    name: "SPAL Biz",
    short: "Sales, expenses and debtors, with an AI advisor",
    thumb: "/images/builds/spal-biz.webp",
    url: "https://spal-biz.vercel.app/",
    blurb:
      "Helps small businesses track sales, expenses and who owes them money, and chat about the business to get advice when sales are slow.",
    stat: "80+ people",
  },
  {
    name: "JobFetcher",
    short: "A few tailored jobs from the last 7 days",
    thumb: "/images/builds/jobfetcher.webp",
    url: "https://jobfetcher-tau.vercel.app/",
    blurb:
      "Job search that cuts the noise: tell it what you want and get two or three tailored roles from the last 7 days, not 100 random ones.",
    stat: "20+ users",
  },
  {
    name: "Rallix",
    short: "My table tennis club's app",
    thumb: "/images/builds/rallix.webp",
    url: "https://app.rallix.ng/",
    blurb: "The app for my table tennis club, used by its members.",
    stat: "In use",
  },
  {
    name: "Multi-Hat — YouTube Growth Crew",
    short: "AI teammates that review your YouTube channel",
    thumb: "/images/builds/multi-hat.webp",
    url: "https://retrend-lake.vercel.app/",
    blurb:
      "Pick a role — content strategist, for example — and the AI plays that teammate, analysing your YouTube channel and giving feedback in character.",
  },
  {
    name: "SPAL Voice Transcriber",
    short: "Meeting recordings to text; joins calls too",
    thumb: "/images/builds/spal-voice.webp",
    url: "https://spal-voice-transcriber.vercel.app/",
    blurb:
      "Turns meeting recordings into text, and can join your meetings and transcribe them automatically.",
  },
  {
    name: "Creative Mastery",
    short: "Learn design and motion",
    thumb: "/images/builds/creative-mastery.webp",
    url: "https://learn-design-and-motion.vercel.app/",
    blurb:
      "A place to learn design and motion, growing into a broader learning platform.",
  },
  {
    name: "Anybuy",
    short: "Pre-loved marketplace experiment",
    thumb: "/images/builds/anybuy.webp",
    url: "https://anybuy-web.vercel.app/",
    blurb:
      "A pre-loved marketplace built as an AI experiment, with escrow and PIN handoff so what you buy is what you get. Not launched to users.",
    stat: "Not launched",
  },
  {
    name: "The Test Tribe — Illustrated",
    short: "Client project, built with AI from a design",
    thumb: "/images/builds/test-tribe.webp",
    url: "https://testtribedemo.vercel.app/",
    blurb:
      "Client project in progress: part of the site designed, then built with AI to show how a guided AI stays consistent and tailor-made.",
    stat: "In progress",
  },
];
