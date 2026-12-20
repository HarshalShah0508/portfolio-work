import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Three SaaS landing page concepts",
  description:
    "Three original SaaS landing pages designed and built from scratch in Next.js and Tailwind CSS — dark and technical, light and editorial, bold and loud. No templates, no page builders.",
  alternates: { canonical: "/concepts" },
};

const concepts = [
  {
    href: "/pulsegrid",
    name: "Pulsegrid",
    category: "Product analytics",
    blurb:
      "Dark and technical. A dashboard mockup built entirely in SVG, code samples in the walkthrough, and a funnel that explains its own drop-off.",
    swatches: ["#07070b", "#6b3ff0", "#2fd4c8"],
    tags: ["Dark UI", "SVG charts", "Developer-facing"],
  },
  {
    href: "/ledgerly",
    name: "Ledgerly",
    category: "Invoicing for independents",
    blurb:
      "Light, warm, and calm. Serif headlines, a floating invoice mockup, and a layout that leans on whitespace instead of gradients.",
    swatches: ["#fbfaf7", "#1f6b4a", "#7d610f"],
    tags: ["Light UI", "Editorial type", "Trust-forward"],
  },
  {
    href: "/draftwise",
    name: "Draftwise",
    category: "AI writing assistant",
    blurb:
      "Loud and high contrast. Oversized display type, a rotating headline, and a draft that types itself out once when it scrolls into view.",
    swatches: ["#0d0b08", "#ff5a1f", "#ffd166"],
    tags: ["Bold display", "Motion", "Product demo"],
  },
];

export default function Home() {
  return (
    <div className="theme-index min-h-screen bg-bg text-ink font-sans">
      <Container className="py-20 sm:py-28">
        <Reveal>
          <Link
            href="/"
            className="font-mono text-xs uppercase tracking-[0.2em] text-accent-2 transition-colors hover:text-ink"
          >
            ← Harshal Shah
          </Link>
          <h1 className="balance mt-5 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
            Three SaaS landing pages, built the way I build client work.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Each page below is an original concept for a product that does not
            exist, designed and coded from scratch in Next.js and Tailwind CSS.
            No templates, no page builders, no component library — every
            section, chart, and mockup here is hand-written and ships as static
            HTML.
          </p>
        </Reveal>

        <div className="mt-16 flex flex-col gap-5">
          {concepts.map((concept, i) => (
            <Reveal key={concept.href} delay={i * 0.08}>
              <Link
                href={concept.href}
                className="group grid gap-6 rounded-card border border-line bg-surface p-7 transition-colors duration-300 hover:border-accent-2 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-2xl font-semibold tracking-tight">
                      {concept.name}
                    </h2>
                    <span className="text-sm text-muted">
                      {concept.category}
                    </span>
                  </div>

                  <p className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-muted">
                    {concept.blurb}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {concept.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-line px-3 py-1 font-mono text-[0.68rem] text-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center gap-5 sm:flex-col sm:items-end sm:gap-4">
                  <div className="flex gap-1.5" aria-hidden>
                    {concept.swatches.map((hex) => (
                      <span
                        key={hex}
                        className="h-7 w-7 rounded-full border border-line"
                        style={{ background: hex }}
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-ink">
                    View page
                    <span
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-16 grid gap-8 border-t border-line pt-10 sm:grid-cols-3">
            <div>
              <h2 className="text-sm font-semibold text-ink">Built with</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Next.js 16 (App Router), TypeScript, and Tailwind CSS v4. No
                UI library and no animation library — every component here is
                written for these pages. Statically generated, deployed on
                Vercel.
              </p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-ink">
                Accessibility and performance
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Semantic landmarks, keyboard-navigable menus and accordions,
                visible focus rings, and motion disabled for anyone who asks
                for reduced motion.
              </p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-ink">A note on these</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Pulsegrid, Ledgerly, and Draftwise are fictional. The companies
                named in the logo strips and testimonials are invented too —
                these are design concepts, not case studies of real clients.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </div>
  );
}
