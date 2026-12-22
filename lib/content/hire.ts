import type { FaqItem } from "@/components/ui/faq";

/**
 * Content for the freelance services site at /hire.
 *
 * This is the only route on the site that is not a fictional concept — the
 * claims here are real and have to stay that way. Anything stated as a number
 * must be reproducible from `npm run audit` or from a repository in the
 * case-study list below.
 */

export const contact = {
  name: "Harshal Shah",
  email: "harshal05shah@gmail.com",
  github: "https://github.com/HarshalShah0508",
  // Dialable and tappable. `phone` is what a visitor reads, `tel` and
  // `whatsapp` are what their phone needs — the same number in three shapes.
  phone: "+91 99668 13162",
  tel: "+919966813162",
  whatsapp: "https://wa.me/919966813162",
  city: "",
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
];

export const hero = {
  badge: "Available for new work",
  title: "A website your customers can actually use, from ₹5,000.",
  blurb:
    "Built from scratch, not a template — fast on a phone, with your number one tap away and, if you want it, the enquiries it brings in answered automatically. Fixed price, agreed before I start.",
  primary: "Start a project",
  secondary: "See the work",
  note: "Prices below · 7–10 days from brief to live",
};

/**
 * Every figure below is reproducible. Re-measure before changing one:
 *   npm run build && npx next start -p 4321
 *   npx lighthouse http://localhost:4321/hire --preset=desktop
 * Last verified: desktop 100/100/100/100 on all five routes, LCP 0.5–0.6s.
 * Throttled mobile (Lighthouse default: slow 4G, 4x CPU) lands at 91–97
 * performance and 100 on the other three — which is why the figures below
 * name the profile they were measured on instead of implying both.
 */
export const proof = [
  {
    figure: "100",
    label: "Lighthouse, all four categories",
    sub: "performance, accessibility, best practices, SEO — desktop, every page",
  },
  {
    figure: "0.6s",
    label: "Largest contentful paint",
    sub: "statically generated, no page builder, no UI library",
  },
  {
    figure: "0",
    label: "Templates or UI kits used",
    sub: "every component on every page hand-written",
  },
  {
    figure: "7–10",
    label: "Days, brief to live",
    sub: "single landing page, two rounds of revisions",
  },
];

