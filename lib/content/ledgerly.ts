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
  badge: "Trusted by 28,000 independents",
  title: "Invoicing that chases the money so you don't have to.",
  blurb:
    "Send an invoice in forty seconds, get paid by card or bank transfer, and let Ledgerly handle the polite reminders. Built for freelancers, studios, and anyone who bills their own clients.",
  primary: "Create your first invoice",
  secondary: "See a sample invoice",
  note: "Free on your first 5 invoices a month · No card required",
};

export const logos: Logo[] = [
  { name: "Studio Ovell", mark: "circle" },
  { name: "Harbour & Co", mark: "square" },
  { name: "Fieldnote", mark: "slash" },
  { name: "Rowan Design", mark: "ring" },
  { name: "Bellweather", mark: "triangle" },
];

export const features = [
  {
    icon: "invoice" as const,
    title: "Invoices that look like you charge well",
    body: "Clean, typeset templates with your logo and colours. No watermark on any plan, including the free one, because a watermark on your invoice costs you money.",
  },
  {
    icon: "repeat" as const,
    title: "Retainers on autopilot",
    body: "Set a recurring invoice once and it goes out on the same day every month, with the card already on file. Clients can update their own payment details without emailing you.",
  },
  {
    icon: "clock" as const,
    title: "Reminders you don't have to write",
    body: "Three nudges, escalating in tone, sent on a schedule you choose. Ledgerly stops the moment payment lands, so nobody gets chased for money they already sent.",
  },
  {
    icon: "bank" as const,
    title: "Paid by card, bank, or direct debit",
    body: "Clients pick what suits them. Bank transfers are matched to invoices automatically, so reconciling your month takes a glance instead of an evening.",
  },
  {
    icon: "globe" as const,
    title: "Bill in 42 currencies",
    body: "Charge in your client's currency, get paid in yours, and see the exact conversion before you send. VAT, GST, and reverse-charge handled by region.",
  },
  {
    icon: "lock" as const,
    title: "Books your accountant will accept",
    body: "Export to Xero, QuickBooks, or a plain CSV. Every invoice keeps an immutable audit trail of when it was sent, viewed, and paid.",
  },
];

export const steps = [
  {
    n: "01",
    title: "Add the client once",
    body: "Name, email, billing address, preferred currency. Ledgerly remembers the rest — rates, payment terms, and the tax treatment that applies to them.",
  },
  {
    n: "02",
    title: "Bill the work",
    body: "Type line items, pull hours from your timer, or duplicate last month in one click. The total, tax, and due date fill themselves in.",
  },
  {
    n: "03",
    title: "Get paid, and stop thinking about it",
    body: "Your client pays from the email. You get a notification, the invoice marks itself settled, and the reminder sequence cancels on its own.",
  },
];

export const numbers = [
  { value: "11 days", label: "faster payment on average" },
  { value: "94%", label: "of invoices paid without a chase" },
  { value: "40 sec", label: "median time to send an invoice" },
];

export const testimonial = {
  quote:
    "I used to spend the last Friday of every month writing invoices and the first Friday of the next one asking about them. That is gone. I set up four retainers in Ledgerly and have not sent a payment reminder by hand since.",
  name: "Tobias Lund",
  role: "Independent brand designer, Copenhagen",
  initials: "TL",
};

export const plans: Plan[] = [
  {
    name: "Solo",
    blurb: "For one person billing a handful of clients.",
    monthly: 9,
    annual: 7,
    cta: "Start free",
    features: [
      "Unlimited clients",
      "20 invoices per month",
      "Card and bank transfer payments",
      "Automatic payment reminders",
      "Xero and QuickBooks export",
    ],
  },
  {
    name: "Studio",
    blurb: "For small teams and anyone running retainers.",
    monthly: 29,
    annual: 23,
    featured: true,
    cta: "Start free",
    features: [
      "Unlimited invoices",
      "Recurring invoices and saved cards",
      "Multi-currency with live conversion",
      "Quotes, deposits, and part payments",
      "3 team members included",
      "Custom branding and domains",
    ],
  },
  {
    name: "Agency",
    blurb: "For studios billing across entities and regions.",
    monthly: 79,
    annual: 63,
    cta: "Talk to us",
    features: [
      "Unlimited team members",
      "Multiple legal entities",
      "Approval workflows",
      "Per-project profitability",
      "Priority support with a named contact",
    ],
  },
];

export const faqs: FaqItem[] = [
  {
    q: "What does Ledgerly charge on top of payments?",
    a: "Nothing. You pay your card processor's standard rate directly and we take no cut of the payment. The subscription is the only thing you pay us.",
  },
  {
    q: "Can I use my own invoice template?",
    a: "You can upload your logo, set your brand colours and typeface, and adjust the layout. If you need an exact match to an existing template, send it to support and we will build it for you on Studio and above.",
  },
  {
    q: "What happens if a client never pays?",
    a: "After the reminder sequence finishes, Ledgerly can issue a formal late-payment notice with statutory interest calculated for your jurisdiction. You decide whether to send it; we never contact your client without your say-so.",
  },
  {
    q: "Does it handle VAT and reverse charge?",
    a: "Yes, for the UK, EU, Australia, Canada, and the US. Set the client's region and Ledgerly applies the right treatment and the required wording on the invoice itself.",
  },
  {
    q: "Can I move my old invoices in?",
    a: "Import a CSV from your current tool, or connect Xero and QuickBooks and we will pull in historic invoices and clients so your reporting is not split across two systems.",
  },
];

export const footerColumns = [
  {
    title: "Product",
    links: ["Invoicing", "Recurring billing", "Quotes", "Expenses", "Reports"],
  },
  {
    title: "Resources",
    links: ["Invoice templates", "Late payment guide", "Help centre", "Blog"],
  },
  {
    title: "Company",
    links: ["About", "Pricing", "Terms", "Privacy"],
  },
];
