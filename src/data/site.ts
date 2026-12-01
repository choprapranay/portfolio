// Set NEXT_PUBLIC_SITE_URL to the deployed domain (e.g. https://pranaychopra.com) for correct
// canonical, sitemap and social-preview URLs.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const SITE_NAME = "Pranay Chopra";
export const SITE_DESCRIPTION =
  "Pranay Chopra: third-year CS student at the University of Toronto and data engineer at Picton Investments. Data, DJing and fintech.";
