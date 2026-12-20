import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, Container, Section, SectionHeading } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import type { AppCaseStudy } from "@/lib/content/apps";

/**
 * Shared layout for the two deployed-application case studies.
 *
 * Both pages tell the same shape of story — problem, live demo, test
 * evidence, decisions, stack, honest limits — so they share a component and
 * differ only in content. The alternative was two near-identical 300-line
 * pages that drift apart the first time one of them is edited.
 */

function DemoBlock({ app }: { app: AppCaseStudy }) {
  const { demo } = app;

  // No URL means the service is not deployed. Say that, rather than
  // rendering a button that goes nowhere.
  if (!demo.url) {
    return (
      <Card className="border-dashed p-7 sm:p-9">
        <h2 className="text-xl font-semibold tracking-tight">
          Not deployed yet
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          The live demo for {app.name} is being set up. Until it is, the source
          is public and the test evidence below is reproducible from it.
        </p>
        {app.repo ? (
          <Button href={app.repo} variant="secondary" size="lg" className="mt-6">
            Source on GitHub ↗
          </Button>
        ) : null}
      </Card>
    );
  }

  return (
    <Card className="p-7 sm:p-9">
      <h2 className="text-xl font-semibold tracking-tight">Try it</h2>

      {demo.sleeps ? (
        <p className="mt-3 flex gap-2.5 text-sm leading-relaxed text-accent-2">
          <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-2" />
          <span>
            The API behind this sleeps when idle. The first request after a
            quiet spell waits while it wakes — twenty seconds when measured,
            occasionally longer. After that it is fast. Worth knowing before
            you decide it is broken.
          </span>
        </p>
      ) : null}

      {demo.email ? (
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-card border border-line bg-surface-2 p-4">
            <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted">
              Email
            </dt>
            <dd className="mt-1 font-mono text-sm text-ink">{demo.email}</dd>
          </div>
          <div className="rounded-card border border-line bg-surface-2 p-4">
            <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted">
              Password
            </dt>
            <dd className="mt-1 font-mono text-sm text-ink">{demo.password}</dd>
          </div>
        </dl>
      ) : null}

      {demo.note ? (
        <p className="mt-5 text-sm leading-relaxed text-muted">{demo.note}</p>
      ) : null}

      <div className="mt-7 flex flex-wrap gap-3">
        <Button href={demo.url} size="lg">
          Open the demo ↗
        </Button>
        {app.repo ? (
          <Button href={app.repo} variant="secondary" size="lg">
            Source on GitHub ↗
          </Button>
        ) : null}
      </div>
    </Card>
  );
}

export function AppCaseStudyPage({ app }: { app: AppCaseStudy }) {
  return (
    <div id="top" className="theme-hire min-h-screen bg-bg font-sans text-ink">
      <Section className="pb-0 pt-14 sm:pt-20">
        <div className="flex flex-col items-start gap-7">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-2">
            Case study · {app.category}
          </p>

          <h1 className="balance max-w-4xl text-4xl font-semibold leading-[1.07] tracking-tight sm:text-5xl">
            {app.title}
          </h1>

          {app.lede.map((paragraph) => (
            <p
              key={paragraph.slice(0, 40)}
              className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </Section>

      <Section>
        <DemoBlock app={app} />
      </Section>

      {/* Evidence --------------------------------------------------------- */}
      <Section className="bg-surface-2">
        <SectionHeading
          align="left"
          eyebrow="Tested"
          title="What was broken on purpose, and what happened."
          blurb={
            app.repo
              ? "Every claim on this page traces to a suite in the repository. Clone it and run them."
              : "The source is not public, so these are stated rather than reproducible. Each one is visible in the product itself."
          }
        />

        <Reveal>
          <div className="mt-12 overflow-x-auto rounded-card border border-line bg-surface">
            <table className="w-full min-w-[44rem] border-collapse text-left">
              <caption className="sr-only">
                Test evidence for {app.name}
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
                {app.evidence.map((row) => (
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

      {/* Decisions -------------------------------------------------------- */}
      <Section>
        <SectionHeading
          align="left"
          eyebrow="Decisions"
          title="The choices that are not obvious from the outside."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {app.decisions.map((decision, i) => (
            <Reveal key={decision.title} delay={i * 0.05} className="flex">
              <Card className="h-full w-full p-7">
                <h3 className="text-lg font-semibold tracking-tight">
                  {decision.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {decision.body}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Stack ------------------------------------------------------------ */}
      <Section className="bg-surface-2">
        <SectionHeading align="left" eyebrow="How it is built" title="The stack." />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {app.stack.map((item) => (
            <Card key={item.k} className="p-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                {item.k}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.v}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Limits ----------------------------------------------------------- */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            align="left"
            eyebrow="Limits"
            title="Where the demo stops being the real thing."
          />

          <ul className="flex flex-col gap-4">
            {app.limits.map((limit) => (
              <li
                key={limit.slice(0, 40)}
                className="flex gap-3 text-base leading-relaxed text-muted"
              >
                <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent-2" />
                <span>{limit}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Close ------------------------------------------------------------ */}
      <Section className="bg-surface-2">
        <div className="flex flex-col items-start gap-6 rounded-card border border-line bg-surface p-9 sm:p-12">
          <h2 className="balance max-w-2xl text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl">
            Need something that holds up when two people click at once?
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-muted">
            Bookings, stock, payments, seat allocation — the shape of the
            problem is the same and so is the fix.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="/#contact" size="lg">
              Start a conversation
            </Button>
            <Button href="/#pricing" variant="secondary" size="lg">
              See the prices
            </Button>
          </div>
        </div>
      </Section>

      <footer className="border-t border-line bg-surface">
        <Container>
          <div className="flex flex-col gap-3 py-10 text-xs leading-relaxed text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              {app.repo
                ? "Figures on this page come from the test suites in the linked repository."
                : "Figures on this page are published claims about a live product, not measurements taken here."}
            </p>
            <p className="flex gap-4">
              <Link href="/#work" className="transition-colors hover:text-ink">
                All work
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
