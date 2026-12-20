/**
 * Content for the Northbridge Tools site.
 *
 * Northbridge Tools is the same fictional company used by the grounded
 * chatbot demo, and the facts here are kept consistent with the handbook that
 * chatbot answers from — 30-day returns, 24-month warranty, Leeds warehouse,
 * three support plans, no phone line. That consistency is the point: the site,
 * the chatbot, and the enquiry automation all belong to one client, so the
 * chatbot's answers can be checked against the pages around it.
 *
 * This doubles as the starting point for real multi-page client builds. Swap
 * this file and the pages follow.
 */

export const company = {
  name: "Northbridge Tools",
  tagline: "Precision measurement hardware for people who have to be right.",
  email: "support@northbridgetools.example",
  sales: "sales@northbridgetools.example",
  address: "Unit 7, Canal Mills, Armley Road, Leeds LS12 2QA, United Kingdom",
  hours: "Monday to Friday, 9:00am – 6:00pm GMT",
};

export const nav = [
  { label: "Equipment", href: "/work/northbridge/equipment" },
  { label: "Pricing", href: "/work/northbridge/pricing" },
  { label: "About", href: "/work/northbridge/about" },
  { label: "Notes", href: "/work/northbridge/notes" },
  { label: "Contact", href: "/work/northbridge/contact" },
];

export const home = {
  badge: "Dispatched same day on orders before 2pm GMT",
  title: "Measurement hardware that holds calibration between services.",
  blurb:
    "Laser levels, thermal probes, and torque instruments built for site work rather than catalogue photos. Twenty-four month warranty, thirty-day returns, and a support team that answers in writing.",
  primary: "See the equipment",
  secondary: "Talk to us about a fleet",
  note: "Free UK delivery over £75 · 24-month warranty on all hardware",
};

export const stats = [
  { figure: "24", unit: "month", label: "Warranty on every unit" },
  { figure: "30", unit: "day", label: "Returns, no restocking fee" },
  { figure: "2pm", unit: "cut-off", label: "Same-day dispatch from Leeds" },
  { figure: "7–10", unit: "days", label: "Typical warranty turnaround" },
];

export type Product = {
  slug: string;
  name: string;
  category: string;
  blurb: string;
  specs: { label: string; value: string }[];
  price: string;
};

export const products: Product[] = [
  {
    slug: "nb-laser-220",
    name: "NB-Laser 220",
    category: "Rotary laser level",
    blurb:
      "Self-levelling rotary laser for groundworks and ceiling grids. Survives being dropped off a tailgate, which is the actual design constraint on site.",
    specs: [
      { label: "Accuracy", value: "±1.5 mm at 30 m" },
      { label: "Range", value: "400 m with detector" },
      { label: "Ingress rating", value: "IP66" },
      { label: "Battery", value: "40 hours, hot-swap" },
    ],
    price: "£1,240",
  },
  {
    slug: "nb-therm-9",
    name: "NB-Therm 9",
    category: "Thermal probe set",
    blurb:
      "Four-probe thermal set for commissioning engineers. Logs to CSV over USB-C without a proprietary application in the way.",
    specs: [
      { label: "Range", value: "−40 °C to 600 °C" },
      { label: "Accuracy", value: "±0.3 °C" },
      { label: "Logging", value: "CSV over USB-C, no driver" },
      { label: "Probes", value: "4 included, K-type" },
    ],
    price: "£385",
  },
  {
    slug: "nb-torque-eco",
    name: "NB-Torque E-Series",
    category: "Digital torque wrench",
    blurb:
      "Digital torque wrench that keeps its calibration certificate in the handle, so the audit trail does not live in somebody's glovebox.",
    specs: [
      { label: "Range", value: "20 – 340 Nm" },
      { label: "Accuracy", value: "±2% clockwise" },
      { label: "Memory", value: "1,500 readings" },
      { label: "Certificate", value: "On-device, exportable" },
    ],
    price: "£620",
  },
  {
    slug: "nb-dist-pro",
    name: "NB-Dist Pro",
    category: "Laser distance meter",
    blurb:
      "Pocket distance meter with a screen readable in direct sun. Measures to 150 m and does the area and volume arithmetic on the device.",
    specs: [
      { label: "Range", value: "0.05 – 150 m" },
      { label: "Accuracy", value: "±1.0 mm" },
      { label: "Display", value: "Transflective, sunlight-readable" },
      { label: "Battery", value: "Rechargeable, 8,000 measurements" },
    ],
    price: "£195",
  },
  {
    slug: "nb-cal-bench",
    name: "NB-Cal Bench",
    category: "Calibration service",
    blurb:
      "Annual calibration for any instrument on this page, ours or anybody else's, returned with a UKAS-traceable certificate.",
    specs: [
      { label: "Turnaround", value: "3 business days" },
      { label: "Certificate", value: "UKAS-traceable, PDF and paper" },
      { label: "Collection", value: "Free over 5 units" },
      { label: "Loan units", value: "Available during service" },
    ],
    price: "£85 per instrument",
  },
  {
    slug: "nb-case-field",
    name: "NB-Case Field",
    category: "Transit case",
    blurb:
      "Foam-cut transit case sized for any two instruments above. Not exciting, and the single most common reason a warranty claim never happens.",
    specs: [
      { label: "Rating", value: "IP67, crush-tested" },
      { label: "Foam", value: "Cut to the instruments you own" },
      { label: "Weight", value: "3.1 kg empty" },
      { label: "Warranty", value: "Lifetime on the shell" },
    ],
    price: "£140",
  },
];

