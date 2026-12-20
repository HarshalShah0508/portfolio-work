"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { cn } from "@/lib/cn";

export type NavLink = { label: string; href: string };

export function Nav({
  brand,
  mark,
  links,
  cta,
  ctaHref = "#cta",
  secondary = "Sign in",
}: {
  brand: string;
  mark: React.ReactNode;
  links: NavLink[];
  cta: string;
  ctaHref?: string;
  /** Quiet link beside the CTA. Pass null to drop it. */
  secondary?: string | null;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The mobile sheet covers the page, so the page behind it should not scroll.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-line bg-bg/85 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-6">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-ink"
            aria-label={`${brand} home`}
          >
            {mark}
            <span className="text-[0.95rem] font-semibold tracking-tight">
              {brand}
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            {secondary ? (
              <a
                href="#cta"
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                {secondary}
              </a>
            ) : null}
            <Button href={ctaHref}>{cta}</Button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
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
            <nav className="flex flex-col py-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-line py-3.5 text-[0.95rem] text-ink last:border-0"
                >
                  {link.label}
                </a>
              ))}
              <Button href={ctaHref} className="mt-4 w-full" size="lg">
                {cta}
              </Button>
            </nav>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
