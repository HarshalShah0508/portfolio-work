import type { Metadata } from "next";
import { Card, Section, SectionHeading } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { company } from "@/lib/content/northbridge";

export const metadata: Metadata = {
  title: "About",
  description:
    "Northbridge Tools builds precision measurement hardware in Leeds. How the company works, what it refuses to do, and where customer data is held.",
  alternates: { canonical: "/work/northbridge/about" },
};

const timeline = [
  {
    year: "2019",
    title: "Started in a unit off Armley Road",
    body: "Two engineers repairing other manufacturers' laser levels and getting steadily more annoyed at the same three failure points.",
  },
  {
    year: "2021",
    title: "First instrument of our own",
    body: "The NB-Laser 220, designed around the two faults we had spent two years repairing: the pendulum lock and the battery contact.",
  },
  {
    year: "2023",
    title: "Calibration bench opened to everyone",
    body: "We had the equipment and the traceability, so we stopped restricting it to our own instruments. It is now a third of what the workshop does.",
  },
  {
    year: "2026",
    title: "Four instruments, one service, no sales team",
    body: "Still in Leeds, still shipping from our own shelves, still without a phone number.",
  },
];

export default function About() {
  return (
    <>
      <Section className="pt-14 sm:pt-20">
        <SectionHeading
          align="left"
          eyebrow="About"
          title="A workshop that started by repairing everyone else's instruments."
          blurb="Which is a useful way to learn what breaks, and an uncomfortable way to learn what the catalogue photographs leave out."
        />
      </Section>

      <Section className="pt-0">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-5 text-base leading-relaxed text-muted">
            <p>
              Northbridge Tools exists because two people spent two years
              repairing the same three faults on instruments made by companies
              with far larger budgets. The faults were not exotic. A pendulum
              lock that unlatched in transit, a battery contact that corroded
              where it met the housing, and a case that was specified for
              catalogue photographs rather than for the back of a van.
            </p>
            <p>
              Everything we have built since starts from the assumption that an
              instrument will be dropped, left in a cold van overnight, and
              asked to hold its calibration anyway. That assumption is why the
              housings are heavier than they need to be for the spec sheet and
              why the transit case is the cheapest accessory we sell.
            </p>
            <p>
              We do not employ a sales team. There is no commission structure
              that rewards selling someone a 400-metre laser for a job that
              needs thirty. If you email the sales address, an engineer answers
              it, and sometimes the answer is that you do not need the thing you
              asked about.
            </p>
            <p>
              Customer data is held in the EU, in Frankfurt. Order and invoice
              records are kept for seven years because tax law requires it;
              support tickets are deleted after twenty-four months. We do not
              sell customer data, and we do not use support content to train
              machine learning models.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <Card className="p-7">
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink">
                Where we are
              </h2>
              <address className="mt-3 not-italic text-sm leading-relaxed text-muted">
                {company.address}
              </address>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {company.hours}. Closed on UK public holidays.
              </p>
            </Card>

            <Card className="p-7">
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink">
                What we will not do
              </h2>
              <ul className="mt-4 flex flex-col gap-3">
                {[
                  "Quote-only pricing. Every price is on the site.",
                  "Ship to PO boxes, or split one order across addresses.",
                  "Sell internal components separately — cables, mounts and batteries only.",
                  "Apply an education discount retrospectively.",
                ].map((line) => (
                  <li
                    key={line}
                    className="flex gap-2.5 text-sm leading-relaxed text-muted"
                  >
                    <span
                      aria-hidden
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-2"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </Section>

      <Section className="bg-surface-2">
        <SectionHeading align="left" eyebrow="History" title="Seven years, four instruments." />

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {timeline.map((item, i) => (
            <li key={item.year} className="flex">
              <Reveal delay={i * 0.06} className="flex w-full">
                <Card className="h-full w-full p-7">
                  <p className="font-mono text-2xl font-semibold tabular-nums text-accent">
                    {item.year}
                  </p>
                  <h3 className="mt-4 text-base font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
