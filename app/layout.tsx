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
    default: "Harshal Shah — landing pages, websites, automations, chatbots",
    template: "%s — Harshal Shah",
  },
  description:
    "I design and build landing pages that score 100 on Lighthouse and are written to convert, then wire up the automations and chatbots behind them. Fixed prices, published.",
  openGraph: {
    type: "website",
    title: "Harshal Shah — landing pages, automations, chatbots",
    description:
      "Landing pages that score 100 on Lighthouse and are written to convert. Fixed prices, published.",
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
