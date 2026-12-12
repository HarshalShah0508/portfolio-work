import type { Metadata } from "next";
import { Nav } from "@/components/ui/nav";
import { Footer } from "@/components/ui/footer";
import { Button, Badge } from "@/components/ui/button";
import { Container, Section, SectionHeading, Card } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { LogoStrip } from "@/components/ui/logos";
import { Pricing } from "@/components/ui/pricing";
import { Faq } from "@/components/ui/faq";
import { Icon } from "@/components/ui/icons";
import { InvoiceVisual } from "@/components/ledgerly/invoice";
import * as c from "@/lib/content/ledgerly";

export const metadata: Metadata = {
  title: "Ledgerly — Invoicing for independents",
  description:
    "Invoicing that chases the money so you don't have to. A light, calm SaaS landing page concept built in Next.js.",
};

function Mark() {
  return (
    <span
      aria-hidden
      className="flex h-7 w-7 items-center justify-center rounded-full"
      style={{ background: "var(--accent)" }}
    >
      <svg
        viewBox="0 0 16 16"
        className="h-3.5 w-3.5"
        fill="none"
        stroke="var(--on-accent)"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        <path d="M4 11.5V6M8 11.5V4M12 11.5V8" />
      </svg>
    </span>
  );
}

export default function LedgerlyPage() {
  return (
    <div
      id="top"
      className="theme-ledgerly min-h-screen bg-bg text-ink font-sans"
    >
      <Nav
        brand="Ledgerly"
        mark={<Mark />}
        links={c.nav}
        cta="Start free"
        ctaHref="#pricing"
      />

      {/* Hero ------------------------------------------------------------ */}
      <div className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 20% 0%, color-mix(in oklab, var(--accent) 9%, transparent), transparent)",
          }}
        />
        <Container className="relative py-16 sm:py-24">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
            <div>
              <Reveal>
                <Badge>
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: "var(--accent)" }}
                  />
                  {c.hero.badge}
                </Badge>
              </Reveal>

              <Reveal delay={0.05}>
                <h1
                  className="balance mt-6 max-w-xl text-4xl leading-[1.08] tracking-tight sm:text-[3.4rem]"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {c.hero.title}
                </h1>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-[1.05rem]">
                  {c.hero.blurb}
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Button href="#pricing" size="lg">
                    {c.hero.primary}
                  </Button>
                  <Button href="#features" size="lg" variant="secondary">
                    {c.hero.secondary}
                  </Button>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="mt-5 text-[0.8rem] text-muted">{c.hero.note}</p>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <InvoiceVisual />
            </Reveal>
          </div>
        </Container>
      </div>

      <LogoStrip label="Billing happily with Ledgerly" logos={c.logos} />

      {/* Numbers --------------------------------------------------------- */}
      <Section className="py-16 sm:py-20">
        <ul className="grid gap-10 sm:grid-cols-3">
          {c.numbers.map((n, i) => (
            <li key={n.label}>
              <Reveal delay={i * 0.07}>
                <div className="flex flex-col gap-2 border-l-2 border-line pl-5">
                  <p
                    className="text-4xl leading-none tracking-tight text-ink"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {n.value}
                  </p>
                  <p className="text-sm leading-snug text-muted">{n.label}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* Features -------------------------------------------------------- */}
      <Section id="features" className="border-y border-line bg-surface-2">
        <SectionHeading
          eyebrow="Features"
          title="The admin around getting paid, quietly removed."
          blurb="Everything here exists because an independent worker told us it was costing them a weekend."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {c.features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.07}>
              <Card className="h-full">
                <span
                  aria-hidden
                  className="flex h-11 w-11 items-center justify-center rounded-full"
                  style={{
                    background:
                      "color-mix(in oklab, var(--accent) 10%, transparent)",
                    color: "var(--accent)",
                  }}
                >
                  <Icon name={f.icon} />
                </span>
                <h3 className="mt-5 text-[1.05rem] font-semibold tracking-tight text-ink">
                  {f.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {f.body}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* How it works ---------------------------------------------------- */}
      <Section id="how">
        <SectionHeading
          eyebrow="How it works"
          title="Three steps, and only the first one needs thinking about."
        />
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {c.steps.map((step, i) => (
            <Reveal key={step.n} delay={i * 0.08}>
              <div className="relative">
                <span
                  className="text-5xl leading-none tracking-tight"
                  style={{
                    fontFamily: "var(--font-serif)",
                    color: "color-mix(in oklab, var(--accent) 35%, transparent)",
                  }}
                >
                  {step.n}
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {step.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Testimonial ----------------------------------------------------- */}
      <Section className="border-y border-line bg-surface">
        <Reveal>
          <figure className="mx-auto max-w-3xl text-center">
            <blockquote
              className="balance text-2xl leading-[1.4] tracking-tight text-ink sm:text-[1.9rem]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              &ldquo;{c.testimonial.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-8 flex items-center justify-center gap-3">
              <span
                aria-hidden
                className="flex h-10 w-10 items-center justify-center rounded-full text-xs font-medium"
                style={{
                  background:
                    "color-mix(in oklab, var(--accent) 12%, transparent)",
                  color: "var(--accent)",
                }}
              >
                {c.testimonial.initials}
              </span>
              <span className="text-left text-sm">
                <span className="block font-medium text-ink">
                  {c.testimonial.name}
                </span>
                <span className="block text-muted">{c.testimonial.role}</span>
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </Section>

      {/* Pricing --------------------------------------------------------- */}
      <Section id="pricing">
        <SectionHeading
          eyebrow="Pricing"
          title="One flat fee. Never a percentage of your invoice."
          blurb="You keep what you earn. We charge for the software, not for the money passing through it."
        />
        <div className="mt-14">
          <Pricing plans={c.plans} />
        </div>
      </Section>

      {/* FAQ ------------------------------------------------------------- */}
      <Section id="faq" className="border-y border-line bg-surface-2">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            eyebrow="FAQ"
            title="The things people check before switching."
            align="left"
          />
          <Reveal>
            <Faq items={c.faqs} />
          </Reveal>
        </div>
      </Section>

      {/* CTA ------------------------------------------------------------- */}
      <Section id="cta" className="pb-28">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2
              className="balance text-3xl leading-tight tracking-tight sm:text-[2.6rem]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Send your next invoice in forty seconds.
            </h2>
            <p className="balance mx-auto mt-4 max-w-md text-[0.95rem] leading-relaxed text-muted">
              Free for your first five invoices a month, for as long as you
              like. No card, no trial countdown.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href="#top" size="lg">
                Create your first invoice
              </Button>
              <Button href="#top" size="lg" variant="secondary">
                Compare plans
              </Button>
            </div>
          </div>
        </Reveal>
      </Section>

      <Footer
        brand="Ledgerly"
        mark={<Mark />}
        tagline="Invoicing and payments for people who work for themselves."
        columns={c.footerColumns}
      />
    </div>
  );
}
