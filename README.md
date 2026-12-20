# SaaS landing page concepts

Three original SaaS landing pages, designed and built from scratch in Next.js
and Tailwind CSS. Portfolio work — the products are fictional.

| Route | Product | Direction |
| --- | --- | --- |
| `/pulsegrid` | Product analytics | Dark and technical. SVG dashboard mockup, code walkthrough, funnel with drop-off insight. |
| `/ledgerly` | Invoicing for freelancers | Light and editorial. Serif headlines, floating invoice mockup, whitespace over gradients. |
| `/draftwise` | AI writing assistant | Bold and high contrast. Oversized display type, rotating headline, self-typing draft demo. |

`/` lists all three.

## These products are not real

Pulsegrid, Ledgerly, and Draftwise do not exist. The companies named in the
logo strips and the people quoted in the testimonials are invented. Nothing
here reproduces client work. These pages exist to demonstrate landing page
development, and they say so on the index page and in the footer of every
concept.

## Running it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

## What is deliberately not here

No UI kit, no component library, and no animation library. Every section,
chart, icon, and mockup is written for these pages. The only runtime
dependencies are React and Next.js.

That is the point of the exercise — these pages are a demonstration of
writing production front-end code, so importing someone else's components
would defeat it. It also keeps the bundle small enough to reach 100 on
Lighthouse performance without further tuning.

## Scores

All four routes score 100 for performance, accessibility, best practices,
and SEO in Lighthouse (desktop preset, local production build).

```bash
npm run build && npm start
npx lighthouse http://localhost:3000/pulsegrid --preset=desktop \
  --only-categories=performance,accessibility,best-practices,seo
```

## Notes on a few decisions

**Theming.** Each concept is a wrapper class (`.theme-pulsegrid`, and so on)
that redefines a set of CSS custom properties in `app/globals.css`. The
shared primitives in `components/ui` only ever reference the semantic tokens
— `bg`, `surface`, `ink`, `muted`, `accent` — which is what lets one set of
components render three pages that look nothing alike.

**Scroll reveals.** `components/ui/reveal.tsx` hides nothing in the
server-rendered HTML. It hides itself after mount, and only when it is below
the fold. An earlier version hid everything via CSS until an observer fired,
which meant a page whose content sat entirely inside reveals never recorded
a First Contentful Paint at all. Visible-by-default avoids that whole class
of problem, and a blocked bundle costs nothing.

**Reduced motion.** Honoured everywhere. The typing demo shows the finished
draft rather than a faster animation, and the rotating headline stops.

**Contrast.** Two palette colours were changed after an audit rather than
left as designed: Pulsegrid's violet (4.35:1 → 5.84:1 against white button
text) and Ledgerly's gold accent (3.32:1 → 5.61:1 against the page ground).

## Scripts

```bash
node scripts/audit.mjs       # overflow check + screenshots at 390 / 768 / 1440
node scripts/shoot.mjs       # gallery images  → out-gallery/
node scripts/casestudy.mjs   # case-study PDF  → out-gallery/
```

All three expect a production build served on `:4321`:

```bash
npm run build && npx next start -p 4321
```

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 ·
statically generated · deployed on Vercel.

## The services page

`/hire` is the one route here that is not a concept. It is the client-facing
services site: positioning, case studies, published fixed prices in USD and
INR, process, and a working enquiry form.

Its performance claims are gated rather than asserted:

```bash
npm run build
npx next start -p 4321
npm run lighthouse     # fails if any desktop category drops below 100
```

The enquiry form posts to `/api/enquiry`, which forwards to whatever
`ENQUIRY_WEBHOOK_URL` points at — in practice the SmartFlow intake, which
handles validation, duplicate checking, the Sheets write, the customer
acknowledgement, and the owner alert. With the variable unset the route
returns 503 and the form tells the visitor to email instead, because a form
that looks like it sent and did not is worse than no form at all.

```bash
# .env.local
ENQUIRY_WEBHOOK_URL=https://your-n8n-host/webhook/enquiry
```

## Generated assets

`public/case-studies/clinic/clinic-hero-unoptimized.jpg` is a 5.9 MB image
produced by `scripts/make-heavy-image.mjs`. It is committed rather than
generated at build time because the "before" page in the clinic case study
needs it in production, and because the measurements quoted in that case study
only hold if the asset is byte-for-byte the one that was measured.
