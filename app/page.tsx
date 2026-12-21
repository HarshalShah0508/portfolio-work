import type { Metadata } from "next";
import Link from "next/link";
import { Button, Badge } from "@/components/ui/button";
import { Faq } from "@/components/ui/faq";
import { Footer } from "@/components/ui/footer";
import { Card, Container, Section, SectionHeading } from "@/components/ui/layout";
import { Nav } from "@/components/ui/nav";
import { Reveal } from "@/components/ui/reveal";
import { ServicePricing } from "@/components/hire/pricing";
import {
  caseStudies,
  contact,
  faq,
  hero,
  nav,
  packages,
  process,
  proof,
  services,
} from "@/lib/content/hire";

export const metadata: Metadata = {
  title: "Harshal Shah — websites for small businesses, from ₹5,000",
  description:
    "Websites built from scratch for small businesses — fast on a phone, with your number one tap away and, if you want it, the enquiries answered automatically. Fixed prices, published, live in about ten days.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Harshal Shah — websites for small businesses, from ₹5,000",
    description:
      "A website your customers can actually use. Built from scratch, fixed price, live in about ten days.",
  },
};

function Mark() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-6 w-6 text-accent"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <path d="M8 16V8l4 4.5L16 8v8" />
    </svg>
  );
}

export default function Hire() {
  return (
    <div id="top" className="theme-hire min-h-screen bg-bg font-sans text-ink">
      <Nav
        brand="Harshal Shah"
        mark={<Mark />}
        links={nav}
        cta="Start a project"
        ctaHref="#contact"
        secondary={null}
      />

      {/* Hero ------------------------------------------------------------ */}
      <Section className="pt-14 sm:pt-20">
        <div className="flex flex-col items-start gap-7">
          <Badge>
            <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
            {hero.badge}
          </Badge>

          <h1 className="balance max-w-4xl text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            {hero.title}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {hero.blurb}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Button href="#contact" size="lg">
              {hero.primary}
            </Button>
            <Button href="#work" variant="secondary" size="lg">
              {hero.secondary}
            </Button>
          </div>

          <p className="font-mono text-xs text-muted">{hero.note}</p>
        </div>
      </Section>

      {/* Proof ----------------------------------------------------------- */}
      <Container>
        <Reveal>
          <dl className="grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {proof.map((item) => (
              <div key={item.label} className="bg-surface p-6">
                <dt className="sr-only">{item.label}</dt>
                <dd>
                  <span className="block font-mono text-3xl font-semibold tracking-tight text-ink tabular-nums">
                    {item.figure}
                  </span>
                  <span className="mt-2 block text-sm font-medium leading-snug text-ink">
                    {item.label}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-muted">
                    {item.sub}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>

      {/* Work ------------------------------------------------------------ */}
      <Section id="work">
        <SectionHeading
          align="left"
          eyebrow="Selected work"
          title="Every claim here is live and the source is public."
          blurb="Which means you can check it rather than take my word for it."
        />

        <div className="mt-14 flex flex-col gap-5">
          {caseStudies.map((study, i) => (
            <Reveal key={study.slug} delay={i * 0.06}>
              <Card className="p-7 sm:p-9">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <h3 className="text-2xl font-semibold tracking-tight">
                    {study.name}
                  </h3>
                  <p className="font-mono text-xs text-accent-2">
                    {study.category}
                  </p>
                </div>

                <div className="mt-7 grid gap-6 lg:grid-cols-3">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                      Problem
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {study.problem}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                      What I built
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {study.built}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                      Result
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {study.result}
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
                  <ul className="flex flex-wrap gap-2">
                    {study.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-line px-3 py-1 font-mono text-[0.68rem] text-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {study.external ? (
                    <a
                      href={study.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-accent"
                    >
                      Source on GitHub
                      <span aria-hidden>↗</span>
                    </a>
                  ) : (
                    <Link
                      href={study.href}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-accent"
                    >
                      View the pages
                      <span aria-hidden>→</span>
                    </Link>
                  )}
                </div>

                {study.disclaimer ? (
                  <p className="mt-5 text-xs leading-relaxed text-muted">
                    {study.disclaimer}
                  </p>
                ) : null}
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Services -------------------------------------------------------- */}
      <Section id="services" className="bg-surface-2">
        <SectionHeading
          align="left"
          eyebrow="Services"
          title="Four things, done properly."
          blurb="Not a full-stack agency. These four, because they are the four that feed each other."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 0.06}>
              <Card className="h-full p-7">
                <h3 className="text-lg font-semibold tracking-tight">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.body}
                </p>
                <ul className="mt-5 flex flex-col gap-2.5">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-2.5 text-sm leading-relaxed text-muted"
                    >
                      <span
                        aria-hidden
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-2"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Pricing --------------------------------------------------------- */}
      <Section id="pricing">
        <SectionHeading
          eyebrow="Pricing"
          title="The prices are on the page."
          blurb="If the number does not work for you, you know in ten seconds instead of after two calls."
        />
        <div className="mt-14">
          <ServicePricing packages={packages} />
        </div>
      </Section>

      {/* Process --------------------------------------------------------- */}
      <Section id="process" className="bg-surface-2">
        <SectionHeading
          align="left"
          eyebrow="Process"
          title="Ten days, four steps, no mystery."
        />

        <ol className="mt-14 grid gap-5 lg:grid-cols-4">
          {process.map((item, i) => (
            <li key={item.step} className="flex">
              <Reveal delay={i * 0.06} className="flex w-full">
                <div className="flex h-full w-full flex-col rounded-card border border-line bg-surface p-7">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-mono text-2xl font-semibold text-accent tabular-nums">
                      {item.step}
                    </span>
                    <span className="font-mono text-xs text-muted">
                      {item.time}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* FAQ ------------------------------------------------------------- */}
      <Section id="faq">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            align="left"
            eyebrow="Questions"
            title="The ones that come up every time."
          />
          <Faq items={faq} />
        </div>
      </Section>

      {/* Contact --------------------------------------------------------- */}
      <Section id="contact" className="bg-surface-2">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Start here"
              title="Tell me what you are trying to get done."
              blurb="A sentence or two is plenty. A link to your current site helps most — I will usually send back something specific about it before we even talk."
            />

            <dl className="mt-10 flex flex-col gap-5 border-t border-line pt-8 text-sm">
              <div>
                <dt className="font-medium text-ink">Email</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-muted transition-colors hover:text-accent"
                  >
                    {contact.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-medium text-ink">Phone and WhatsApp</dt>
                <dd className="mt-1">
                  <a
                    href={`tel:${contact.tel}`}
                    className="text-muted transition-colors hover:text-accent"
                  >
                    {contact.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-medium text-ink">Code</dt>
                <dd className="mt-1">
                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-muted transition-colors hover:text-accent"
                  >
                    github.com/HarshalShah0508 ↗
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-medium text-ink">Reply time</dt>
                <dd className="mt-1 text-muted">
                  One working day, every time. If I am not the right fit I say
                  so in the first reply rather than booking a call to tell you.
                </dd>
              </div>
            </dl>
          </div>

          <Card className="flex flex-col justify-center gap-6 p-7 sm:p-9">
            <div>
              <h3 className="text-lg font-semibold text-ink">
                No form. Just write or ring.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Send the link to your current site and a line about what is
                wrong with it. I usually reply with something specific about
                the page itself rather than a calendar link.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                href={`mailto:${contact.email}?subject=${encodeURIComponent("Website enquiry")}`}
                size="lg"
                className="flex-1"
              >
                Email me
              </Button>
              <Button
                href={contact.whatsapp}
                variant="secondary"
                size="lg"
                className="flex-1"
              >
                WhatsApp
              </Button>
            </div>

            <p className="text-sm leading-relaxed text-muted">
              Or call {contact.phone} between 10am and 8pm IST. If I do not
              pick up I am on another call — send a message and I will ring
              back the same day.
            </p>
          </Card>
        </div>
      </Section>

      <Footer
        brand="Harshal Shah"
        mark={<Mark />}
        tagline="Landing pages, websites, automations, and chatbots. Built from scratch, priced on the page."
        columns={[
          { title: "Services", links: services.map((s) => s.title) },
          { title: "Work", links: caseStudies.map((s) => s.name) },
          { title: "Site", links: ["Pricing", "Process", "FAQ"] },
        ]}
        note="The case-study products are labelled where they are concepts."
        back={{ href: "/concepts", label: "Landing page concepts →" }}
      />
    </div>
  );
}
