import type { Metadata } from "next";
import { Nav } from "@/components/ui/nav";
import { Footer } from "@/components/ui/footer";
import { Button, Badge } from "@/components/ui/button";
import { Container, Section, SectionHeading } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { LogoStrip } from "@/components/ui/logos";
import { Pricing } from "@/components/ui/pricing";
import { Faq } from "@/components/ui/faq";
import { Icon } from "@/components/ui/icons";
import { TypingDraft, RotatingLine } from "@/components/draftwise/typing";
import * as c from "@/lib/content/draftwise";

export const metadata: Metadata = {
  title: "Draftwise — AI writing in your own voice",
  description:
    "Draftwise learns how your team already writes, then drafts the next thing in that voice. A bold, high-contrast SaaS landing page concept built in Next.js.",
};

function Mark() {
  return (
    <span
      aria-hidden
      className="flex h-7 w-7 items-center justify-center rounded-sm"
      style={{ background: "var(--accent)" }}
    >
      <span
        className="block h-3 w-3 rotate-45"
        style={{
          background: "var(--on-accent)",
          clipPath: "polygon(50% 0, 100% 50%, 50% 100%, 0 50%)",
        }}
      />
    </span>
  );
}

export default function DraftwisePage() {
  return (
    <div
      id="top"
      className="theme-draftwise min-h-screen bg-bg text-ink font-sans"
    >
      <Nav
        brand="Draftwise"
        mark={<Mark />}
        links={c.nav}
        cta="Try free"
        ctaHref="#pricing"
      />

      {/* Hero ------------------------------------------------------------ */}
      <div className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-40 top-[-12rem] h-[30rem] w-[30rem] rounded-full opacity-20 blur-[110px]"
          style={{ background: "var(--accent)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 top-20 h-[24rem] w-[24rem] rounded-full opacity-[0.12] blur-[110px]"
          style={{ background: "var(--accent-2)" }}
        />

        <Container className="relative py-16 sm:py-24">
          <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
            <div>
              <Reveal>
                <Badge>{c.hero.badge}</Badge>
              </Reveal>

              <Reveal delay={0.05}>
                <h1
                  className="mt-7 text-[2.9rem] font-extrabold uppercase leading-[0.93] tracking-[-0.03em] sm:text-[4.4rem]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  <span className="block">{c.hero.titleLead}</span>
                  <RotatingLine phrases={c.hero.titleRotating} />
                </h1>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-[1.05rem]">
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
                <p className="mt-5 font-mono text-[0.7rem] text-muted">
                  {c.hero.note}
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <TypingDraft prompt={c.demo.prompt} text={c.demo.typed} />
            </Reveal>
          </div>
        </Container>
      </div>

      <LogoStrip label="Writing with Draftwise" logos={c.logos} />

      {/* Features -------------------------------------------------------- */}
      <Section id="features">
        <SectionHeading
          eyebrow="Features"
          title="Six reasons the draft comes out usable."
          blurb="Generic output is a prompt problem. Draftwise fixes it with context you never have to re-explain."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {c.features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.07}>
              <div className="h-full bg-bg p-7">
                <span
                  aria-hidden
                  className="flex h-10 w-10 items-center justify-center rounded-sm"
                  style={{
                    background:
                      "color-mix(in oklab, var(--accent) 16%, transparent)",
                    color: "var(--accent)",
                  }}
                >
                  <Icon name={f.icon} />
                </span>
                <h3
                  className="mt-5 text-lg font-bold uppercase tracking-tight text-ink"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {f.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {f.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* How it works ---------------------------------------------------- */}
      <Section id="how" className="border-y border-line bg-surface">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHeading
            eyebrow="How it works"
            title="Three steps. No prompt engineering."
            align="left"
          />
          <div className="flex flex-col divide-y divide-line">
            {c.steps.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.08}>
                <div className="flex gap-6 py-7 first:pt-0">
                  <span
                    className="font-mono text-sm tabular-nums"
                    style={{ color: "var(--accent)" }}
                  >
                    {step.n}
                  </span>
                  <div>
                    <h3
                      className="text-xl font-bold uppercase tracking-tight text-ink"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
                      {step.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Testimonial ----------------------------------------------------- */}
      <Section>
        <Reveal>
          <figure className="mx-auto max-w-4xl">
            <blockquote
              className="balance text-2xl font-bold uppercase leading-[1.15] tracking-tight text-ink sm:text-[2.4rem]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              &ldquo;{c.testimonial.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-3">
              <span
                aria-hidden
                className="flex h-10 w-10 items-center justify-center rounded-sm font-mono text-xs"
                style={{
                  background:
                    "color-mix(in oklab, var(--accent) 16%, transparent)",
                  color: "var(--accent)",
                }}
              >
                {c.testimonial.initials}
              </span>
              <span className="text-sm">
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
          title="Cheaper than the hour you spend staring at the cursor."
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
            title="Fair questions about letting a model write."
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
          <div
            className="rounded-card px-7 py-16 text-center"
            style={{ background: "var(--accent)" }}
          >
            <h2
              className="balance mx-auto max-w-2xl text-3xl font-extrabold uppercase leading-[0.98] tracking-tight sm:text-[3.2rem]"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--on-accent)",
              }}
            >
              The blank page is not a rite of passage.
            </h2>
            <p
              className="balance mx-auto mt-5 max-w-md text-[0.95rem] leading-relaxed"
              style={{
                color: "color-mix(in oklab, var(--on-accent) 75%, transparent)",
              }}
            >
              Fourteen days free on the Team plan. Bring five things you have
              written and see what comes back.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="#top"
                className="inline-flex h-12 items-center justify-center rounded-full px-7 text-[0.95rem] font-semibold transition-opacity hover:opacity-90"
                style={{
                  background: "var(--on-accent)",
                  color: "var(--accent)",
                }}
              >
                Try it free
              </a>
              <a
                href="#top"
                className="inline-flex h-12 items-center justify-center rounded-full border px-7 text-[0.95rem] font-semibold transition-colors"
                style={{
                  borderColor:
                    "color-mix(in oklab, var(--on-accent) 35%, transparent)",
                  color: "var(--on-accent)",
                }}
              >
                Book a demo
              </a>
            </div>
          </div>
        </Reveal>
      </Section>

      <Footer
        brand="Draftwise"
        mark={<Mark />}
        tagline="An AI writing tool that sounds like the people using it."
        columns={c.footerColumns}
      />
    </div>
  );
}
