import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, Container, Section, SectionHeading } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { failures, measurements } from "@/lib/content/clinic";

/**
 * The write-up tying /work/thirtytwo-dental/before to
 * /work/thirtytwo-dental. This is the page that goes on Behance and gets
 * linked from cold email, so it leads with the measured delta and names the
 * profile the numbers were taken on.
 */

export const metadata: Metadata = {
  title: "Dental clinic redesign, 6.3 MB to 335 KB",
  description:
    "A concept redesign of a badly built dental clinic homepage. Lighthouse performance 48 to 93, SEO 54 to 100, largest contentful paint 32.6s to 3.0s, page weight 6.3 MB to 335 KB. Built in Next.js.",
  alternates: { canonical: "/work/thirtytwo-dental/case-study" },
  openGraph: {
    type: "article",
    title: "Dental clinic redesign, 6.3 MB to 335 KB",
    description:
      "Lighthouse performance 48 to 93, largest contentful paint 32.6s to 3.0s. Every fault taken from real small-business sites.",
  },
};

export default function CaseStudy() {
  return (
    <div id="top" className="theme-hire min-h-screen bg-bg font-sans text-ink">
      <Section className="pb-0 pt-14 sm:pt-20">
        <div className="flex flex-col items-start gap-7">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-2">
            Case study · Website redesign
          </p>

          <h1 className="balance max-w-4xl text-4xl font-semibold leading-[1.07] tracking-tight sm:text-5xl">
            A dental clinic homepage, rebuilt from 6.3 MB to 335 KB.
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Most small-business sites are not badly designed so much as badly
            built. The layout is somebody&rsquo;s reasonable idea; what kills it
            is a pinned viewport, an untouched camera photo, and a phone number
            saved as an image. I built a homepage with exactly those faults,
            then rebuilt it, and measured both.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Button href="/work/thirtytwo-dental" size="lg">
              See the redesign
            </Button>
            <Button href="/work/thirtytwo-dental/before" variant="secondary" size="lg">
              See the original
            </Button>
          </div>

          <p className="max-w-2xl text-xs leading-relaxed text-muted">
            Thirty-Two Dental is invented. No real clinic&rsquo;s site, branding,
            or copy was used — the &ldquo;before&rdquo; page was built from
            scratch so that the faults could be reproduced honestly and measured
            against a rebuild of the same content.
          </p>
        </div>
      </Section>

      {/* Numbers --------------------------------------------------------- */}
      <Section>
        <SectionHeading
          align="left"
          eyebrow="Measured"
          title="The delta, on the profile that matters."
          blurb="Lighthouse's mobile profile — slow 4G, 4x CPU throttling. Nearly everyone searching for a dentist is on a phone, so that is the number worth quoting."
        />

        <Reveal>
          <div className="mt-12 overflow-x-auto rounded-card border border-line bg-surface">
            <table className="w-full min-w-[40rem] border-collapse text-left">
              <caption className="sr-only">
                Lighthouse metrics before and after the redesign
              </caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                    Metric
                  </th>
                  <th scope="col" className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                    Before
                  </th>
                  <th scope="col" className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                    After
                  </th>
                  <th scope="col" className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                    What it measures
                  </th>
                </tr>
              </thead>
              <tbody>
                {measurements.map((row) => (
                  <tr key={row.metric} className="border-b border-line last:border-0">
                    <th scope="row" className="px-6 py-4 text-sm font-medium text-ink">
                      {row.metric}
                    </th>
                    <td className="whitespace-nowrap px-6 py-4 font-mono text-sm tabular-nums text-muted">
                      {row.before}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 font-mono text-sm font-semibold tabular-nums text-accent">
                      {row.after}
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
          On an unthrottled desktop connection the original scores 85 and paints
          in half a second, which is exactly why these sites survive: they look
          fine to the person who commissioned them, sitting at a desk on office
          wifi.
        </p>
      </Section>

      {/* Failures -------------------------------------------------------- */}
      <Section className="bg-surface-2">
        <SectionHeading
          align="left"
          eyebrow="Five faults"
          title="What was wrong, what it cost, what replaced it."
          blurb="Every one of these is taken from real small-business sites rather than invented to make a point."
        />

        <ol className="mt-14 flex flex-col gap-5">
          {failures.map((failure, i) => (
            <li key={failure.title}>
              <Reveal delay={i * 0.05}>
                <Card className="p-7 sm:p-9">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-sm font-semibold text-accent tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-xl font-semibold tracking-tight">
                      {failure.title}
                    </h3>
                  </div>

                  <div className="mt-6 grid gap-6 lg:grid-cols-3">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                        The fault
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {failure.problem}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                        What it costs
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {failure.cost}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                        What replaced it
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {failure.fix}
                      </p>
                    </div>
                  </div>
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* Approach -------------------------------------------------------- */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            align="left"
            eyebrow="The design decisions"
            title="Three choices that did most of the work."
          />

          <div className="flex flex-col gap-8">
            <div>
              <h3 className="text-lg font-semibold tracking-tight">
                Prices on the page
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Being quoted a number while reclined in a chair is the worst
                part of going to the dentist. Publishing starting prices costs
                the clinic nothing — anyone who leaves over the number was never
                going to book — and it is the single strongest trust signal
                available to a practice competing with chains.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold tracking-tight">
                Copy that answers the real question
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                The original opened with &ldquo;state of the art
                infrastructure&rdquo;. Nobody has ever chosen a dentist on
                infrastructure. They want to know whether it will hurt, what it
                costs, whether they can pay in instalments, and whether anyone
                will comment on how long it has been. The rebuilt FAQ answers
                those four, in those words.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold tracking-tight">
                An illustration instead of a photo
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                The hero is hand-drawn inline SVG: a tooth beside a clock
                reading 7:40, because the clinic&rsquo;s real advantage is being
                open until eight. It weighs a few kilobytes, stays sharp on any
                screen, and does not look like the same stock photograph as
                every other clinic in the city.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Build ----------------------------------------------------------- */}
      <Section className="bg-surface-2">
        <SectionHeading
          align="left"
          eyebrow="How it was built"
          title="Next.js, statically generated, no page builder."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { k: "Framework", v: "Next.js 16, App Router, static export per route" },
            { k: "Styling", v: "Tailwind CSS v4 over CSS custom properties" },
            { k: "JavaScript shipped", v: "The accordion and the mobile menu. Nothing else." },
            { k: "Checked on every build", v: "Overflow at 390/768/1440 and a Lighthouse gate" },
          ].map((item) => (
            <Card key={item.k} className="p-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                {item.k}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.v}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Close ----------------------------------------------------------- */}
      <Section>
        <div className="flex flex-col items-start gap-6 rounded-card border border-line bg-surface p-9 sm:p-12">
          <h2 className="balance max-w-2xl text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl">
            If your site has any of those five faults, I will tell you which.
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-muted">
            Send me the link. You get back the Lighthouse numbers and the
            specific faults, whether or not you hire me for the rebuild.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="/#contact" size="lg">
              Send me your site
            </Button>
            <Button href="/#pricing" variant="secondary" size="lg">
              See what a rebuild costs
            </Button>
          </div>
        </div>
      </Section>

      <footer className="border-t border-line bg-surface">
        <Container>
          <div className="flex flex-col gap-3 py-10 text-xs leading-relaxed text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              Concept redesign of an invented clinic, built as portfolio work.
              Measurements from a local production build, December 2026.
            </p>
            <p className="flex gap-4">
              <Link href="/work/thirtytwo-dental" className="transition-colors hover:text-ink">
                The redesign
              </Link>
              <Link href="/" className="transition-colors hover:text-ink">
                Services →
              </Link>
            </p>
          </div>
        </Container>
      </footer>
    </div>
  );
}
