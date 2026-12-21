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
  metadataBase: new URL("https://harshalshah.vercel.app"),
  title: {
    default: "Harshal Shah — websites for small businesses, from ₹5,000",
    template: "%s — Harshal Shah",
  },
  description:
    "Websites built from scratch for small businesses — fast on a phone, with your number one tap away. Fixed prices, published, live in about ten days.",
  openGraph: {
    type: "website",
    title: "Harshal Shah — websites for small businesses, from ₹5,000",
    description:
      "A website your customers can actually use. Built from scratch, fixed price, live in about ten days.",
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
