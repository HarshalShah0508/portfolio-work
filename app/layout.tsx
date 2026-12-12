import type { Metadata } from "next";
import {
  Inter,
  Geist_Mono,
  Bricolage_Grotesque,
  Instrument_Serif,
} from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://saas-landing-concepts.vercel.app"),
  title: {
    default: "SaaS Landing Page Concepts — React & Next.js",
    template: "%s — Landing Page Concepts",
  },
  description:
    "Three original SaaS landing page concepts built in Next.js and Tailwind CSS. Hand-written components, no page builders, 90+ Lighthouse.",
  openGraph: {
    type: "website",
    title: "SaaS Landing Page Concepts — React & Next.js",
    description:
      "Three original SaaS landing page concepts built in Next.js and Tailwind CSS.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} ${bricolage.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