export type CaseStudy = {
  slug: string;
  href: string;
  external?: boolean;
  name: string;
  category: string;
  problem: string;
  built: string;
  result: string;
  tags: string[];
  disclaimer?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "clinic-redesign",
    href: "/work/thirtytwo-dental/case-study",
    name: "Dental clinic homepage, rebuilt",
    category: "Website redesign · Next.js, Tailwind",
    problem:
      "Most small-business sites are not badly designed so much as badly built: the viewport pinned to desktop width, an untouched camera photo in the hero, and the phone number saved as an image so it cannot be tapped.",
    built:
      "A homepage carrying exactly those faults, then the same content rebuilt — mobile-first, prices published, copy that answers what a nervous patient actually rings up to ask, and a hand-drawn SVG hero instead of a stock photo.",
    result:
      "Lighthouse performance 48 to 93 and SEO 54 to 100 on throttled mobile, largest contentful paint 32.6s to 3.0s, page weight 6,261 KB to 335 KB.",
    tags: ["Redesign", "Mobile-first", "Measured before/after", "SVG hero"],
    disclaimer:
      "Thirty-Two Dental is an invented clinic. No real practice's site, branding, or copy was used — the 'before' page was built from scratch so the faults could be reproduced honestly and measured.",
  },
  {
    slug: "landing-concepts",
    href: "/concepts",
    name: "Three SaaS landing pages",
    category: "Landing pages · Next.js, Tailwind",
    problem:
      "A landing page is judged in about a second, and most developer-built pages lose that second to a heavy template and a slow hero image.",
    built:
      "Three complete pages in three different visual directions — dark and technical, light and editorial, bold and loud — sharing one component layer driven by CSS variables. SVG dashboard mockups, a self-typing draft demo, and an animated funnel, all hand-written.",
    result:
      "100/100/100/100 Lighthouse on every route on desktop, 0.6s largest contentful paint, statically generated — with no UI library and no animation library in the bundle.",
    tags: ["Next.js 16", "Tailwind v4", "TypeScript", "100 Lighthouse"],
    disclaimer:
      "Pulsegrid, Ledgerly, and Draftwise are fictional products. These are design concepts, not client work.",
  },
  {
    slug: "smartflow",
    href: "/work/smartflow",
    name: "SmartFlow enquiry automation",
    category: "Automation · n8n, Google Workspace",
    problem:
      "Small businesses collect enquiries in a form, then lose them in an inbox. Nobody replies for two days and the lead is gone.",
    built:
      "An enquiry pipeline: form submission is validated, checked for duplicates, written to Google Sheets, acknowledged to the customer by email, and pushed to the owner as an alert — with a daily summary and a dedicated error path that emails an admin and logs the failure rather than silently dropping it.",
    result:
      "45 of 45 enquiries through after retries were added, 8 of 8 unique IDs under simultaneous load, and no records lost or duplicated during simulated Gmail and Sheets outages.",
    tags: ["n8n", "Google Sheets", "Gmail API", "Error path"],
  },
  {
    slug: "northbridge-site",
    href: "/work/northbridge",
    name: "Northbridge Tools, a full business site",
    category: "Website · six pages, blog, chatbot",
    problem:
      "A business site is not a landing page with extra tabs. It needs a navigation that tells you where you are, content worth indexing, a contact route that actually delivers, and support answers that do not require emailing anybody.",
    built:
      "Six pages — home, equipment with full specifications and prices, support plans, about, a notes section with article metadata, and contact — plus a support chatbot that answers from the company handbook, cites the page, and declines what the handbook does not cover.",
    result:
      "100 across all four Lighthouse categories on desktop and 98 performance on throttled mobile, on every page including the blog posts.",
    tags: ["Multi-page", "Blog + JSON-LD", "Chatbot widget", "Mobile nav"],
    disclaimer:
      "Northbridge Tools is an invented company. Its products, prices and policies were written for this build.",
  },
  {
    slug: "hotseat",
    href: "/work/hotseat",
    name: "HotSeat, a live interview platform",
    category: "Live product · FastAPI, React, PostgreSQL",
    problem:
      "Mock-interview tools ask a generic candidate generic questions, and a candidate who has prepared for exactly those questions learns nothing from them.",
    built:
      "A platform that parses your uploaded resume and generates questions that could only be put to you, follows up on the specific claim when an answer scores below the bar, and grades a spoken answer, written notes and code from a live six-language sandbox as one submission.",
    result:
      "Live at hotseatai.in with 70+ pre-launch users across 10 interview domains. A prompt-injection vector — a resume carrying instructions the model would follow — was found and closed with visibility-aware PDF sanitisation.",
    tags: ["Live product", "FastAPI", "Prompt-injection defence", "Founder"],
  },
  {
    slug: "cat-prep",
    href: "/work/cat-prep",
    name: "CAT Prep Platform",
    category: "Web application · FastAPI, PostgreSQL, Gemini",
    problem:
      "Every test-prep product shows a chart of your weak areas, and almost none of them do anything with it. The next mock test is the same mock test and the chart is decoration.",
    built:
      "A per-student weak-concept ledger wired into question selection from the first test onward, blended mock tests mixing seeded past papers with generated questions, and interview practice on the same dashboard as test performance.",
    result:
      "Seventeen screens over seventeen migrations, with past papers from 2020 to 2023 seeded across two sections so a mock is never entirely synthetic.",
    tags: ["FastAPI", "PostgreSQL", "Adaptive weighting", "Gemini"],
  },
  {
    slug: "grounded-chatbot",
    href: "/work/grounded-chatbot",
    name: "Grounded document chatbot",
    category: "Chatbot · FastAPI, retrieval",
    problem:
      "A chatbot bolted onto a business site will confidently invent a refund policy that does not exist. That is worse than having no chatbot.",
    built:
      "Retrieval-augmented chat over the business's own documents. Two independent refusal layers: a retrieval threshold that declines off-topic questions before the model is called at all, and a system prompt that catches what slips past it. Every answer cites the page it came from.",
    result:
      "Seven questions asked against the running service: six answered with page citations, one declined before any API call, zero invented answers. It is live on the case-study page — you can try to break it there.",
    tags: ["FastAPI", "RAG", "Citations", "Refuses by design"],
  },
];

export type Service = {
  title: string;
  body: string;
  bullets: string[];
};

export const services: Service[] = [
  {
    title: "Landing pages",
    body: "One page, built to do one job: turn a visitor into an enquiry. Copy, design, build, and deploy.",
    bullets: [
      "Written copy, not placeholder text",
      "Mobile-first, tested on real devices",
      "100 Lighthouse, 0.6s to largest paint",
      "Form wired to wherever you want the lead",
    ],
  },
  {
    title: "Websites",
    body: "A 3–5 page site for a business that needs more than one page — services, pricing, about, contact.",
    bullets: [
      "Real SEO metadata and structured data",
      "A blog or updates section you can post to",
      "Analytics and conversion tracking set up",
      "Hosting configured, domain connected",
    ],
  },
  {
    title: "Automations",
    body: "The work that happens after the form is submitted, done without you in the loop.",
    bullets: [
      "Enquiry intake, routing, and acknowledgement",
      "CRM, Sheets, and email integration",
      "Scheduled reports and alerts",
      "An error path that tells you when it breaks",
    ],
  },
  {
    title: "Chatbots",
    body: "A chatbot that answers from your documents, cites the page, and refuses when it does not know.",
    bullets: [
      "Trained on your own PDFs and pages",
      "Cites the source of every answer",
      "Visible 'I don't know' instead of invention",
      "Embeds on any site with one script tag",
    ],
  },
];

