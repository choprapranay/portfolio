// PLACEHOLDER CONTENT: swap in your own details.

export const profile = {
  name: "Pranay Chopra",
  email: "pranay.chopra@mail.utoronto.ca",
  links: [
    { label: "GitHub", href: "https://github.com/choprapranay" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/pranay-chopra/" },
    // TODO: point at the real resume PDF (currently redirects to Google).
    { label: "Resume", href: "https://www.google.com" },
  ],
  about: [ // supports [text](url) links
    "Third-year CS student @ UofT, building with data.",
    "I'm a data engineering intern at Picton Investments and part of the [Focus in Technology Leadership](https://www.technologyleadershipinitiative.com/program) program at U of T. Outside of work I love music, data, poker and finance, and I'm always looking to grow, learn and build.",
  ],
};

export type Concert = {
  artist: string;
  upcoming?: boolean; // true = not happened yet
  top?: boolean; // one of the all-time favourites shown on the home page
  date?: string; // ISO yyyy-mm-dd, optional until known
  venue?: string;
  city?: string;
  photo?: string; // path under /public, e.g. "/concerts/odesza.jpg"
  video?: string; // optional clip: an .mp4 path/URL or a YouTube link
};

// PLACEHOLDER photos (SVGs in /public/concerts). Dates, venues, photos and videos are still to come.
// PLACEHOLDER top 3 (top: true) - swap in your real all-time favourites.
// Listed in display order within Upcoming / Been there.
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

export type Update = {
  date: string; // ISO yyyy-mm-dd
  text: string;
  tag?: string; // short label, e.g. "Talk", "Work", "Music"
  link?: { label: string; href: string };
};

// "Excited to share" feed. Add a new entry whenever there's news; the page sorts newest first.
// PLACEHOLDER CONTENT: swap in your own.
export const updates: Update[] = [
  {
    date: "2026-11-11",
    text: "Attended back-to-back concerts; Winyah --> West 22nd",
    tag: "Concerts",
  },
  {
    date: "2026-11-10",
    text: "Presented moonshot at ARIA",
    tag: "Talk",
  },
  {
    date: "2026-10-03",
    text: "Performed my first live set!",
    tag: "Music",
    link: { label: "Watch", href: "https://www.google.com" },
  },
];

export type Experience = {
  role: string;
  org: string;
  place: string;
  period: string;
  blurb: string; // one line
};

// Most recent first. Keep each blurb to one line.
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
    blurb: "Built the cloud ETL pipelines that feed a lakehouse, on Azure Data Factory and Databricks.",
  },
  {
    role: "Software Developer",
    org: "Riipen Level Up",
    place: "Remote",
    period: "Jan 2026 – Mar 2026",
    blurb: "Shipped the backend for a B2B fintech admin dashboard MVP.",
  },
  {
    role: "Software Developer",
    org: "U of T Focus in Technology Leadership (BaiT)",
    place: "Toronto, ON",
    period: "Sept 2025 – Jan 2026",
    blurb: "Built the API and data pipeline behind a baseball analytics app.",
  },
  {
    role: "Software Developer",
    org: "Milton Pickleball Association",
    place: "Milton, ON",
    period: "Jun 2025 – Sept 2025",
    blurb: "Automated their data entry, cutting it 80%, and the reporting helped win a $100K grant.",
  },
  {
    role: "BSc Computer Science",
    org: "University of Toronto",
    place: "Toronto, ON",
    period: "Expected 2028",
    blurb: "Technology Leadership Initiative, Dean's List, and VP External of the CS Student Union.",
  },
];