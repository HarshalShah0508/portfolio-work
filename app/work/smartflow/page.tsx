import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, Container, Section, SectionHeading } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { FlowDiagram } from "@/components/smartflow/flow-diagram";

/**
 * SmartFlow case study.
 *
 * The repository already documents this properly for an engineer. What was
 * missing was anything a business owner could read, which is what this page
 * is: the pipeline as a picture, the test results as numbers, and the
 * capacity limit stated before anyone has to discover it.
 *
 * Every figure here comes from SmartFlow/docs/case-study.md. Do not round
 * them up.
 */

export const metadata: Metadata = {
  title: "Enquiry automation that does not lose the lead",
  description:
    "An enquiry pipeline built on n8n: validation, duplicate detection, Google Sheets, customer acknowledgement, owner alert, daily report, and an error path that alerts rather than losing the lead. Load tested, with the capacity limit stated.",
  alternates: { canonical: "/work/smartflow" },
  openGraph: {
    type: "article",
    title: "Enquiry automation that does not lose the lead",
    description:
      "45 of 45 enquiries through after retries, 8 of 8 unique IDs under simultaneous load, no records lost during simulated Gmail and Sheets outages.",
  },
};

const results = [
  {
    test: "Load test",
    detail: "100 submissions fired at the intake webhook",
    outcome:
      "Found the Google Sheets write quota. After adding retries with backoff, 45 of 45 passed.",
  },
  {
    test: "Simultaneous submissions",
    detail: "8 enquiries posted at the same instant",
    outcome: "8 of 8 queued and assigned unique IDs. No collisions.",
  },
  {
    test: "Gmail outage, simulated",
    detail: "Mail step forced to fail after the Sheets write",
    outcome:
      "Enquiry still stored, owner alerted through the error path. Nothing lost because the email failed.",
  },
  {
    test: "Sheets outage, simulated",
    detail: "Storage step forced to fail",
    outcome:
      "No duplicate record created on retry, admin alerted, failure written to the error log.",
  },
  {
    test: "Validation and duplicates",
    detail: "Malformed input, repeat submissions, rate limiting",
    outcome:
      "Invalid enquiries logged separately rather than discarded. Repeats detected and not stored twice.",
  },
];

