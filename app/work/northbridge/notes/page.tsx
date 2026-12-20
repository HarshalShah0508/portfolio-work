import type { Metadata } from "next";
import Link from "next/link";
import { Card, Section, SectionHeading } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { notes } from "@/lib/content/northbridge";

export const metadata: Metadata = {
  title: "Notes",
  description:
    "Measurements, decisions and things we got wrong. Calibration drift across 240 instruments, how to read a calibration certificate, and why there is no support phone number.",
  alternates: { canonical: "/work/northbridge/notes" },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function Notes() {
  const sorted = [...notes].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <Section className="pt-14 sm:pt-20">
        <SectionHeading
          align="left"
          eyebrow="Notes"
          title="What we measured, and what it changed."
          blurb="Written for the engineers who use this equipment, not for search engines. Occasionally inconvenient for us."
        />
      </Section>

      <Section className="pt-0">
        <ul className="flex flex-col gap-5">
          {sorted.map((note, i) => (
            <li key={note.slug}>
              <Reveal delay={i * 0.05}>
                <Card className="p-7 sm:p-9">
                  <p className="font-mono text-xs text-accent-2">
                    <time dateTime={note.date}>{formatDate(note.date)}</time> ·{" "}
                    {note.readingTime}
                  </p>

                  <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-tight">
                    <Link
                      href={`/work/northbridge/notes/${note.slug}`}
                      className="transition-colors hover:text-accent"
                    >
                      {note.title}
                    </Link>
                  </h2>

                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                    {note.summary}
                  </p>

                  <Link
                    href={`/work/northbridge/notes/${note.slug}`}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent"
                  >
                    Read it
                    <span aria-hidden>→</span>
                  </Link>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
