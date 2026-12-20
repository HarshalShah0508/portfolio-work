import type { Metadata } from "next";
import { Card, Section, SectionHeading } from "@/components/ui/layout";
import { EnquiryForm } from "@/components/ui/enquiry-form";
import { company } from "@/lib/content/northbridge";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Email support and sales at Northbridge Tools, Monday to Friday 9am to 6pm GMT. No phone line — every request and answer has a written record.",
  alternates: { canonical: "/work/northbridge/contact" },
};

const enquiryTypes = [
  "Equipment enquiry",
  "Fleet quote (5+ units)",
  "Calibration booking",
  "Warranty claim",
  "Support plan question",
  "Something else",
];

const orderSizes = [
  "A single instrument",
  "2 – 5 instruments",
  "6 – 20 instruments",
  "Over 20 instruments",
  "Not buying — a support question",
];

export default function Contact() {
  return (
    <>
      <Section className="pt-14 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Contact"
              title="An engineer answers this, not a sales team."
              blurb="Which means the answer is sometimes that you do not need the thing you asked about. Tell us the job rather than the part number and we will work backwards from it."
            />

            <dl className="mt-10 flex flex-col gap-5 border-t border-line pt-8 text-sm">
              <div>
                <dt className="font-medium text-ink">Support</dt>
                <dd className="mt-1 text-muted">{company.email}</dd>
              </div>
              <div>
                <dt className="font-medium text-ink">Sales and fleet quotes</dt>
                <dd className="mt-1 text-muted">{company.sales}</dd>
              </div>
              <div>
                <dt className="font-medium text-ink">Hours</dt>
                <dd className="mt-1 text-muted">
                  {company.hours}. Closed on UK public holidays. Tickets raised
                  outside these hours are timed from 9:00am the next business
                  day.
                </dd>
              </div>
              <div>
                <dt className="font-medium text-ink">Workshop</dt>
                <dd className="mt-1">
                  <address className="not-italic text-muted">
                    {company.address}
                  </address>
                </dd>
              </div>
              <div>
                <dt className="font-medium text-ink">Phone</dt>
                <dd className="mt-1 text-muted">
                  There isn&rsquo;t one, deliberately — everything in writing so
                  there is a record either side can point at. Enterprise
                  accounts get a direct line to their named engineer.
                </dd>
              </div>
            </dl>
          </div>

          <Card className="p-7 sm:p-9">
            <EnquiryForm
              email={company.sales}
              projectLabel="What is this about?"
              projects={enquiryTypes}
              budgetLabel="How many instruments?"
              budgets={orderSizes}
              messageLabel="Tell us about the job"
              messagePlaceholder="What you are measuring, the tolerance you need to hold, and what you are using now."
              submitLabel="Send to an engineer"
            />
          </Card>
        </div>
      </Section>
    </>
  );
}
