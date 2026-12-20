import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Section } from "@/components/ui/layout";
import { notes } from "@/lib/content/northbridge";

/**
 * A note. Statically generated per slug so the blog costs nothing to serve,
 * and carries an Article JSON-LD block — the thing that most small-business
 * blogs are missing and the reason their posts never surface in search.
 */

export function generateStaticParams() {
  return notes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = notes.find((n) => n.slug === slug);
  if (!note) return {};

  return {
    title: note.title,
    description: note.summary,
    alternates: { canonical: `/work/northbridge/notes/${note.slug}` },
    openGraph: {
      type: "article",
      title: note.title,
      description: note.summary,
      publishedTime: note.date,
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function Note({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = notes.find((n) => n.slug === slug);
  if (!note) notFound();

  const others = notes.filter((n) => n.slug !== note.slug).slice(0, 2);

  return (
    <>
      <Section className="pb-0 pt-14 sm:pt-20">
        <Container className="max-w-2xl px-0 sm:px-0">
          <p className="font-mono text-xs text-accent-2">
            <time dateTime={note.date}>{formatDate(note.date)}</time> ·{" "}
            {note.readingTime}
          </p>

          <h1 className="balance mt-4 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-[2.75rem]">
            {note.title}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-muted">
            {note.summary}
          </p>
        </Container>
      </Section>

      <Section>
        <Container className="max-w-2xl px-0 sm:px-0">
          <div className="flex flex-col gap-5 border-t border-line pt-10 text-base leading-relaxed text-muted">
            {note.body.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-12 border-t border-line pt-8">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
              More notes
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {others.map((other) => (
                <li key={other.slug}>
                  <Link
                    href={`/work/northbridge/notes/${other.slug}`}
                    className="text-sm font-medium text-accent"
                  >
                    {other.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <script
        type="application/ld+json"
        // Static, author-written metadata — no user input reaches this.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: note.title,
            description: note.summary,
            datePublished: note.date,
            author: { "@type": "Organization", name: "Northbridge Tools" },
            publisher: { "@type": "Organization", name: "Northbridge Tools" },
          }),
        }}
      />
    </>
  );
}
