import type { Metadata } from "next";
import Link from "next/link";
import { Section, SectionHeading } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";
import { plans } from "@/lib/content/northbridge";

export const metadata: Metadata = {
  title: "Support plans",
  description:
    "Three support plans: Standard included with any purchase, Professional at £45 a month, Enterprise at £180. Response times, calibration cover and loan units compared.",
  alternates: { canonical: "/work/northbridge/pricing" },
};

function Check() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className="mt-0.5 h-4 w-4 shrink-0 text-accent-2"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 8.5 6.2 11.7 13 4.9" />
    </svg>
  );
}

export default function Pricing() {
  return (
    <>
      <Section className="pt-14 sm:pt-20">
        <SectionHeading
          align="left"
          eyebrow="Support plans"
          title="The hardware warranty is the same on every plan."
          blurb="What you are buying with a plan is response time and cover during a repair — not a better warranty. Standard is included with any purchase and is a real plan, not a trap."
        />
      </Section>

      <Section className="pt-0">
        <div className="grid gap-5 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.06} className="flex">
              <div
                className={cn(
                  "flex h-full w-full flex-col rounded-card border p-7 sm:p-8",
                  plan.featured
                    ? "border-accent bg-surface-2 shadow-[0_0_0_1px_var(--accent)]"
                    : "border-line bg-surface",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-base font-semibold text-ink">
                    {plan.name}
                  </h2>
                  {plan.featured ? (
                    <span className="rounded-full bg-accent px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-on-accent">
                      Most common
                    </span>
                  ) : null}
                </div>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {plan.blurb}
                </p>

                <p className="mt-6 flex items-baseline gap-1.5">
                  <span className="font-mono text-4xl font-semibold tracking-tight tabular-nums text-ink">
                    {plan.price}
                  </span>
                </p>
                <p className="mt-1 text-xs text-muted">{plan.cadence}</p>

                <ul className="mt-7 flex grow flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-2.5 text-sm leading-relaxed text-muted"
                    >
                      <Check />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/work/northbridge/contact"
                  className={cn(
                    "mt-8 inline-flex h-12 items-center justify-center rounded-full px-7 text-[0.95rem] font-medium transition-colors",
                    plan.featured
                      ? "bg-accent text-on-accent hover:opacity-90"
                      : "border border-line bg-surface text-ink hover:border-accent hover:text-accent",
                  )}
                >
                  {plan.price === "£0" ? "Included already" : `Start ${plan.name}`}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <div className="grid gap-8 border-t border-line pt-12 md:grid-cols-3">
          {[
            {
              q: "Can I change plan later?",
              a: "Upgrade at any time and it takes effect immediately, prorated against the remaining balance. Downgrades take effect at the end of the billing period rather than the moment you click.",
            },
            {
              q: "What happens if you miss a response target?",
              a: "The ticket escalates to the support lead automatically. You can also force it at any point by replying with the word 'escalate', which puts a four-hour clock on it regardless of plan.",
            },
            {
              q: "Is annual billing cheaper?",
              a: "Fifteen per cent, billed in one payment. There is no minimum term on monthly — cancel from account settings without contacting anyone, and access runs to the end of the paid period.",
            },
          ].map((item) => (
            <div key={item.q}>
              <h2 className="text-[0.98rem] font-semibold text-ink">{item.q}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.a}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
