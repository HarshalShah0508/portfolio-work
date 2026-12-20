import Link from "next/link";
import { Container } from "@/components/ui/layout";

export type FooterColumn = { title: string; links: string[] };

export function Footer({
  brand,
  mark,
  tagline,
  columns,
  note,
  back = { href: "/concepts", label: "← All concepts" },
}: {
  brand: string;
  mark: React.ReactNode;
  tagline: string;
  columns: FooterColumn[];
  /** Replaces the fictional-product disclaimer. */
  note?: string;
  back?: { href: string; label: string } | null;
}) {
  return (
    <footer className="border-t border-line bg-surface">
      <Container>
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 text-ink">
              {mark}
              <span className="text-[0.95rem] font-semibold tracking-tight">
                {brand}
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              {tagline}
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                {col.title}
              </h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#top"
                      className="text-sm text-muted transition-colors hover:text-ink"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2 border-t border-line py-7 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            {note ??
              `${brand} is a fictional product, designed and built as a portfolio concept.`}
          </p>
          {back ? (
            <p>
              <Link href={back.href} className="transition-colors hover:text-ink">
                {back.label}
              </Link>
            </p>
          ) : null}
        </div>
      </Container>
    </footer>
  );
}