export type Plan = {
  name: string;
  price: string;
  cadence: string;
  blurb: string;
  features: string[];
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Standard",
    price: "£0",
    cadence: "included with any purchase",
    blurb: "Email support, business hours.",
    features: [
      "First response within 2 business days",
      "24-month hardware warranty",
      "30-day returns on resalable units",
      "Firmware updates and documentation",
    ],
  },
  {
    name: "Professional",
    price: "£45",
    cadence: "per month",
    blurb: "For teams who cannot wait two days.",
    featured: true,
    features: [
      "First response within 8 business hours",
      "Named engineer on every ticket",
      "Annual calibration included for 3 instruments",
      "Loan unit during any warranty repair",
      "Escalation to the support lead on request",
    ],
  },
  {
    name: "Enterprise",
    price: "£180",
    cadence: "per month",
    blurb: "For fleets where downtime stops a site.",
    features: [
      "First response within 2 business hours, weekends included",
      "Advance replacement shipped before the faulty unit returns",
      "Calibration included across the whole fleet",
      "Quarterly fleet report and asset register",
      "Named account engineer and a direct line",
    ],
  },
];

export const faq = [
  {
    q: "Is there a phone number?",
    a: "No. Support is email and in-app chat only, deliberately, so that every request and every answer has a written record you can point at later. Enterprise accounts get a direct line to their named engineer.",
  },
  {
    q: "What does the warranty actually cover?",
    a: "Twenty-four months from delivery, covering manufacturing defects and component failure under normal use. Not accidental damage, liquid ingress, or cosmetic wear. Opening a unit does not void it, though damage caused while doing so is not covered.",
  },
  {
    q: "Can I return a custom-configured unit?",
    a: "Only inside the first 24 hours, before assembly starts. After that it cannot be resold, so it cannot be returned. Standard units are returnable for 30 days in resalable condition with their packaging.",
  },
  {
    q: "Do you offer education or charity pricing?",
    a: "Twenty per cent on hardware for registered schools, universities and charities. Email proof of status to sales before ordering — it cannot be applied retrospectively.",
  },
];

export type Note = {
  slug: string;
  title: string;
  date: string;
  readingTime: string;
  summary: string;
  body: string[];
};

