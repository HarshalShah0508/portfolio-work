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
