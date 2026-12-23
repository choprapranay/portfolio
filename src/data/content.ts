import type { Shape } from "@/components/NanoSwarm";

export const profile = {
  name: "Pranay Chopra",
  email: "pranay.chopra@mail.utoronto.ca",
  links: [
    { label: "GitHub", href: "https://github.com/choprapranay" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/pranay-chopra/" },
    // TODO: insert updated resume 
    { label: "Resume", href: "https://www.google.com" },
  ],
  about: [
    "Third-year CS student @ UofT, building with technology.",
    "I'm an incoming software engineering intern at Shopify, a former data engineering intern at Picton Investments, and part of the [Focus in Technology Leadership](https://www.technologyleadershipinitiative.com/program) program at U of T. Outside of work, I love DJing, [going to concerts](/concerts), playing poker, and exploring financial markets. I'm always looking to learn and grow."
    ,],
};

export type Concert = {
  artist: string;
  upcoming?: boolean; 
  top?: boolean; 
  date?: string; 
  venue?: string;
  city?: string;
  photo?: string; 
  video?: string; 
};

export const concerts: Concert[] = [
  { artist: "The Weeknd", top: true, photo: "/concerts/weeknd.svg" },
  { artist: "AP", photo: "/concerts/ap.svg" },
  { artist: "Nav", photo: "/concerts/nav.svg" },
  { artist: "Drake", top: true, photo: "/concerts/drake.svg" },
  { artist: "Don Toliver", photo: "/concerts/don-toliver.svg" },
  { artist: "Runarounds", photo: "/concerts/runarounds.svg" },
  { artist: "Foxtide", photo: "/concerts/foxtide.svg" },
  { artist: "J Cole", top: true, photo: "/concerts/j-cole.svg" },
  { artist: "Good Kid", photo: "/concerts/good-kid.svg" },
  { artist: "Avenoir", photo: "/concerts/avenoir.svg" },
  { artist: "Nobu Woods", photo: "/concerts/nobu-woods.svg" },
  { artist: "Quvao", photo: "/concerts/quvao.svg" },
  { artist: "Boogie", photo: "/concerts/boogie.svg" },
  { artist: "The Takes", photo: "/concerts/the-takes.svg" },
  { artist: "Twin Fin", photo: "/concerts/twin-fin.svg" },
  { artist: "Moondoggy", photo: "/concerts/moondoggy.svg" },
  { artist: "Don Toliver", photo: "/concerts/don-toliver.svg" },
  { artist: "West22nd", photo: "/concerts/west22nd.svg", upcoming: true },
  { artist: "Dog Park", photo: "/concerts/dog-park.svg" },
  { artist: "Black Pontanic", photo: "/concerts/black-pontanic.svg" },
  { artist: "Hall Pass", photo: "/concerts/hall-pass.svg" },
  { artist: "Winyah", date: "2026-11-10" },
];

export type Experience = {
  role: string;
  org: string;
  place: string;
  period: string;
  blurb: string; 
};

export const experience: Experience[] = [
  {
    role: "Software Engineering Intern",
    org: "Shopify",
    place: "Toronto, ON",
    period: "Incoming Winter 2027",
    blurb: "Joining Shopify as a software engineering intern.",
  },
  {
    role: "Data Engineering Intern",
    org: "Picton Investments",
    place: "Toronto, ON",
    period: "May 2026 – Dec 2026",
    blurb: "Built and shipped production ETL pipelines for teams across the business. Led development of a new third-party data integration.",
  },
  {
    role: "VP External Relations",
    org: "Computer Science Student Union",
    place: "Toronto, ON",
    period: "Sept 2025 – Present",
    blurb: "Promoted from associate to VP. Led a revamp of our sponsorship structure and secured $10,000 in funding from partners including Metro, HyperX, Manulife, and HubSpot.",
  },
  {
    role: "Software Developer",
    org: "Riipen Level Up",
    place: "Remote",
    period: "Jan 2026 – Mar 2026",
    blurb: "Shipped the backend for a B2B fintech admin dashboard MVP",
  },
  {
    role: "Software Developer",
    org: "Milton Pickleball Association",
    place: "Milton, ON",
    period: "Jun 2025 – Sept 2025",
    blurb: "Rebuilt the website and booking system, and helped restructure the data systems, contributing to a successful $100K grant bid.",
  },
  {
    role: "BSc Computer Science",
    org: "University of Toronto",
    place: "Toronto, ON",
    period: "Expected 2028",
    blurb: "Technology Leadership Initiative, Dean's List, and Book Award recipient.",
  },
];

export type Project = {
  title: string;
  blurb: string;
  shape: Shape; 
  href?: string;
};


export const projects: Project[] = [
  { title: "Moonshot", href: "https://github.com/choprapranay/moonshot", blurb: "Baseball analytics tool that pinpoints a batter's strongest hitting zones. Presented at ARIA.", shape: "bat" },
  { title: "TVO", blurb: "Reworked TVO Mathify with reinforcement learning to keep students engaged with TVO's learning content.", shape: "tv" },
  { title: "Outreach", href: "https://github.com/choprapranay/outreach", blurb: "Hackathon project that uses voice LLMs to contact companies and uncover hiring opportunities.", shape: "phone" },
  { title: "Setify", href: "https://github.com/choprapranay/setify", blurb: "Predicts the setlist for your next concert.", shape: "guitar" },
];
