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
import { Dashboard } from "@/components/pulsegrid/dashboard";
import * as c from "@/lib/content/pulsegrid";

export const metadata: Metadata = {
  title: "Pulsegrid — Product analytics",
  description:
    "Pulsegrid turns raw product events into answers your team can act on. A dark, technical SaaS landing page concept built in Next.js.",
};

function Mark() {
  return (
    <span
      aria-hidden
      className="flex h-7 w-7 items-center justify-center rounded-md"
      style={{
        background: "linear-gradient(135deg, var(--accent), var(--accent-2))",
      }}
    >
      <span className="flex items-end gap-[2px]">
        <span className="block h-1.5 w-[2px] bg-white" />
        <span className="block h-3 w-[2px] bg-white" />
        <span className="block h-2 w-[2px] bg-white" />
      </span>
    </span>
  );
}

export default function PulsegridPage() {
  return (
    <div
      id="top"
      className="theme-pulsegrid min-h-screen bg-bg text-ink font-sans"
    >
      <Nav
        brand="Pulsegrid"
        mark={<Mark />}
        links={c.nav}
        cta="Start free"
        ctaHref="#pricing"
      />

      {/* Hero ------------------------------------------------------------ */}
      <div className="relative overflow-hidden">
        <div
          aria-hidden
          className="grid-lines pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,black,transparent)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[-18rem] h-[36rem] w-[52rem] -translate-x-1/2 rounded-full opacity-25 blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, var(--accent) 0%, transparent 65%)",
          }}
        />

        <Container className="relative pb-16 pt-16 sm:pb-24 sm:pt-24">
          <div className="flex flex-col items-center text-center">
            <Reveal>
              <Badge>
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: "var(--accent-2)" }}
                />
                {c.hero.badge}
              </Badge>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="balance mt-6 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
                {c.hero.title}
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="balance mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {c.hero.blurb}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button href="#pricing" size="lg">
                  {c.hero.primary}
                </Button>
                <Button href="#how" size="lg" variant="secondary">
                  {c.hero.secondary}
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-5 font-mono text-[0.7rem] tracking-wide text-muted">
                {c.hero.note}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.25} className="mt-14 sm:mt-20">
            <Dashboard />
          </Reveal>
        </Container>
      </div>

      <LogoStrip label="Trusted by product teams at" logos={c.logos} />

      {/* Stats ----------------------------------------------------------- */}
      <Section className="py-16 sm:py-20">
        <ul className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {c.stats.map((s, i) => (
            <li key={s.label}>
              <Reveal delay={i * 0.06}>
                <p className="font-mono text-3xl font-semibold tracking-tight tabular-nums text-ink sm:text-4xl">
                  {s.value}
                </p>
                <p className="mt-1.5 text-sm leading-snug text-muted">
                  {s.label}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* Features -------------------------------------------------------- */}
      <Section id="features">
        <SectionHeading
          eyebrow="Product"
          title="Everything a product team asks of analytics, and nothing it doesn't."
          blurb="Six tools that answer the questions you actually ask in a planning meeting."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {c.features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.07}>
              <Card className="h-full transition-colors duration-300 hover:border-accent">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface-2 text-accent-2"
                  aria-hidden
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
      <Section id="how" className="border-y border-line bg-surface">
        <SectionHeading
          eyebrow="How it works"
          title="Live data in an afternoon, not a quarter."
          align="left"
        />

        <div className="mt-14 flex flex-col gap-14">
          {c.steps.map((step, i) => (
            <Reveal key={step.n}>
              <div
                className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${
                  i % 2 === 1 ? "lg:[&>pre]:order-first" : ""
                }`}
              >
                <div>
                  <p className="font-mono text-xs tracking-[0.2em] text-accent-2">
                    {step.n}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-muted">
                    {step.body}
                  </p>
                </div>
                <pre className="overflow-x-auto rounded-card border border-line bg-bg p-5 font-mono text-[0.78rem] leading-relaxed text-muted">
                  <code>{step.code}</code>
                </pre>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Testimonial ----------------------------------------------------- */}
      <Section>
        <Reveal>
          <figure className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <blockquote className="balance text-xl font-medium leading-relaxed tracking-tight text-ink sm:text-2xl">
              &ldquo;{c.testimonial.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-3">
              <span
                aria-hidden
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface-2 font-mono text-xs text-accent-2"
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
      <Section id="pricing" className="border-y border-line bg-surface">
        <SectionHeading
          eyebrow="Pricing"
          title="Priced per event, not per seat."
          blurb="Invite the whole company. You only pay for the data you send."
        />
        <div className="mt-14">
          <Pricing plans={c.plans} />
        </div>
      </Section>

      {/* FAQ ------------------------------------------------------------- */}
      <Section id="faq">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions we get on the first call."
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
          <div className="relative overflow-hidden rounded-card border border-line bg-surface px-7 py-14 text-center sm:px-14">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, var(--accent), transparent)",
              }}
            />
            <h2 className="balance mx-auto max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Stop guessing which feature is working.
            </h2>
            <p className="balance mx-auto mt-4 max-w-md text-[0.95rem] leading-relaxed text-muted">
              Thirty days free, the full Growth plan, and an engineer on the
              shared Slack channel while you set it up.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href="#top" size="lg">
                Start free trial
              </Button>
              <Button href="#top" size="lg" variant="secondary">
                Book a walkthrough
              </Button>
            </div>
          </div>
        </Reveal>
      </Section>

      <Footer
        brand="Pulsegrid"
        mark={<Mark />}
        tagline="Product analytics for teams who ship weekly."
        columns={c.footerColumns}
      />
    </div>
  );
}
