import type { FaqItem } from "@/components/ui/faq";

/**
 * Content for the Thirty-Two Dental redesign.
 *
 * The clinic is invented. The copy is written the way a real clinic's copy
 * should be: the things a nervous patient actually wants answered before they
 * call — what it costs, whether it will hurt, how long it takes, and whether
 * they can be seen today — instead of "state of the art infrastructure".
 */

export const clinic = {
  name: "Thirty-Two Dental",
  phone: "+91 22 4000 0000",
  phoneHref: "tel:+912240000000",
  whatsappHref: "https://wa.me/912240000000",
  area: "Andheri West, Mumbai",
  address: "2nd floor, Sundar Chambers, Link Road, Andheri West, Mumbai 400053",
  hours: [
    { days: "Monday – Friday", time: "9:30am – 8:00pm" },
    { days: "Saturday", time: "9:30am – 6:00pm" },
    { days: "Sunday", time: "Emergencies only" },
  ],
};

export const nav = [
  { label: "Treatments", href: "#treatments" },
  { label: "Prices", href: "#prices" },
  { label: "Visiting", href: "#visiting" },
  { label: "Questions", href: "#faq" },
];

export const hero = {
  badge: "Same-day emergency slots kept open every weekday",
  title: "Toothache today? We keep slots free for exactly that.",
  blurb:
    "A dental clinic in Andheri West where the price is agreed before treatment starts, appointments run to time, and nobody is talked into work they do not need.",
  primary: "Call the clinic",
  secondary: "See treatment prices",
  note: "Open until 8pm on weekdays · First consultation ₹300",
};

export const assurances = [
  {
    title: "The price is agreed first",
    body: "You get the full cost in writing before any treatment begins. If something changes mid-treatment, we stop and ask rather than adding it to the bill.",
  },
  {
    title: "Appointments run to time",
    body: "We book fewer people per hour than we could. If we are running more than fifteen minutes late, we call you before you leave the house.",
  },
  {
    title: "Nobody is upsold",
    body: "If a tooth can be watched instead of filled, we will say so. A second opinion on anything expensive is free, including on work we quoted for ourselves.",
  },
];

export type Treatment = {
  name: string;
  body: string;
  detail: string;
};

export const treatments: Treatment[] = [
  {
    name: "Toothache and emergencies",
    body: "Pain, a cracked tooth, a lost filling, swelling. Seen the same day on weekdays.",
    detail: "Usually one visit, 30–45 minutes",
  },
  {
    name: "Cleaning and gum care",
    body: "Scaling, polishing, and a plain explanation of what is causing the bleeding rather than a lecture about flossing.",
    detail: "One visit, 40 minutes",
  },
  {
    name: "Fillings",
    body: "Tooth-coloured composite, matched to the shade of the tooth beside it. No amalgam.",
    detail: "One visit per tooth, 30 minutes",
  },
  {
    name: "Root canal",
    body: "Done under local anaesthetic by an endodontist. Most people describe it as uncomfortable rather than painful.",
    detail: "One or two visits, 60–90 minutes",
  },
  {
    name: "Braces and aligners",
    body: "Metal braces, ceramic braces, or clear aligners. We tell you which of the three actually suits your case and why.",
    detail: "12–24 months, reviewed monthly",
  },
  {
    name: "Implants and crowns",
    body: "Replacing a missing tooth, or capping one that has been through a root canal. Titanium implants, zirconia crowns.",
    detail: "3–4 visits over 3 months",
  },
];

export type PriceRow = {
  treatment: string;
  from: string;
  note: string;
};

export const prices: PriceRow[] = [
  { treatment: "Consultation and examination", from: "₹300", note: "Waived if you go ahead with treatment the same day" },
  { treatment: "Cleaning and polishing", from: "₹1,200", note: "Both arches, one sitting" },
  { treatment: "Composite filling", from: "₹1,500", note: "Per tooth, tooth-coloured" },
  { treatment: "Root canal", from: "₹6,000", note: "Front tooth; molars from ₹8,500" },
  { treatment: "Zirconia crown", from: "₹9,000", note: "Per tooth, including fitting" },
  { treatment: "Titanium implant", from: "₹28,000", note: "Implant and crown, staged over 3 months" },
  { treatment: "Clear aligners", from: "₹1,20,000", note: "Full course, payable in monthly instalments" },
];