export const notes: Note[] = [
  {
    slug: "why-we-have-no-phone-number",
    title: "Why we do not have a support phone number",
    date: "2026-11-18",
    readingTime: "4 min",
    summary:
      "A phone line looks like better service and usually delivers worse. What we chose instead, and the cost of choosing it.",
    body: [
      "Every few months a customer tells us that a company our size should have a phone number. They are not wrong to ask. A phone call feels like progress in a way that an email does not, and when an instrument is dead on a Friday afternoon, feeling like progress matters.",
      "We still do not have one, and the reason is the thing that happens after the call ends. A phone conversation leaves no record either side can check. Two months later, when the warranty claim is being assessed, nobody can establish what was promised, by whom, or what the engineer suggested trying first. The customer remembers one version and the company remembers another, and the customer loses that argument roughly every time.",
      "Written support is slower at the start and much faster at the end. The engineer who picks up your ticket can read the whole history in forty seconds rather than asking you to tell the story again. When a fault turns out to be a batch issue, we can search every ticket that mentioned it instead of relying on who happened to remember a call.",
      "The honest cost is that a first email always feels less responsive than a ringing phone, however fast it arrives. We try to pay that back with specificity: a named engineer rather than a queue number, a real answer rather than a request for more details, and an escalation path you can trigger yourself by replying with the word 'escalate'.",
      "Enterprise accounts do get a direct line, because when a stopped site is costing thousands an hour the calculus genuinely changes. For everyone else, the written record is worth more than the dial tone — and we would rather say so plainly than pretend the phone line is coming.",
    ],
  },
  {
    slug: "calibration-drift-field-instruments",
    title: "How far field instruments actually drift in a year",
    date: "2026-10-07",
    readingTime: "6 min",
    summary:
      "We measured 240 instruments returning for annual calibration. The drift was smaller than most people fear and concentrated in places nobody checks.",
    body: [
      "Everyone in this trade has an opinion about calibration drift and almost nobody has numbers. We had 240 instruments come back through the calibration bench over twelve months, so we wrote down what we found.",
      "The headline is dull in a useful way: 71% of instruments came back inside their stated tolerance with no adjustment needed. Of the 29% that needed adjustment, most were out by less than half the tolerance band again — detectable, not dangerous.",
      "Where it got interesting was the distribution. Drift did not correlate with age anything like as strongly as it correlated with transit. Instruments that lived in a cut-foam case drifted roughly half as much as identical instruments that lived loose in a van. That is not a surprising mechanism, but the size of the effect was larger than we expected, and it is the cheapest intervention available to anyone reading this.",
      "Thermal probes were the exception to the good news. Probes used above 400 °C drifted considerably faster than the rest of the sample, and the drift was one-directional — they read low as they age, which is the dangerous direction for a commissioning engineer signing off a system.",
      "The practical conclusion we draw: annual calibration is the right interval for levels and torque instruments in reasonable conditions, six months is the honest interval for high-temperature probe work, and a £140 transit case buys more accuracy than a £600 upgrade does.",
    ],
  },
  {
    slug: "reading-a-calibration-certificate",
    title: "How to read a calibration certificate without taking it on trust",
    date: "2026-09-02",
    readingTime: "5 min",
    summary:
      "Four things on a certificate that tell you whether it means anything, and the one phrase that usually means it does not.",
    body: [
      "A calibration certificate is a document that is designed to be filed rather than read, which is how certificates that mean very little stay in circulation. Four things on the page tell you whether yours is worth anything.",
      "First, traceability. The certificate should name the standard the measurement chains back to, and the chain should terminate at a national measurement institute. If it says 'calibrated against factory reference' and stops there, you have a statement about somebody's internal process and not a measurement.",
      "Second, the uncertainty figure. A certificate that reports a reading without an uncertainty is reporting half a result. If the stated uncertainty is a similar size to the tolerance you are working to, the certificate cannot actually tell you whether the instrument passes.",
      "Third, as-found and as-left readings. A certificate showing only as-left values hides whether the instrument was in tolerance when it arrived — which is exactly what you need to know when deciding whether last year's work needs revisiting.",
      "Fourth, the environmental conditions. Temperature and humidity at the time of calibration belong on the page, because a measurement made at 28 °C does not describe how the instrument behaves at 4 °C on a January roof.",
      "The phrase to be wary of is 'certificate of conformance'. It is not a calibration certificate. It says that a unit left the factory matching its specification, which is a reasonable thing to say and tells you nothing about the instrument in your hand today.",
    ],
  },
];