export default function SmartFlow() {
  return (
    <div id="top" className="theme-hire min-h-screen bg-bg font-sans text-ink">
      <Section className="pb-0 pt-14 sm:pt-20">
        <div className="flex flex-col items-start gap-7">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-2">
            Case study · Enquiry automation
          </p>

          <h1 className="balance max-w-4xl text-4xl font-semibold leading-[1.07] tracking-tight sm:text-5xl">
            The enquiry arrives. Then what?
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Most small businesses collect enquiries in a form and then lose them
            in an inbox. Somebody copies them into a spreadsheet when they
            remember, replies when they get to it, and nobody can say how many
            came in last week. SmartFlow is the pipeline that does all of that
            the moment the form is submitted — including the part where
            something breaks.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Button href="https://github.com/HarshalShah0508/SmartFlow" size="lg">
              Source on GitHub ↗
            </Button>
            <Button href="/#pricing" variant="secondary" size="lg">
              What this costs
            </Button>
          </div>

          <p className="max-w-2xl text-xs leading-relaxed text-muted">
            A demonstration project built with sample data, not a client
            engagement. Every number on this page comes from the test runs
            recorded in the repository.
          </p>
        </div>
      </Section>

      {/* Diagram --------------------------------------------------------- */}
      <Section>
        <SectionHeading
          align="left"
          eyebrow="The pipeline"
          title="Eight steps, one of which matters more than the rest."
          blurb="The error path. An automation without one does not fail — it loses the enquiry and tells nobody, which is worse than having no automation at all."
        />

        <Reveal>
          <div className="mt-12 overflow-x-auto rounded-card border border-line bg-surface p-6 sm:p-8">
            <FlowDiagram className="h-auto w-full min-w-[42rem]" />
          </div>
        </Reveal>
      </Section>

      {/* Results --------------------------------------------------------- */}
      <Section className="bg-surface-2">
        <SectionHeading
          align="left"
          eyebrow="Tested"
          title="What was broken on purpose, and what happened."
        />

        <Reveal>
          <div className="mt-12 overflow-x-auto rounded-card border border-line bg-surface">
            <table className="w-full min-w-[44rem] border-collapse text-left">
              <caption className="sr-only">
                Test results for the SmartFlow enquiry pipeline
              </caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                    Test
                  </th>
                  <th scope="col" className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                    What was done
                  </th>
                  <th scope="col" className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                    Result
                  </th>
                </tr>
              </thead>
              <tbody>
                {results.map((row) => (
                  <tr key={row.test} className="border-b border-line last:border-0">
                    <th scope="row" className="px-6 py-4 text-sm font-medium text-ink">
                      {row.test}
                    </th>
                    <td className="px-6 py-4 text-sm leading-relaxed text-muted">
                      {row.detail}
                    </td>
                    <td className="px-6 py-4 text-sm leading-relaxed text-muted">
                      {row.outcome}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Section>

      {/* What it changes -------------------------------------------------- */}
      <Section>
        <SectionHeading
          align="left"
          eyebrow="What changes for the owner"
          title="Three things that were manual and now are not."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Every enquiry is acknowledged",
              body: "The customer gets a confirmation within a minute, with a reference number. The most common reason a small business loses a lead is silence for two days.",
            },
            {
              title: "Every enquiry is numbered and stored",
              body: "Sequential IDs from SF-1001, written to a Google Sheet the owner already knows how to use. Repeat submissions are detected rather than stored twice.",
            },
            {
              title: "The owner knows where things stand",
              body: "A scheduled daily report with new enquiries, status counts, and which services were asked about — without anyone opening the sheet.",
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

      {/* Limits ----------------------------------------------------------- */}
      <Section className="bg-surface-2">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            align="left"
            eyebrow="Limits"
            title="Where this stops working."
          />

          <div className="flex flex-col gap-5 text-base leading-relaxed text-muted">
            <p>
              Google Sheets is the storage layer, and that caps throughput at
              roughly fifteen enquiries a minute. For a coaching institute, an
              agency, or an estate office that is comfortably more than enough.
              For anything running paid acquisition at scale it is not, and the
              honest answer there is a database — which the design allows for,
              but which is a different quote.
            </p>
            <p>
              The load test is how that number is known rather than guessed. A
              hundred submissions hit the Sheets write quota, which is exactly
              the kind of thing that would otherwise be discovered by a client
              on their busiest day.
            </p>
            <p>
              Automations also break because the services they talk to change
              without warning. That is not a flaw in this one specifically; it
              is the nature of the work, and it is why maintenance is a real
              line item rather than an upsell.
            </p>
          </div>
        </div>
      </Section>

      {/* Close ------------------------------------------------------------ */}
      <Section>
        <div className="flex flex-col items-start gap-6 rounded-card border border-line bg-surface p-9 sm:p-12">
          <h2 className="balance max-w-2xl text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl">
            If enquiries are reaching an inbox and stopping there, this is the fix.
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-muted">
            Wired into a new landing page or bolted onto the form you already
            have. The enquiry form on my own services page runs through it.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="/#contact" size="lg">
              Talk about your enquiries
            </Button>
            <Button href="/#pricing" variant="secondary" size="lg">
              See the price
            </Button>
          </div>
        </div>
      </Section>

      <footer className="border-t border-line bg-surface">
        <Container>
          <div className="flex flex-col gap-3 py-10 text-xs leading-relaxed text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              Demonstration project with sample data. Figures from the test runs
              recorded in the repository.
            </p>
            <p className="flex gap-4">
              <Link href="/work/northbridge" className="transition-colors hover:text-ink">
                Business site build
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
