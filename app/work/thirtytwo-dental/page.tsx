import type { Metadata } from "next";
import Link from "next/link";
import { Badge, Button } from "@/components/ui/button";
import { Faq } from "@/components/ui/faq";
import { Card, Container, Section, SectionHeading } from "@/components/ui/layout";
import { Nav } from "@/components/ui/nav";
import { Reveal } from "@/components/ui/reveal";
import { HeroArt } from "@/components/clinic/hero-art";
import {
  assurances,
  clinic,
  faq,
  hero,
  nav,
  prices,
  treatments,
} from "@/lib/content/clinic";

/**
 * The redesign half of the clinic case study.
 *
 * Measured against /work/thirtytwo-dental/before. Everything here answers a
 * specific failure on that page: tappable phone number, published prices,
 * labelled form controls, one h1, real meta description, no raster hero.
 */

export const metadata: Metadata = {
  title: { absolute: "Thirty-Two Dental — dentist in Andheri West, Mumbai" },
  description:
    "Dental clinic in Andheri West open until 8pm on weekdays, with same-day emergency slots and prices published before treatment starts. Consultation ₹300.",
  alternates: { canonical: "/work/thirtytwo-dental" },
};

function Mark() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-6 w-6 text-accent"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
    >
      <path d="M12 4.2c2.4 0 3.5 1.4 5.2 1.4 1.6 0 2.8-.9 4-.2 1.6 1 2 3.2 1.5 5.9-.5 2.4-1.3 4.1-1.9 7-.4 2.5-.5 5.8-.9 7.6" />
      <path d="M12 4.2c-2.4 0-3.5 1.4-5.2 1.4-1.6 0-2.8-.9-4-.2-1.6 1-2 3.2-1.5 5.9.5 2.4 1.3 4.1 1.9 7 .4 2.5.5 5.8.9 7.6" />
    </svg>
  );
}