/**
 * Rupees per dollar for the published prices.
 *
 * Not the market FX rate, and not trying to be. INR is the real price —
 * these are the figures quoted on calls in Ahmedabad — and the dollar
 * figure is derived from it so the two can never drift apart. Raise the
 * divisor to lower the dollar prices.
 */
export const INR_PER_USD = 40;

/** The dollar price for a rupee price, rounded to something sayable. */
export function usdFor(inr: number): number {
  const raw = inr / INR_PER_USD;
  return raw >= 100 ? Math.round(raw / 5) * 5 : Math.round(raw);
}

export type Package = {
  name: string;
  blurb: string;
  inr: number;
  unit?: string;
  features: string[];
  featured?: boolean;
};

export const packages: Package[] = [
  {
    name: "Landing page",
    blurb: "One page, copy to deploy.",
    inr: 5000,
    features: [
      "Copywriting and design",
      "Built in Next.js, statically generated",
      "100 Lighthouse on all four categories, verified per build",
      "Contact form wired to email or Sheets",
      "Deployed with your domain connected",
      "Two rounds of revisions",
    ],
  },
  {
    name: "Landing page + automation",
    blurb: "The page, plus the pipeline behind it.",
    inr: 15000,
    features: [
      "Everything in Landing page",
      "Enquiry validation and duplicate checking",
      "Customer acknowledgement email",
      "Owner alert and daily summary",
      "Error path with admin notification",
      "Handover doc so you can run it yourself",
    ],
  },
  {
    name: "Business website",
    blurb: "Three to five pages, SEO included.",
    inr: 18000,
    featured: true,
    features: [
      "Home, services, about, pricing, contact",
      "Blog or updates section",
      "SEO metadata and sitemap",
      "Analytics and conversion tracking",
      "Mobile navigation and real device testing",
      "Three rounds of revisions",
    ],
  },
  {
    name: "Document chatbot",
    blurb: "Grounded answers from your own docs.",
    inr: 15000,
    unit: "setup",
    features: [
      "Ingests your PDFs and site pages",
      "Citation on every answer",
      "Refuses questions outside the documents",
      "Embeddable widget, one script tag",
      "Re-ingest when your docs change",
    ],
  },
  {
    name: "Maintenance",
    blurb: "Kept running, kept current.",
    inr: 3000,
    unit: "month",
    features: [
      "Hosting and uptime monitoring",
      "Content and copy updates",
      "Dependency and security updates",
      "Automation kept working when APIs change",
      "Monthly performance report",
    ],
  },
];

export const process = [
  {
    step: "01",
    title: "Brief",
    time: "Day 0",
    body: "A 20-minute call. What the page has to do, who it is for, and what counts as success. I write the scope down and send it to you before anything is built — so neither of us is guessing later.",
  },
  {
    step: "02",
    title: "Design",
    time: "Days 1–3",
    body: "You see the real page in a browser, not a static mockup — on desktop and on your own phone. One round of direction changes happens here, where it is cheap.",
  },
  {
    step: "03",
    title: "Build",
    time: "Days 4–8",
    body: "Copy finalised, components written, forms and automations wired, performance tuned until Lighthouse is 100 across the board. You get a preview link that updates as I work.",
  },
  {
    step: "04",
    title: "Live",
    time: "Days 9–10",
    body: "Domain connected, analytics on, a handover doc covering how to change the content yourself, and a two-week window for anything that turns out to be broken.",
  },
];

export const faq: FaqItem[] = [
  {
    q: "Why are your prices published?",
    a: "Because the alternative wastes both our time. If the number does not work for you, you know in ten seconds instead of after two calls. The prices are fixed, not starting points — I quote above them only when the scope is genuinely bigger than what is listed.",
  },
  {
    q: "What do you need from me to start?",
    a: "Your logo and brand colours if you have them, any copy or content you want used, and access to the domain. If you do not have copy, I write it — that is included, not an upsell. If you do not have a logo, I will tell you to get one before spending money on a page.",
  },
  {
    q: "Do you work with WordPress, Wix, or Squarespace?",
    a: "No. I build in Next.js and deploy as static files, which is why the pages render in about half a second and score 100 across all four Lighthouse categories. If you specifically need to edit a page builder yourself afterwards, I am the wrong person and I will say so on the first call.",
  },
  {
    q: "The case studies are concepts, not real clients. Why should I trust them?",
    a: "They are labelled as concepts because inventing client logos would be dishonest. What they prove is the thing you are actually buying: that I can design and build a page from scratch, make it fast, and make it accessible. Every one is live, with the source code public, so you can check the claims rather than take my word for them.",
  },
  {
    q: "What happens if something breaks after launch?",
    a: "Two weeks of fixes are included with every build, free. After that it is either a maintenance plan or an hourly fix — your choice, no pressure either way. Automations are the thing most likely to need attention, because the APIs they talk to change without warning.",
  },
  {
    q: "Do you take on work outside India?",
    a: "Yes — most of it. Prices are listed in INR above, with a USD equivalent behind the toggle. I work asynchronously and keep a few hours of overlap with US and European time zones for calls.",
  },
];
