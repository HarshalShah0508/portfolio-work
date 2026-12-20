import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/button";
import { Card, Container, Section, SectionHeading } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { faq, home, notes, products, stats } from "@/lib/content/northbridge";

export const metadata: Metadata = {
  title: { absolute: "Northbridge Tools — precision measurement hardware" },
  alternates: { canonical: "/work/northbridge" },
};

export default function NorthbridgeHome() {
  const featured = products.slice(0, 3);
  const latest = notes[0];

  return (
    <>
      {/* Hero ------------------------------------------------------------ */}
      <Section className="pt-14 sm:pt-20">
        <div className="flex flex-col items-start gap-6">
          <Badge>
            <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
            {home.badge}
          </Badge>

          <h1 className="balance max-w-3xl text-4xl font-semibold leading-[1.07] tracking-tight sm:text-5xl">
            {home.title}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {home.blurb}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/work/northbridge/equipment"
              className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-7 text-[0.95rem] font-medium text-on-accent transition-opacity hover:opacity-90"
            >
              {home.primary}
            </Link>
            <Link
              href="/work/northbridge/contact"
              className="inline-flex h-12 items-center justify-center rounded-full border border-line bg-surface px-7 text-[0.95rem] font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {home.secondary}
            </Link>
          </div>

          <p className="font-mono text-xs text-muted">{home.note}</p>
        </div>
      </Section>

      {/* Stats ----------------------------------------------------------- */}
      <Container>
        <Reveal>
          <dl className="grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((item) => (
              <div key={item.label} className="bg-surface p-6">
                <dt className="sr-only">{item.label}</dt>
                <dd>
                  <span className="font-mono text-3xl font-semibold tracking-tight text-ink tabular-nums">
                    {item.figure}
                  </span>{" "}
                  <span className="font-mono text-xs text-muted">
                    {item.unit}
                  </span>
                  <span className="mt-2 block text-sm leading-snug text-ink">
                    {item.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>

      {/* Featured equipment ---------------------------------------------- */}
      <Section>
        <SectionHeading
          align="left"
          eyebrow="Equipment"
          title="Three things most of our customers start with."
          blurb="Full specifications and prices are on the equipment page — nothing is hidden behind a quote request."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {featured.map((product, i) => (
            <Reveal key={product.slug} delay={i * 0.06} className="flex">
              <Card className="flex h-full w-full flex-col p-7">
                <p className="font-mono text-xs text-accent-2">
                  {product.category}
                </p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight">
                  {product.name}
                </h3>
                <p className="mt-2 grow text-sm leading-relaxed text-muted">
                  {product.blurb}
                </p>
                <p className="mt-5 border-t border-line pt-4 font-mono text-sm font-semibold tabular-nums text-ink">
                  {product.price}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>

        <Link
          href="/work/northbridge/equipment"
          className="mt-10 inline-flex items-center gap-1.5 text-sm font-medium text-accent"
        >
          All equipment and specifications
          <span aria-hidden>→</span>
        </Link>
      </Section>

      {/* Why -------------------------------------------------------------- */}
      <Section className="bg-surface-2">
        <SectionHeading
          align="left"
          eyebrow="How we work"
          title="Three commitments, each with a number attached."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Everything in writing",
              body: "No phone line, on purpose. Every request and every answer has a written record, with a named engineer on each ticket rather than a queue number.",
            },
            {
              title: "Calibration, not just supply",
              body: "We calibrate any instrument on the equipment page — ours or anyone else's — and return it with a UKAS-traceable certificate in three business days.",
            },
            {
              title: "Stock in Leeds, not in transit",
              body: "Orders placed before 2pm GMT ship the same day from our own warehouse. If something is out of stock the page says so before you order it.",
            },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06} className="flex">
              <Card className="h-full w-full p-7">
                <h3 className="text-lg font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.body}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Latest note ------------------------------------------------------ */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            align="left"
            eyebrow="From the notes"
            title="We publish what we measure."
            blurb="Including when it is inconvenient for us."
          />

          <Card className="p-7 sm:p-9">
            <p className="font-mono text-xs text-accent-2">
              {new Date(latest.date).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}{" "}
              · {latest.readingTime}
            </p>
            <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-tight">
              {latest.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {latest.summary}
            </p>
            <Link
              href={`/work/northbridge/notes/${latest.slug}`}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent"
            >
              Read it
              <span aria-hidden>→</span>
            </Link>
          </Card>
        </div>
      </Section>

      {/* FAQ --------------------------------------------------------------- */}
      <Section className="bg-surface-2">
        <SectionHeading
          align="left"
          eyebrow="Questions"
          title="Asked before most orders."
        />

        <dl className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {faq.map((item) => (
            <div key={item.q}>
              <dt className="text-[0.98rem] font-semibold text-ink">{item.q}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">
                {item.a}
              </dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