export default function ThirtyTwoDental() {
  return (
    <div id="top" className="theme-clinic min-h-screen bg-bg font-sans text-ink">
      {/* Concept label. Kept in the flow rather than floating so it cannot be
          mistaken for part of the clinic's own design. */}
      <div className="bg-ink px-5 py-2 text-center text-xs leading-relaxed text-bg sm:px-8">
        Concept redesign of an invented clinic, built as portfolio work.{" "}
        <Link
          href="/work/thirtytwo-dental/case-study"
          className="font-medium underline underline-offset-2"
        >
          See it beside the original
        </Link>
      </div>

      <Nav
        brand={clinic.name}
        mark={<Mark />}
        links={nav}
        cta="Call the clinic"
        ctaHref={clinic.phoneHref}
        secondary={null}
      />

      {/* Hero ------------------------------------------------------------ */}
      <Section className="pt-12 sm:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col items-start gap-6">
            <Badge>
              <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
              {hero.badge}
            </Badge>

            <h1 className="balance max-w-xl text-4xl font-semibold leading-[1.07] tracking-tight sm:text-5xl">
              {hero.title}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {hero.blurb}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Button href={clinic.phoneHref} size="lg">
                {clinic.phone}
              </Button>
              <Button href="#prices" variant="secondary" size="lg">
                {hero.secondary}
              </Button>
            </div>

            <p className="font-mono text-xs text-muted">{hero.note}</p>
          </div>

          <HeroArt className="h-auto w-full max-w-lg justify-self-center" />
        </div>
      </Section>

      {/* Assurances ------------------------------------------------------ */}
      <Container>
        <Reveal>
          <div className="grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-3">
            {assurances.map((item) => (
              <div key={item.title} className="bg-surface p-7">
                <h2 className="text-base font-semibold tracking-tight">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>

      {/* Treatments ------------------------------------------------------ */}
      <Section id="treatments">
        <SectionHeading
          align="left"
          eyebrow="Treatments"
          title="What we do, and how long it takes."
          blurb="Written so you can work out which one you probably need before you call."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {treatments.map((treatment, i) => (
            <Reveal key={treatment.name} delay={i * 0.05} className="flex">
              <Card className="flex h-full w-full flex-col p-7">
                <h3 className="text-lg font-semibold tracking-tight">
                  {treatment.name}
                </h3>
                <p className="mt-2 grow text-sm leading-relaxed text-muted">
                  {treatment.body}
                </p>
                <p className="mt-5 border-t border-line pt-4 font-mono text-xs text-accent-2">
                  {treatment.detail}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Prices ---------------------------------------------------------- */}
      <Section id="prices" className="bg-surface-2">
        <SectionHeading
          align="left"
          eyebrow="Prices"
          title="Published, because being quoted on the chair is horrible."
          blurb="These are starting prices for straightforward cases. You get the exact figure in writing after the examination, before anything begins."
        />

        <Reveal>
          <div className="mt-12 overflow-x-auto rounded-card border border-line bg-surface">
            <table className="w-full min-w-[34rem] border-collapse text-left">
              <caption className="sr-only">
                Starting prices by treatment at Thirty-Two Dental
              </caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                    Treatment
                  </th>
                  <th scope="col" className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                    From
                  </th>
                  <th scope="col" className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                    Note
                  </th>
                </tr>
              </thead>
              <tbody>
                {prices.map((row) => (
                  <tr key={row.treatment} className="border-b border-line last:border-0">
                    <th scope="row" className="px-6 py-4 text-sm font-medium text-ink">
                      {row.treatment}
                    </th>
                    <td className="whitespace-nowrap px-6 py-4 font-mono text-sm tabular-nums text-ink">
                      {row.from}
                    </td>
                    <td className="px-6 py-4 text-sm leading-relaxed text-muted">
                      {row.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">
          Anything over ₹20,000 can be paid across the course of treatment at no
          extra cost. We will also give you a written second opinion on a quote
          from another clinic, free, including when it undercuts ours.
        </p>
      </Section>

      {/* Visiting -------------------------------------------------------- */}
      <Section id="visiting">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Visiting"
              title="Where we are and when we are open."
            />

            <dl className="mt-10 flex flex-col divide-y divide-line border-y border-line">
              {clinic.hours.map((slot) => (
                <div key={slot.days} className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-sm font-medium text-ink">{slot.days}</dt>
                  <dd className="font-mono text-sm tabular-nums text-muted">
                    {slot.time}
                  </dd>
                </div>
              ))}
            </dl>

            <address className="mt-8 not-italic text-sm leading-relaxed text-muted">
              {clinic.address}
            </address>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={clinic.phoneHref} size="lg">
                Call {clinic.phone}
              </Button>
              <Button href={clinic.whatsappHref} variant="secondary" size="lg">
                Message on WhatsApp
              </Button>
            </div>
          </div>

          <Card className="p-7 sm:p-9">
            <h2 className="text-lg font-semibold tracking-tight">
              Getting here
            </h2>
            <ul className="mt-5 flex flex-col gap-4">
              {[
                "Seven minutes on foot from the west exit of Andheri station.",
                "Paid basement parking in the building, entrance on the service lane.",
                "Lift to the second floor; the clinic is step-free from the lobby.",
                "If you are in pain and cannot get here, call — we will tell you what to do in the meantime.",
              ].map((line) => (
                <li key={line} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-2" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      {/* FAQ ------------------------------------------------------------- */}
      <Section id="faq" className="bg-surface-2">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            align="left"
            eyebrow="Questions"
            title="The ones people actually ring up to ask."
          />
          <Faq items={faq} />
        </div>
      </Section>

      {/* Close ----------------------------------------------------------- */}
      <Section>
        <div className="flex flex-col items-start gap-6 rounded-card border border-line bg-surface p-9 sm:p-12">
          <h2 className="balance max-w-2xl text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl">
            If it hurts now, ring now. We keep weekday slots free for it.
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-muted">
            Open until 8pm Monday to Friday and 6pm on Saturday. First
            consultation is ₹300, waived if you start treatment the same day.
          </p>
          <Button href={clinic.phoneHref} size="lg">
            Call {clinic.phone}
          </Button>
        </div>
      </Section>

      <footer className="border-t border-line bg-surface">
        <Container>
          <div className="flex flex-col gap-3 py-10 text-xs leading-relaxed text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              Thirty-Two Dental is an invented clinic. This page is a concept
              redesign built as portfolio work, not a real practice.
            </p>
            <p className="flex gap-4">
              <Link href="/work/thirtytwo-dental/case-study" className="transition-colors hover:text-ink">
                Case study
              </Link>
              <Link href="/" className="transition-colors hover:text-ink">
                Who built this →
              </Link>
            </p>
          </div>
        </Container>
      </footer>
    </div>
  );
}
