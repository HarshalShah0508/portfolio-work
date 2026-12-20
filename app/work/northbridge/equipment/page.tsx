import type { Metadata } from "next";
import Link from "next/link";
import { Card, Section, SectionHeading } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { products } from "@/lib/content/northbridge";

export const metadata: Metadata = {
  title: "Equipment",
  description:
    "Laser levels, thermal probes, torque instruments, distance meters and calibration service. Full specifications and prices, no quote request required.",
  alternates: { canonical: "/work/northbridge/equipment" },
};

export default function Equipment() {
  return (
    <>
      <Section className="pt-14 sm:pt-20">
        <SectionHeading
          align="left"
          eyebrow="Equipment"
          title="Everything we make, with the specification that matters."
          blurb="Prices are listed. We do not run a quote-only catalogue — if you need twenty of something, ask and we will talk about the number, not about whether there is one."
        />
      </Section>

      <Section className="pt-0">
        <div className="grid gap-5 md:grid-cols-2">
          {products.map((product, i) => (
            <Reveal key={product.slug} delay={i * 0.05} className="flex">
              <Card className="flex h-full w-full flex-col p-7 sm:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-mono text-xs text-accent-2">
                    {product.category}
                  </p>
                  <p className="font-mono text-sm font-semibold tabular-nums text-ink">
                    {product.price}
                  </p>
                </div>

                <h2 className="mt-2 text-xl font-semibold tracking-tight">
                  {product.name}
                </h2>

                <p className="mt-3 grow text-sm leading-relaxed text-muted">
                  {product.blurb}
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-line pt-5">
                  {product.specs.map((spec) => (
                    <div key={spec.label}>
                      <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted">
                        {spec.label}
                      </dt>
                      <dd className="mt-0.5 font-mono text-sm tabular-nums text-ink">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Card>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start gap-5 rounded-card border border-line bg-surface-2 p-8">
          <h2 className="text-xl font-semibold tracking-tight">
            Buying for a team?
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-muted">
            Fleet orders over five instruments include free collection for
            calibration and a quarterly asset register. Tell us what you have
            now and we will tell you what actually needs replacing — usually
            less than you expect.
          </p>
          <Link
            href="/work/northbridge/contact"
            className="inline-flex h-11 items-center justify-center rounded-full bg-accent px-6 text-sm font-medium text-on-accent transition-opacity hover:opacity-90"
          >
            Request a fleet quote
          </Link>
        </div>
      </Section>
    </>
  );
}
