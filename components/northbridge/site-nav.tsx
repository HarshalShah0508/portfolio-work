"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/layout";
import { cn } from "@/lib/cn";
import { nav } from "@/lib/content/northbridge";

/**
 * Multi-page navigation.
 *
 * The shared `Nav` in components/ui is built for single-page concepts: its
 * links are in-page anchors and its brand points at `#top`. A real multi-page
 * site needs client-side routing and a current-page indicator, which is what
 * this adds. Everything else — sticky behaviour, scroll border, the mobile
 * sheet locking body scroll — matches the shared component on purpose.
 */

function Mark() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-6 w-6 text-accent"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 20V7l8-3 8 3v13" />
      <path d="M9 20v-6h6v6" />
    </svg>
  );
}

export function SiteNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  // The sheet remembers which route it was opened on rather than being closed
  // by an effect. Any navigation — a link, or the back button — changes the
  // pathname and the sheet is closed by derivation, with no second render.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;
  const setOpen = (next: boolean) => setOpenedAt(next ? pathname : null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isCurrent = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-line bg-bg/90 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-6">
          <Link
            href="/work/northbridge"
            className="flex items-center gap-2.5 text-ink"
            aria-label="Northbridge Tools home"
          >
            <Mark />
            <span className="text-[0.95rem] font-semibold tracking-tight">
              Northbridge Tools
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
            {nav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isCurrent(link.href) ? "page" : undefined}
                className={cn(
                  "text-sm transition-colors",
                  isCurrent(link.href)
                    ? "font-medium text-ink"
                    : "text-muted hover:text-ink",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/work/northbridge/contact"
            className="hidden h-10 items-center justify-center rounded-full bg-accent px-5 text-sm font-medium text-on-accent transition-opacity hover:opacity-90 md:inline-flex"
          >
            Request a quote
          </Link>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={cn(
                  "absolute left-0 block h-px w-4 bg-current transition-transform duration-200",
                  open ? "top-1.5 rotate-45" : "top-0",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 block h-px w-4 bg-current transition-transform duration-200",
                  open ? "top-1.5 -rotate-45" : "top-3",
                )}
              />
            </span>
          </button>
        </div>
      </Container>

      {open ? (
        <div className="border-t border-line bg-bg md:hidden">
          <Container>
            <nav aria-label="Main" className="flex flex-col py-4">
              {nav.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isCurrent(link.href) ? "page" : undefined}
                  className={cn(
                    "border-b border-line py-3.5 text-[0.95rem] last:border-0",
                    isCurrent(link.href) ? "font-medium text-accent" : "text-ink",
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/work/northbridge/contact"
                className="mt-4 inline-flex h-12 w-full items-center justify-center rounded-full bg-accent px-7 text-[0.95rem] font-medium text-on-accent"
              >
                Request a quote
              </Link>
            </nav>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
