import type { FaqItem } from "@/components/ui/faq";
import type { Plan } from "@/components/ui/pricing";
import type { Logo } from "@/components/ui/logos";

export const nav = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const hero = {
  badge: "Writes in your voice, not a robot's",
  titleLead: "Write it once.",
  titleRotating: [
    "Sound like yourself.",
    "Ship it the same day.",
    "Skip the blank page.",
  ],
  blurb:
    "Draftwise learns how your team already writes, then drafts the next thing in that voice — release notes, support replies, launch copy, the awkward email you have been avoiding since Tuesday.",
  primary: "Try it free",
  secondary: "See an example",
  note: "No credit card · Your writing is never used to train shared models",
};

export const logos: Logo[] = [
  { name: "Mercato", mark: "square" },
  { name: "Signalbox", mark: "bars" },
  { name: "Quillpath", mark: "slash" },
  { name: "Atlas Rail", mark: "triangle" },
  { name: "Kindling", mark: "ring" },
];

export const features = [
  {
    icon: "brain" as const,
    title: "A voice model, not a prompt",
    body: "Point Draftwise at your docs, your changelog, and your best support threads. It builds a style profile from what you have already published instead of asking you to describe your tone in an adjective.",
  },
  {
    icon: "layers" as const,
    title: "Formats that know their own rules",
    body: "A release note is not a landing page is not a bug apology. Each format carries its own structure, length, and register, so the first draft is already shaped correctly.",
  },
  {
    icon: "chat" as const,
    title: "Edits by conversation",
    body: "Highlight a paragraph and say make this shorter and less smug. Draftwise rewrites that paragraph only, keeps the rest untouched, and shows the diff.",
  },
  {
    icon: "team" as const,
    title: "One voice across the whole team",
    body: "Shared style guides, banned phrases, and approved product names. New hires write like they have been there two years, from their first week.",
  },
  {
    icon: "sparkle" as const,
    title: "Facts stay facts",
    body: "Link a source document and Draftwise cites it inline. Anything it could not verify is flagged in the margin rather than smoothed over.",
  },
  {
    icon: "pen" as const,
    title: "Lives where you already write",
    body: "Chrome extension, Slack, Notion, Linear, and a VS Code plugin for release notes. No new tab to remember.",
  },
];

export const demo = {
  prompt: "Release note · shipping today · friendly but precise",
  typed: `## Faster search, finally

Search used to take about four seconds on large
workspaces. It now takes under 300ms.

We rebuilt the index from scratch and moved it
off the main database. Nothing changes in how
you search — it just stops making you wait.

Rolling out to everyone through Thursday.`,
};

export const steps = [
  {
    n: "01",
    title: "Feed it what you've already written",
    body: "Connect Notion, Google Docs, your changelog, or paste in five things you are proud of. Draftwise reads for rhythm, sentence length, and the words you never use.",
  },
  {
    n: "02",
    title: "Ask for the thing you need",
    body: "Pick a format, give it the facts in whatever messy shape you have them, and get a draft that already sounds like your team wrote it.",
  },
  {
    n: "03",
    title: "Edit out loud",
    body: "Talk to the draft the way you would talk to a colleague. Every change is tracked, so you can always see what the model touched and put it back.",
  },
];

export const testimonial = {
  quote:
    "Our changelog went from monthly and apologetic to weekly and actually readable. The thing that sold the team was that nobody outside could tell which posts were drafted in Draftwise and which were not.",
  name: "Priya Raghunathan",
  role: "Head of Product Marketing, Signalbox",
  initials: "PR",
};

export const plans: Plan[] = [
  {
    name: "Writer",
    blurb: "For one person who writes a lot.",
    monthly: 19,
    annual: 15,
    cta: "Try it free",
    features: [
      "Unlimited drafts",
      "One voice profile",
      "All formats",
      "Chrome extension",
      "7-day version history",
    ],
  },
  {
    name: "Team",
    blurb: "For the people who own what the company sounds like.",
    monthly: 49,
    annual: 39,
    featured: true,
    cta: "Try it free",
    features: [
      "Everything in Writer",
      "Shared voice profiles and style guides",
      "Slack, Notion, and Linear integrations",
      "Source citing and fact flags",
      "Comment and approval flow",
      "Unlimited version history",
    ],
  },
  {
    name: "Company",
    blurb: "For organisations with a legal team.",
    monthly: 149,
    annual: 119,
    cta: "Contact sales",
    features: [
      "SSO and SCIM provisioning",
      "Private model instance",
      "Zero data retention",
      "Audit log and export API",
      "Onboarding and voice setup included",
    ],
  },
];

export const faqs: FaqItem[] = [
  {
    q: "Is my writing used to train your models?",
    a: "No. Your documents build a private style profile that only your workspace can use, and we contractually disable training on customer content with every model provider we work with.",
  },
  {
    q: "How is this different from pasting a prompt into a chatbot?",
    a: "A chatbot starts from zero every time. Draftwise starts from everything your team has already published, plus the format rules and banned phrases you have set, so the first draft needs editing rather than rewriting.",
  },
  {
    q: "Will it make things up?",
    a: "It will tell you when it might have. Anything not traceable to a linked source is flagged in the margin and left out of the summary, rather than being written confidently and quietly.",
  },
  {
    q: "What if our voice changes?",
    a: "The profile updates as you publish. You can also pin specific pieces as canonical examples, or fork a second profile for a different audience such as developer docs versus marketing.",
  },
  {
    q: "Which languages does it handle?",
    a: "Drafting works well in eleven languages. Voice matching is strongest in English, German, French, Spanish, and Portuguese, where we have enough signal to model register reliably.",
  },
];

export const footerColumns = [
  {
    title: "Product",
    links: ["Voice profiles", "Formats", "Integrations", "Fact checking"],
  },
  {
    title: "Resources",
    links: ["Style guide library", "Changelog", "Docs", "Community"],
  },
  {
    title: "Company",
    links: ["About", "Security", "Privacy", "Contact"],
  },
];