export const faq: FaqItem[] = [
  {
    q: "Will the root canal hurt?",
    a: "Not during. The tooth is fully numb and most people say the worst part is holding their mouth open. For a day or two afterwards it will feel bruised when you bite on it, which ordinary painkillers handle. If it hurts more than that, call us — that is not normal and we will see you.",
  },
  {
    q: "Can I pay in instalments?",
    a: "For anything over ₹20,000, yes — split across the course of treatment at no extra cost. We are not a finance company and there is no interest; we simply stage the payments alongside the visits.",
  },
  {
    q: "Do you take insurance?",
    a: "We give you an itemised invoice and the treatment codes your insurer will ask for, and we fill in pre-authorisation forms if your policy needs them. We are not on any insurer's cashless panel, so you pay us and claim it back.",
  },
  {
    q: "I have not been to a dentist in years and I am embarrassed.",
    a: "We hear this most days. Nobody will comment on it. The first visit is a look, an X-ray if needed, and a written plan in the order things actually need doing — you decide what to start with and when.",
  },
  {
    q: "Is there parking?",
    a: "Paid parking in the building's basement, entrance on the service lane. The clinic is a seven-minute walk from Andheri station's west exit if you would rather not drive.",
  },
  {
    q: "What if I need to cancel?",
    a: "Tell us before the morning of the appointment and there is no charge. We keep a short notice list, so a cancellation usually goes to someone in pain the same day.",
  },
];

/* ---------------------------------------------------------------------------
   Case-study measurements

   Taken from a local production build with Lighthouse's default mobile
   profile (slow 4G, 4x CPU throttling), which is the profile that matters for
   a clinic — almost everyone arrives on a phone. Re-measure with:

     npm run build && npx next start -p 4321
     npx lighthouse http://localhost:4321/work/thirtytwo-dental/before
     npx lighthouse http://localhost:4321/work/thirtytwo-dental

   Last measured 19 December 2026. Change these only from a fresh run.
--------------------------------------------------------------------------- */

export type Measurement = {
  metric: string;
  before: string;
  after: string;
  betterIs: "higher" | "lower";
  note: string;
};

export const measurements: Measurement[] = [
  {
    metric: "Performance",
    before: "48",
    after: "93",
    betterIs: "higher",
    note: "Lighthouse score out of 100",
  },
  {
    metric: "Accessibility",
    before: "86",
    after: "100",
    betterIs: "higher",
    note: "Contrast, labels, heading order",
  },
  {
    metric: "SEO",
    before: "54",
    after: "100",
    betterIs: "higher",
    note: "Crawlability, metadata, tap targets",
  },
  {
    metric: "Largest contentful paint",
    before: "32.6s",
    after: "3.0s",
    betterIs: "lower",
    note: "Time until the main content appears",
  },
  {
    metric: "Page weight",
    before: "6,261 KB",
    after: "335 KB",
    betterIs: "lower",
    note: "Everything the phone has to download",
  },
];

export type Failure = {
  title: string;
  problem: string;
  cost: string;
  fix: string;
};

export const failures: Failure[] = [
  {
    title: "The viewport was pinned to 980 pixels",
    problem:
      "One line in the page head told every phone to render the site at desktop width. The result is the whole layout shrunk to thumbnail size, with text at roughly 4px and every link too small to hit.",
    cost:
      "On a phone — which is where almost every 'dentist near me' search happens — the site is unusable without pinch-zooming around it.",
    fix: "Built mobile-first and tested at 390px, 768px, and 1440px with an automated overflow check on every build.",
  },
  {
    title: "A 5.9 MB photo in the hero",
    problem:
      "A 3200×2133 camera photo, uncompressed, displayed in a 980×420 slot. The browser downloads all 5.9 MB and then throws most of the pixels away.",
    cost:
      "32.6 seconds before the main content appeared on a throttled mobile connection. Nobody in pain waits 32 seconds.",
    fix: "The hero is now hand-drawn inline SVG — a few kilobytes, sharp at any size, and no stock photo of a stranger in a dental chair.",
  },
  {
    title: "A render-blocking script before any content",
    problem:
      "A synchronous script ran for 450ms before the browser was allowed to paint anything, which is what a stack of unexamined plugins does to a page.",
    cost: "Almost half a second of guaranteed blank screen on every visit, before the images even start.",
    fix: "No blocking scripts. The page is statically generated and the only JavaScript is for the accordion and the mobile menu.",
  },
  {
    title: "The phone number was an image",
    problem:
      "The number sat inside a graphic in the header. It cannot be tapped, cannot be copied, cannot be read by a screen reader, and search engines cannot see it at all.",
    cost:
      "The single most valuable element on a clinic site — the thing the whole page exists to produce — was the one thing that did not work.",
    fix: "A real `tel:` link in the header, in the hero, in the visiting section, and in the closing block. One tap, four places.",
  },
  {
    title: "Nothing a patient actually wanted to know",
    problem:
      "Two paragraphs about 'state of the art infrastructure', 13px grey-on-white body text, four competing h1 headings, no meta description, and a form whose inputs had placeholders instead of labels.",
    cost:
      "A nervous patient cannot find out what a root canal costs, whether it hurts, or whether the clinic is open this evening.",
    fix: "Published prices, honest answers about pain and payment plans, visiting hours, and a labelled form. The copy answers the questions people actually ring up to ask.",
  },
];
