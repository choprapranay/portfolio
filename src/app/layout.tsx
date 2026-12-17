import type { Metadata } from "next";
import { Archivo, Newsreader } from "next/font/google";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/data/site";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";

// Archivo's width axis is what the hero name animates; Newsreader is the book-serif body.
const display = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});
const body = Newsreader({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Pranay Chopra | CS @ U of T, Data Engineer", template: "%s | Pranay Chopra" },
  description: SITE_DESCRIPTION,
  keywords: ["Pranay Chopra", "data engineer", "University of Toronto", "computer science", "fintech", "Picton Investments", "portfolio"],
  authors: [{ name: SITE_NAME }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: "Pranay Chopra | CS @ U of T, Data Engineer",
    description: SITE_DESCRIPTION,
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pranay Chopra | CS @ U of T, Data Engineer",
    description: SITE_DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} antialiased`}>
      <body className="min-h-screen">
        <a
          href="#main"
          className="ui fixed left-4 top-4 z-[60] -translate-y-20 rounded-full bg-[var(--ink)] px-5 py-3 text-[var(--paper)] focus:translate-y-0"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
