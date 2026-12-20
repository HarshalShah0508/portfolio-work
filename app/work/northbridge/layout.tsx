import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/layout";
import { SiteNav } from "@/components/northbridge/site-nav";
import { SupportWidget } from "@/components/northbridge/support-widget";
import { company, nav } from "@/lib/content/northbridge";

/**
 * Shell for the Northbridge Tools site.
 *
 * Theme, navigation, and footer live here so every page under
 * /work/northbridge gets them without repeating itself — the same structure a
 * real multi-page client build uses.
 */

export const metadata: Metadata = {
  title: {
    default: "Northbridge Tools — precision measurement hardware",
    template: "%s — Northbridge Tools",
  },
  description:
    "Laser levels, thermal probes and torque instruments built for site work. 24-month warranty, 30-day returns, same-day dispatch from Leeds.",
};

export default function NorthbridgeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="theme-northbridge min-h-screen bg-bg font-sans text-ink">
      <div className="bg-ink px-5 py-2 text-center text-xs leading-relaxed text-bg sm:px-8">
        Northbridge Tools is an invented company. This is a portfolio build of a
        multi-page business site.{" "}
        <Link href="/" className="font-medium underline underline-offset-2">
          Who built it
        </Link>
      </div>

      <SiteNav />

      <main>{children}</main>

      <SupportWidget />

      <footer className="mt-24 border-t border-line bg-surface-2">
        <Container>
          <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <p className="text-[0.95rem] font-semibold tracking-tight text-ink">
                {company.name}
              </p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
                {company.tagline}
              </p>
              <address className="mt-5 not-italic text-sm leading-relaxed text-muted">
                {company.address}
              </address>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                Site
              </h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {nav.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                Support
              </h2>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm text-muted">
                <li>{company.hours}</li>
                <li>{company.email}</li>
                <li>{company.sales}</li>
                <li>No phone line — everything in writing</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-line py-7 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              Northbridge Tools, its products, prices and policies are invented
              for this portfolio build.
            </p>
            <p>
              <Link href="/" className="transition-colors hover:text-ink">
                Built by Harshal Shah →
              </Link>
            </p>
          </div>
        </Container>
      </footer>
    </div>
  );
}
