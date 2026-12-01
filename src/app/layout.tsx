import type { Metadata } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/data/site";
import "./globals.css";

const display = Inter_Tight({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800", "900"],
});

const data = JetBrains_Mono({
  variable: "--font-data",
  subsets: ["latin"],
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
    <html lang="en" className={`${display.variable} ${data.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
